import { handleApiRequest } from "../src/lib/api";

function buildRequest(req: any): Request {
  const host = req.headers?.host ?? "localhost";
  const url = new URL(req.url ?? "", `https://${host}`);

  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers ?? {})) {
    if (!value) continue;
    if (Array.isArray(value)) {
      value.forEach((item) => headers.append(key, String(item)));
    } else {
      headers.append(key, String(value));
    }
  }

  let body: BodyInit | undefined;
  if (req.method && req.method.toUpperCase() !== "GET" && req.method.toUpperCase() !== "HEAD") {
    if (req.body == null) {
      body = undefined;
    } else if (
      typeof req.body === "string" ||
      req.body instanceof Uint8Array ||
      req.body instanceof ArrayBuffer
    ) {
      body = req.body;
    } else {
      body = JSON.stringify(req.body);
    }
  }

  return new Request(url.toString(), {
    method: req.method,
    headers,
    body,
  });
}

export default async function handler(req: any, res: any) {
  const request = buildRequest(req);
  const response = await handleApiRequest(request);

  res.status(response.status);
  response.headers.forEach((value, key) => {
    res.setHeader(key, value);
  });

  const body = await response.text();
  res.send(body);
}
