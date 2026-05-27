import { captureWebsiteScreenshots } from "./playwright";
import { auditLighthouse } from "./lighthouse";
import { generateGeminiAnalysis } from "./gemini";
import {
  uploadScreenshot,
  saveAnalysisResults,
  updateReportStatus,
  recordSubscriptionUsage,
} from "../db";

function computeOverallScore(scores: {
  ux: number;
  seo: number;
  accessibility: number;
  performance: number;
}) {
  return Math.round((scores.ux + scores.seo + scores.accessibility + scores.performance) / 4);
}

export async function processReportPipeline(reportId: string, url: string, userId: string) {
  await updateReportStatus(reportId, "processing");
  await recordSubscriptionUsage(userId);

  const screens = await captureWebsiteScreenshots(url);
  const screenshotUrls: string[] = [];
  for (const screenshot of screens) {
    const url = await uploadScreenshot(reportId, screenshot.deviceType, screenshot.buffer);
    screenshotUrls.push(url);
  }

  const lighthouseAudit = await auditLighthouse(url);
  const summary = `Performance ${lighthouseAudit.performance}, Accessibility ${lighthouseAudit.accessibility}, SEO ${lighthouseAudit.seo}, Best Practices ${lighthouseAudit.bestPractices}.`;

  const gemini = await generateGeminiAnalysis({
    websiteUrl: url,
    lighthouseSummary: summary,
    screenshots: screenshotUrls,
  });

  const scores = {
    ux: Math.max(45, Math.min(100, Math.round(85 + (lighthouseAudit.accessibility - 80) * 0.2))),
    seo: lighthouseAudit.seo,
    accessibility: lighthouseAudit.accessibility,
    performance: lighthouseAudit.performance,
  };

  await saveAnalysisResults(reportId, {
    ux_score: scores.ux,
    seo_score: scores.seo,
    accessibility_score: scores.accessibility,
    performance_score: scores.performance,
    insights: gemini.insights,
    recommendations: gemini.recommendations,
    details: {
      lighthouse: lighthouseAudit.details,
      screenshots: screenshotUrls,
    } as any,
  });

  const overall = computeOverallScore(scores);
  await updateReportStatus(reportId, "completed", overall);
}
