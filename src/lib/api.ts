import { createSupabaseServerClient } from "./supabase/server";
import {
  getUserByToken,
  syncProfileFromAuth,
  createReport,
  getReportForViewer,
  listReports,
  getProfile,
  updateProfile,
  getSubscription,
  recordSubscriptionUsage,
  updateReportStatus,
} from "./db";
import { scheduleReportAnalysis } from "./worker";

function parseCookies(cookieHeader: string | null) {
  const cookies: Record<string, string> = {};
  if (!cookieHeader) return cookies;
  for (const pair of cookieHeader.split(";")) {
    const [name, ...rest] = pair.trim().split("=");
    if (!name) continue;
    cookies[name] = decodeURIComponent(rest.join("="));
  }
  return cookies;
}

function jsonResponse(body: unknown, init?: ResponseInit) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json", ...(init?.headers ?? {}) },
    ...init,
  });
}

function errorResponse(status: number, message: string) {
  return jsonResponse({ error: message }, { status });
}

function getBearerToken(request: Request) {
  const header = request.headers.get("authorization") || "";
  const match = header.match(/Bearer\s+(.+)/i);
  return match ? match[1] : null;
}

async function requireAuth(request: Request) {
  const token =
    getBearerToken(request) || parseCookies(request.headers.get("cookie") || "")["sb-access-token"];
  if (!token) {
    throw { status: 401, message: "Unauthorized" };
  }
  const user = await getUserByToken(token);
  if (!user.email) {
    throw { status: 401, message: "User email is missing" };
  }
  await syncProfileFromAuth({
    id: user.id,
    email: user.email,
    user_metadata: {
      full_name: user.user_metadata?.full_name as string | undefined,
      avatar_url: user.user_metadata?.avatar_url as string | undefined,
    },
  } as any);
  return { user, token };
}

function buildCookie(name: string, value: string, maxAge: number) {
  const secure = process.env.NODE_ENV === "production";
  return `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure ? "; Secure" : ""}`;
}

export async function handleApiRequest(request: Request) {
  const url = new URL(request.url);
  const pathname = url.pathname.replace(/\/+$/, "");

  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET,POST,PATCH,OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type,Authorization",
      },
    });
  }

  try {
    if (pathname === "/api/analyze" && request.method === "POST") {
      const { user } = await requireAuth(request);
      const payload = await request.json();
      const urlValue = typeof payload.url === "string" ? payload.url.trim() : "";
      if (!urlValue || !/^https?:\/\/.+/.test(urlValue)) {
        return errorResponse(400, "Please submit a valid website URL starting with http or https.");
      }

      const report = await createReport(user.id, urlValue);
      scheduleReportAnalysis(report.id, urlValue, user.id);
      return jsonResponse({ reportId: report.id });
    }

    if (pathname === "/api/reports" && request.method === "GET") {
      const { user } = await requireAuth(request);
      const search = url.searchParams.get("q") ?? undefined;
      const status = url.searchParams.get("status") ?? undefined;
      const reports = await listReports(user.id, search, status);
      return jsonResponse({ reports });
    }

    const statusMatch = pathname.match(/^\/api\/reports\/([a-zA-Z0-9_-]+)\/status$/);
    if (statusMatch && request.method === "GET") {
      const reportId = statusMatch[1];
      const { user } = await requireAuth(request);
      const report = await getReportForViewer(reportId, user.id);
      return jsonResponse({ status: report.status, overall_score: report.overall_score });
    }

    const reportIdMatch = pathname.match(/^\/api\/reports\/([a-zA-Z0-9_-]+)$/);
    if (reportIdMatch && request.method === "GET") {
      const reportId = reportIdMatch[1];
      const { user } = await requireAuth(request);
      const report = await getReportForViewer(reportId, user.id);
      return jsonResponse({ report });
    }

    if (pathname === "/api/profile" && request.method === "GET") {
      const { user } = await requireAuth(request);
      const profile = await getProfile(user.id);
      const subscription = await getSubscription(user.id);
      return jsonResponse({ profile, subscription });
    }

    if (pathname === "/api/profile" && request.method === "PATCH") {
      const { user } = await requireAuth(request);
      const updates = await request.json();
      const profile = await updateProfile(user.id, updates);
      return jsonResponse({ profile });
    }

    if (pathname === "/api/auth/session") {
      if (request.method === "POST") {
        const { accessToken, refreshToken } = await request.json();
        if (!accessToken) {
          return errorResponse(400, "Missing auth token.");
        }
        const headers = new Headers({ "Content-Type": "application/json" });
        headers.append(
          "Set-Cookie",
          buildCookie("sb-access-token", accessToken, 60 * 60 * 24 * 30),
        );
        if (refreshToken) {
          headers.append(
            "Set-Cookie",
            buildCookie("sb-refresh-token", refreshToken, 60 * 60 * 24 * 30),
          );
        }
        return new Response(JSON.stringify({ success: true }), { status: 200, headers });
      }
      if (request.method === "GET") {
        const { user } = await requireAuth(request);
        const profile = await getProfile(user.id);
        return jsonResponse({ user, profile });
      }
    }

    if (pathname === "/api/auth/logout" && request.method === "POST") {
      const headers = new Headers({ "Content-Type": "application/json" });
      headers.append("Set-Cookie", "sb-access-token=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax;");
      headers.append("Set-Cookie", "sb-refresh-token=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax;");
      return new Response(JSON.stringify({ success: true }), { status: 200, headers });
    }

    return errorResponse(404, "API route not found");
  } catch (error: unknown) {
    const message =
      typeof error === "object" && error && "message" in error
        ? (error as any).message
        : "Unexpected server error.";
    const status =
      typeof error === "object" && error && "status" in error ? (error as any).status : 500;
    return errorResponse(status, message as string);
  }
}
