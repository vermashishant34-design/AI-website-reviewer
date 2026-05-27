import { processReportPipeline } from "./services/report";
import { updateReportStatus } from "./db";

const activeJobs = new Set<string>();

export function scheduleReportAnalysis(reportId: string, url: string, userId: string) {
  if (activeJobs.has(reportId)) return;
  activeJobs.add(reportId);

  void (async () => {
    try {
      await processReportPipeline(reportId, url, userId);
    } catch (error) {
      console.error("Report pipeline failed:", error);
      try {
        await updateReportStatus(reportId, "failed");
      } catch (updateError) {
        console.error("Unable to mark report failed:", updateError);
      }
    } finally {
      activeJobs.delete(reportId);
    }
  })();
}
