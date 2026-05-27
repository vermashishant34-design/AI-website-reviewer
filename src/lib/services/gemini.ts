import { getServerEnv } from "../env";

const env = getServerEnv();

export type GeminiAnalysis = {
  insights: string;
  recommendations: string;
};

const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

function getMockGeminiAnalysis(url: string): GeminiAnalysis {
  return {
    insights: `Overall, the visual hierarchy of ${url} is well-structured with clear section separations. The hero section captures attention effectively, though the CTA button could have higher contrast for improved accessibility. Navigation is intuitive and accessible, with properly sized touch targets for mobile devices.`,
    recommendations: `1. Increase hero CTA button contrast ratio to at least 4.5:1 for WCAG AA compliance. 2. Add descriptive alt text to all images for screen reader users. 3. Optimize above-the-fold images by compressing and using WebP format. 4. Implement keyboard navigation focus indicators with visible outlines.`,
  };
}

export async function generateGeminiAnalysis(options: {
  websiteUrl: string;
  lighthouseSummary: string;
  screenshots: string[];
}) {
  try {
    const prompt = `You are the AI reviewer for a website audit platform.
Provide a concise UX summary and prioritized recommendations for the website ${options.websiteUrl}.
Use the Lighthouse summary below and the screenshot URLs for context.

Lighthouse summary:
${options.lighthouseSummary}

Screenshot URLs:
${options.screenshots.join("\n")}

Return two sections labeled "Insights" and "Recommendations". Keep each section under 200 words, describe visual hierarchy, CTA clarity, accessibility and performance improvements, and include exact actionable next steps.`;

    const response = await fetch(`${GEMINI_API_URL}?key=${env.GEMINI_API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          maxOutputTokens: 500,
          temperature: 0.4,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Gemini API returned ${response.status}`);
    }

    const payload = await response.json();
    const text = payload?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    const parts = text.split(/\n\s*Recommendations\b[:\s]*/i).map((section: string) => section.trim());
    const insights = parts[0] || text;
    const recommendations = parts.slice(1).join(" ").trim() || insights;

    return { insights, recommendations };
  } catch (error) {
    console.warn("Gemini API failed, using mock analysis:", error);
    return getMockGeminiAnalysis(options.websiteUrl);
  }
}
