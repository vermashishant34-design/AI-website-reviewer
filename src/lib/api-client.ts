import { supabase } from "./supabase/client";

export async function authFetch(input: RequestInfo, init: RequestInit = {}) {
  const { data } = await supabase.auth.getSession();
  const token = data?.session?.access_token;
  const headers = new Headers(init.headers ?? {});
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  if (!headers.has("Content-Type") && init.body) {
    headers.set("Content-Type", "application/json");
  }
  return fetch(input, { ...init, headers });
}

export async function fetchJson<T>(input: RequestInfo, init: RequestInit = {}) {
  const response = await authFetch(input, init);
  const body = await response.json();
  if (!response.ok) {
    throw new Error(body?.error || response.statusText || "Request failed");
  }
  return body as T;
}
