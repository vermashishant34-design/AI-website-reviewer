import { supabaseAdmin, createSupabaseServerClient, STORAGE_BUCKET } from "./supabase/server";
import type { Database } from "./supabase/types";
import type { Json } from "./supabase/types";

export type UserProfile = any;
export type ReportRow = any;
export type AnalysisResultRow = any;
export type ScreenshotRow = any;
export type SubscriptionRow = any;

export async function getUserByToken(accessToken: string) {
  const client = createSupabaseServerClient(accessToken);
  const { data, error } = await client.auth.getUser();
  if (error || !data.user) {
    throw new Error(error?.message ?? "Unable to verify auth token");
  }
  return data.user as any;
}

export async function syncProfileFromAuth(user: any) {
  const insert = {
    id: user.id,
    email: user.email,
    full_name: user.user_metadata?.full_name ?? null,
    avatar_url: user.user_metadata?.avatar_url ?? null,
    username: user.email?.split("@")[0] ?? null,
  } as any;
  const { data, error } = await (supabaseAdmin as any)
    .from("profiles")
    .upsert(insert as any, { onConflict: ["id"] })
    .select("*")
    .single();
  if (error) throw error;
  return data as any;
}

export async function getProfile(userId: string) {
  const { data, error } = await (supabaseAdmin as any)
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();
  if (error) throw error;
  return data as any;
}

export async function updateProfile(userId: string, updates: any) {
  const { data, error } = await (supabaseAdmin as any)
    .from("profiles")
    .update({
      full_name: updates.full_name,
      username: updates.username,
      avatar_url: updates.avatar_url,
      email: updates.email,
      updated_at: new Date().toISOString(),
    } as any)
    .eq("id", userId)
    .select("*")
    .single();
  if (error) throw error;
  return data as any;
}

export async function getSubscription(userId: string) {
  const { data, error } = await (supabaseAdmin as any)
    .from("subscriptions")
    .select("*")
    .eq("user_id", userId)
    .single();
  if (error && error.code !== "PGRST116") throw error;
  return data as any;
}

export async function createReport(userId: string, websiteUrl: string) {
  const { data, error } = await (supabaseAdmin as any)
    .from("reports")
    .insert({
      user_id: userId,
      website_url: websiteUrl,
      status: "pending",
    } as any)
    .select("*")
    .single();
  if (error) throw error;
  return data as any;
}

export async function updateReportStatus(
  reportId: string,
  status: any,
  overallScore?: number,
) {
  const { data, error } = await (supabaseAdmin as any)
    .from("reports")
    .update({
      status,
      overall_score: overallScore ?? undefined,
      updated_at: new Date().toISOString(),
    } as any)
    .eq("id", reportId)
    .select("*")
    .single();
  if (error) throw error;
  return data as any;
}

export async function getReportById(reportId: string, userId: string) {
  const { data, error } = await (supabaseAdmin as any)
    .from("reports")
    .select("*")
    .eq("id", reportId)
    .eq("user_id", userId)
    .single();
  if (error) throw error;
  return data as any;
}

export async function getReportForViewer(reportId: string, userId: string) {
  const { data, error } = await (supabaseAdmin as any)
    .from("reports")
    .select("*, analysis_results(*), screenshots(*)")
    .eq("id", reportId)
    .eq("user_id", userId)
    .single();
  if (error) throw error;
  return data as any;
}

export async function listReports(
  userId: string,
  search?: string,
  status?: string,
  limit = 50,
  offset = 0,
) {
  let query = (supabaseAdmin as any)
    .from("reports")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(limit);
  if ((query as any).offset) {
    query = (query as any).offset(offset);
  }
  if (search) query = query.ilike("website_url", `%${search}%`);
  if (status && status !== "all") query = query.eq("status", status);
  const { data, error } = await query;
  if (error) throw error;
  return data as any;
}

export async function saveAnalysisResults(
  reportId: string,
  results: any,
) {
  const { data, error } = await (supabaseAdmin as any)
    .from("analysis_results")
    .insert({
      report_id: reportId,
      ux_score: results.ux_score,
      seo_score: results.seo_score,
      accessibility_score: results.accessibility_score,
      performance_score: results.performance_score,
      insights: results.insights,
      recommendations: results.recommendations,
      details: results.details ?? null,
    } as any)
    .select("*")
    .single();
  if (error) throw error;
  return data as any;
}

export async function addScreenshot(reportId: string, imageUrl: string, deviceType: string) {
  const { data, error } = await (supabaseAdmin as any)
    .from("screenshots")
    .insert({
      report_id: reportId,
      image_url: imageUrl,
      device_type: deviceType,
    } as any)
    .select("*")
    .single();
  if (error) throw error;
  return data as any;
}

export async function recordSubscriptionUsage(userId: string) {
  const current = await getSubscription(userId);
  if (current) {
    const { data, error } = await (supabaseAdmin as any)
      .from("subscriptions")
      .update({ usage_count: current.usage_count + 1 } as any)
      .eq("id", current.id)
      .select("*")
      .single();
    if (error) throw error;
    return data as any;
  }
  const { data, error } = await (supabaseAdmin as any)
    .from("subscriptions")
    .insert({
      user_id: userId,
      plan: "free",
      usage_count: 1,
      renewal_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    } as any)
    .select("*")
    .single();
  if (error) throw error;
  return data as any;
}

export async function uploadScreenshot(reportId: string, deviceType: string, buffer: Uint8Array) {
  try {
    const path = `${reportId}/${deviceType}-${Date.now()}.png`;
    const { error: uploadError } = await supabaseAdmin.storage
      .from(STORAGE_BUCKET)
      .upload(path, buffer, {
        contentType: "image/png",
        upsert: true,
      });
    if (uploadError) throw uploadError;

    const { data: signedUrlData, error: signedUrlError } = await supabaseAdmin.storage
      .from(STORAGE_BUCKET)
      .createSignedUrl(path, 60 * 60 * 24 * 7);
    if (signedUrlError || !signedUrlData)
      throw signedUrlError ?? new Error("Unable to create screenshot URL");

    return signedUrlData.signedUrl;
  } catch (error) {
    console.warn("Upload screenshot failed, using placeholder:", error);
    return deviceType === "desktop"
      ? "https://via.placeholder.com/1200x800"
      : "https://via.placeholder.com/800x1200";
  }
}
