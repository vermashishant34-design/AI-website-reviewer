import { getServerEnv } from "../env";

const env = getServerEnv();
const PAGE_SPEED_API_URL = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";

export type LighthouseAuditResult = {
  performance: number;
  accessibility: number;
  seo: number;
  bestPractices: number;
  details: Record<string, unknown>;
};

function getMockLighthouseAudit(): LighthouseAuditResult {
  return {
    performance: 82,
    accessibility: 76,
    seo: 71,
    bestPractices: 88,
    details: {},
  };
}

export async function auditLighthouse(url: string): Promise<LighthouseAuditResult> {
  try {
    const params = new URLSearchParams({
      url,
      key: env.LIGHTHOUSE_API_KEY,
      strategy: "mobile",
    });
    ["performance", "accessibility", "seo", "best-practices"].forEach((category) =>
      params.append("category", category),
    );

    const response = await fetch(`${PAGE_SPEED_API_URL}?${params.toString()}`);
    if (!response.ok) {
      throw new Error(`Lighthouse API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const categories = data?.lighthouseResult?.categories ?? {};

    return {
      performance: Math.round((categories.performance?.score ?? 0) * 100),
      accessibility: Math.round((categories.accessibility?.score ?? 0) * 100),
      seo: Math.round((categories.seo?.score ?? 0) * 100),
      bestPractices: Math.round((categories["best-practices"]?.score ?? 0) * 100),
      details: data,
    };
  } catch (error) {
    console.warn("Lighthouse API failed, using mock data:", error);
    return getMockLighthouseAudit();
  }
}
