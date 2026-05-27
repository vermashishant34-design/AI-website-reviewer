import { createMiddleware } from "@tanstack/react-start";
import { getUserByToken } from "./db";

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

function getBearerToken(request: Request) {
  const header = request.headers.get("authorization") || "";
  const match = header.match(/Bearer\s+(.+)/i);
  if (match) return match[1];
  const cookies = parseCookies(request.headers.get("cookie") || "");
  return cookies["sb-access-token"];
}

export const authMiddleware = createMiddleware().server(async ({ request, next }) => {
  const url = new URL(request.url);
  const isProtectedPath =
    ["/dashboard", "/settings"].includes(url.pathname) ||
    (url.pathname.startsWith("/report/") && url.pathname !== "/report/demo");
  if (!isProtectedPath) {
    return next();
  }

  const token = getBearerToken(request);
  if (!token) {
    const redirectUrl = new URL(request.url);
    redirectUrl.pathname = "/";
    redirectUrl.searchParams.set("authRequired", "1");
    return new Response(null, {
      status: 302,
      headers: { Location: redirectUrl.toString() },
    });
  }

  try {
    await getUserByToken(token);
  } catch {
    const redirectUrl = new URL(request.url);
    redirectUrl.pathname = "/";
    redirectUrl.searchParams.set("authRequired", "1");
    return new Response(null, {
      status: 302,
      headers: { Location: redirectUrl.toString() },
    });
  }

  return next();
});
