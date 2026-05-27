import { chromium } from "playwright";
import { getServerEnv } from "../env";

export type ScreenshotCapture = {
  deviceType: "desktop" | "mobile";
  buffer: Uint8Array;
};

async function capturePageScreenshot(
  url: string,
  viewport: { width: number; height: number },
  deviceType: "desktop" | "mobile",
) {
  const env = getServerEnv();
  if (env.PLAYWRIGHT_BROWSERS_PATH) {
    process.env.PLAYWRIGHT_BROWSERS_PATH = env.PLAYWRIGHT_BROWSERS_PATH;
  }

  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  try {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    await page.evaluate(() => {
      window.scrollTo(0, 0);
    });
    return {
      deviceType,
      buffer: (await page.screenshot({ fullPage: true, type: "png" })) as Uint8Array,
    };
  } finally {
    await browser.close();
  }
}

function getMockScreenshots(): ScreenshotCapture[] {
  const mockBuffer = new Uint8Array([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52,
    0x00, 0x00, 0x00, 0x10, 0x00, 0x00, 0x00, 0x10, 0x08, 0x06, 0x00, 0x00, 0x00, 0x1f, 0xf3, 0xff,
    0x61, 0x00, 0x00, 0x00, 0x04, 0x73, 0x42, 0x49, 0x54, 0x08, 0x08, 0x08, 0x08, 0x7c, 0x08, 0x64,
    0x88, 0x00, 0x00, 0x00, 0x1c, 0x49, 0x44, 0x41, 0x54, 0x08, 0xd7, 0x63, 0xf8, 0xff, 0xff, 0x3f,
    0x03, 0x02, 0x1a, 0x03, 0x89, 0x01, 0x00, 0x05, 0x48, 0x01, 0xdf, 0xff, 0xde, 0x0d, 0x00, 0x00,
    0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
  ]);

  return [
    { deviceType: "desktop", buffer: mockBuffer },
    { deviceType: "mobile", buffer: mockBuffer },
  ];
}

export async function captureWebsiteScreenshots(url: string) {
  try {
    const desktop = await capturePageScreenshot(url, { width: 1440, height: 900 }, "desktop");
    const mobile = await capturePageScreenshot(url, { width: 390, height: 844 }, "mobile");
    return [desktop, mobile];
  } catch (error) {
    console.warn("Playwright screenshots failed, using mock data:", error);
    return getMockScreenshots();
  }
}
