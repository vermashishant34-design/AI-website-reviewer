import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  Eye,
  Globe,
  Accessibility,
  Zap,
  Wand2,
  Download,
  ExternalLink,
  Sparkles,
  ArrowRight,
  ShoppingBag,
  Star,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Background } from "@/components/site/Background";
import { Navbar } from "@/components/site/Navbar";
import CategoryBreakdown from "@/components/site/CategoryBreakdown";
import { useAuth } from "@/components/site/AuthProvider";
import { ScoreCard } from "@/components/site/ScoreCard";
import { fetchJson } from "@/lib/api-client";
import { mockScores, mockSuggestions, mockTrend } from "@/lib/mock-data";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  RadialBar,
  RadialBarChart,
  PolarAngleAxis,
} from "recharts";

export const Route = createFileRoute("/report/$id")({
  component: ReportPage,
});

const createCategoryData = (scores: {
  ux: number;
  seo: number;
  accessibility: number;
  performance: number;
}) => [
  {
    key: "ux",
    label: "UX",
    score: scores.ux,
    icon: Eye,
    color: "oklch(0.62 0.18 25)",
    items: [
      { label: "Visual hierarchy", value: 84 },
      { label: "Information density", value: 72 },
      { label: "CTA clarity", value: 90 },
      { label: "Whitespace balance", value: 78 },
    ],
  },
  {
    key: "seo",
    label: "SEO",
    score: scores.seo,
    icon: Globe,
    color: "oklch(0.62 0.16 250)",
    items: [
      { label: "Meta tags", value: 60 },
      { label: "Schema markup", value: 50 },
      { label: "Content quality", value: 82 },
      { label: "Internal links", value: 74 },
    ],
  },
  {
    key: "a11y",
    label: "Accessibility",
    score: scores.accessibility,
    icon: Accessibility,
    color: "oklch(0.6 0.17 150)",
    items: [
      { label: "Color contrast", value: 68 },
      { label: "ARIA labels", value: 80 },
      { label: "Keyboard nav", value: 76 },
      { label: "Alt text", value: 84 },
    ],
  },
  {
    key: "mobile",
    label: "Mobile",
    score: scores.performance,
    icon: Zap,
    color: "oklch(0.65 0.17 60)",
    items: [
      { label: "Viewport scaling", value: 92 },
      { label: "Tap target size", value: 70 },
      { label: "Text legibility", value: 86 },
      { label: "Layout shift", value: 78 },
    ],
  },
];

function ReportPage() {
  const { id } = Route.useParams();
  const auth = useAuth();

  useEffect(() => {
    if (id !== "demo" && !auth.isAuthenticated) {
      auth.showAuthModal({ redirect: `/report/${id}` });
    }
  }, [id, auth]);

  const mockDemoReport = {
    id: "demo",
    website_url: "https://example.com",
    status: "completed",
    overall_score: 79,
    created_at: new Date().toISOString(),
    analysis_results: [
      {
        ux_score: 82,
        seo_score: 71,
        accessibility_score: 76,
        performance_score: 88,
        insights:
          "The website has a clean, modern design with good visual hierarchy. The hero section is prominent and draws attention effectively. Navigation is intuitive, but could benefit from more descriptive labels.",
        recommendations:
          "1. Improve color contrast for secondary text to meet WCAG AA standards. 2. Add more descriptive alt text to images. 3. Optimize image loading with lazy loading. 4. Add clear call-to-action buttons above the fold on all pages.",
      },
    ],
    screenshots: [
      { image_url: "https://via.placeholder.com/1200x800", device_type: "desktop" },
      { image_url: "https://via.placeholder.com/800x1200", device_type: "mobile" },
    ],
  };

  const {
    data: report,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["report", id],
    queryFn: async () => {
      if (!id) throw new Error("Missing report id");
      if (id === "demo") {
        return mockDemoReport;
      }
      const body = await fetchJson<{
        report: {
          id: string;
          website_url: string;
          status: string;
          overall_score: number | null;
          created_at: string;
          analysis_results: Array<{
            ux_score: number;
            seo_score: number;
            accessibility_score: number;
            performance_score: number;
            insights: string;
            recommendations: string;
          }>;
          screenshots: Array<{ image_url: string; device_type: string }>;
        };
      }>(`/api/reports/${id}`);
      return body.report;
    },
    enabled: !!id,
    retry: false,
  });

  const result = report?.analysis_results?.[0];
  const scores = result
    ? {
        ux: result.ux_score,
        seo: result.seo_score,
        accessibility: result.accessibility_score,
        performance: result.performance_score,
      }
    : mockScores;

  const categoryData = createCategoryData(scores);
  const overall =
    report?.overall_score ??
    Math.round((scores.ux + scores.seo + scores.accessibility + scores.performance) / 4);

  const displayReport = report || mockDemoReport;

  const generateLovablePrompt = () => {
    const prompt = `Generate a modern, responsive website with the following improvements based on this audit report:

Overall Score: ${overall}/100
UX Score: ${scores.ux}/100
SEO Score: ${scores.seo}/100
Accessibility Score: ${scores.accessibility}/100
Performance Score: ${scores.performance}/100

Key Improvements Needed:
${result?.insights || "Improve visual hierarchy and user experience"}

Recommendations:
${result?.recommendations || "1. Improve color contrast for accessibility. 2. Optimize image loading. 3. Add clear CTAs. 4. Improve mobile responsiveness."}

Please create a beautiful, modern website with excellent UX, SEO, accessibility, and performance.`;

    navigator.clipboard.writeText(prompt);
    alert("Lovable prompt copied to clipboard!");
  };

  const exportPDF = () => {
    const content = `
LUMINA AI WEBSITE AUDIT REPORT
===============================
Website: ${displayReport?.website_url || "Demo Report"}
Date: ${new Date().toLocaleDateString()}
Overall Score: ${overall}/100

SCORES
------
UX: ${scores.ux}/100
SEO: ${scores.seo}/100
Accessibility: ${scores.accessibility}/100
Performance: ${scores.performance}/100

INSIGHTS
--------
${result?.insights || "The website has a clean design with good potential."}

RECOMMENDATIONS
---------------
${result?.recommendations || "1. Improve accessibility features. 2. Optimize performance. 3. Enhance SEO. 4. Improve UX elements."}
    `.trim();

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `audit-report-${id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading && id !== "demo") {
    return (
      <div className="relative min-h-screen">
        <Background />
        <Navbar />
        <main className="mx-auto max-w-7xl px-6 pt-10 pb-20">
          <div className="glass animate-pulse rounded-3xl p-8">
            <div className="h-8 w-3/4 bg-slate-300/40 rounded-full mb-6" />
            <div className="h-64 bg-slate-300/40 rounded-3xl" />
          </div>
        </main>
      </div>
    );
  }

  if (error && id !== "demo") {
    return (
      <div className="relative min-h-screen">
        <Background />
        <Navbar />
        <main className="mx-auto max-w-7xl px-6 pt-10 pb-20">
          <div className="glass rounded-3xl p-8 text-center">
            <AlertTriangle className="mx-auto h-12 w-12 text-rose-500" />
            <h1 className="mt-4 text-2xl font-semibold text-foreground">Unable to load report</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {error instanceof Error ? error.message : "Something went wrong."}
            </p>
            <Link
              to="/dashboard"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Back to dashboard
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <Background />
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 pt-10 pb-20">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
              <span>Report · {id}</span>
              <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-700">
                {displayReport.status ?? "pending"}
              </span>
            </div>
            <h1 className="font-display mt-1 text-3xl font-semibold tracking-tight md:text-4xl">
              {displayReport.website_url ?? "Untitled report"}
            </h1>
            {displayReport.website_url && (
              <a
                href={displayReport.website_url}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
              >
                {displayReport.website_url.replace(/(^https?:\/\/)|\/$/g, "")}{" "}
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-full" onClick={exportPDF}>
              <Download className="mr-2 h-4 w-4" /> Export Report
            </Button>
            <Button
              className="btn-pill bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={generateLovablePrompt}
            >
              <Sparkles className="mr-2 h-4 w-4" /> Generate Prompt
            </Button>
          </div>
        </div>

        {/* Top area */}
        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          {/* Mock preview removed — using the detailed Category breakdown below */}

          {/* Overall score */}
          <div className="relative overflow-hidden rounded-2xl bg-white p-6 pin-shadow ring-1 ring-[color:var(--border)] lg:col-span-2">
            <div className="text-sm text-muted-foreground">Overall Score</div>
            <div className="mt-2 flex items-center gap-4">
              <div className="h-32 w-32">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart
                    innerRadius="75%"
                    outerRadius="100%"
                    data={[{ value: overall, fill: "oklch(0.58 0.23 27)" }]}
                    startAngle={90}
                    endAngle={-270}
                  >
                    <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                    <RadialBar
                      dataKey="value"
                      cornerRadius={20}
                      background={{ fill: "oklch(0.95 0.01 80)" }}
                    />
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>
              <div>
                <div className="font-display text-5xl font-extrabold text-primary">{overall}</div>
                <div className="text-xs text-muted-foreground">/ 100</div>
                <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  <TrendingUp className="h-3 w-3" /> Good
                </div>
              </div>
            </div>
            <div className="mt-4 h-20">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockTrend}>
                  <defs>
                    <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.58 0.23 27)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="oklch(0.58 0.23 27)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" hide />
                  <Tooltip
                    contentStyle={{
                      background: "white",
                      border: "1px solid oklch(0.92 0.01 80)",
                      borderRadius: 8,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="oklch(0.58 0.23 27)"
                    fill="url(#ag)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Score cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ScoreCard label="UX" score={scores.ux} icon={<Eye className="h-4 w-4" />} />
          <ScoreCard label="SEO" score={scores.seo} icon={<Globe className="h-4 w-4" />} />
          <ScoreCard
            label="Accessibility"
            score={scores.accessibility}
            icon={<Accessibility className="h-4 w-4" />}
          />
          <ScoreCard
            label="Performance"
            score={scores.performance}
            icon={<Zap className="h-4 w-4" />}
          />
        </div>

        {/* Category breakdown (from backend scores) */}
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {categoryData.map((cat, index) => (
            <VerticalBar key={cat.key} cat={cat} delay={index * 0.06} />
          ))}
        </div>

        {displayReport?.screenshots?.length ? (
          <section className="mt-8 rounded-2xl bg-white p-6 pin-shadow ring-1 ring-[color:var(--border)] sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight">Screenshots</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Visual context from desktop and mobile renders.
                </p>
              </div>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {displayReport.screenshots.map((screenshot) => (
                <div
                  key={`${screenshot.device_type}-${screenshot.image_url}`}
                  className="overflow-hidden rounded-3xl border border-border bg-slate-950"
                >
                  <img
                    src={screenshot.image_url}
                    alt={`${screenshot.device_type} screenshot`}
                    className="h-72 w-full object-cover"
                  />
                  <div className="border-t border-border bg-slate-950/80 px-4 py-3 text-sm text-muted-foreground">
                    {screenshot.device_type} screenshot
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* AI suggestions BELOW the diagram */}
        <section className="mt-8 rounded-2xl bg-white p-6 pin-shadow ring-1 ring-[color:var(--border)] sm:p-8">
          <div className="flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-primary" />
            <h2 className="font-display text-2xl font-bold tracking-tight">AI Suggestions</h2>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Prioritized fixes generated from the four categories above.
          </p>

          <Accordion type="single" collapsible className="mt-5 space-y-2">
            {(result
              ? [
                  { title: "Insights", impact: "High", desc: result.insights },
                  { title: "Recommendations", impact: "Medium", desc: result.recommendations },
                ]
              : mockSuggestions
            ).map((s, i) => {
              const tone =
                s.impact === "High"
                  ? "bg-rose-50 text-rose-700"
                  : s.impact === "Medium"
                    ? "bg-amber-50 text-amber-700"
                    : "bg-emerald-50 text-emerald-700";
              return (
                <AccordionItem
                  key={`${s.title}-${i}`}
                  value={`s-${i}`}
                  className="rounded-xl border border-[color:var(--border)] px-4 data-[state=open]:bg-[color:var(--muted)]/40"
                >
                  <AccordionTrigger className="hover:no-underline">
                    <div className="flex flex-1 items-center gap-3 pr-3 text-left">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                        {s.impact === "High" ? (
                          <AlertTriangle className="h-3.5 w-3.5" />
                        ) : (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        )}
                      </span>
                      <span className="text-sm font-semibold text-foreground">{s.title}</span>
                      <span
                        className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${tone}`}
                      >
                        {s.impact}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">
                    {s.desc}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </section>

        {/* CTA */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-br from-primary to-rose-500 p-8 text-white pin-shadow">
          <div>
            <h3 className="font-display text-2xl font-bold">Ready to redesign with AI?</h3>
            <p className="text-sm text-white/85">
              Generate a ready‑to‑use prompt from this report.
            </p>
          </div>
          <Button
            className="btn-pill bg-white text-primary hover:bg-white/90"
            onClick={generateLovablePrompt}
          >
            Generate Prompt <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="mt-6 text-center">
          <Link to="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
            ← Back to dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}

function VerticalBar({
  cat,
  delay,
}: {
  cat: ReturnType<typeof createCategoryData>[number];
  delay: number;
}) {
  const Icon = cat.icon;
  const toneRing =
    cat.score >= 85 ? "ring-emerald-200" : cat.score >= 70 ? "ring-amber-200" : "ring-rose-200";
  const dot = cat.score >= 85 ? "bg-emerald-500" : cat.score >= 70 ? "bg-amber-500" : "bg-rose-500";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.45 }}
      className={`group flex flex-col rounded-2xl bg-[color:var(--muted)]/40 p-4 ring-1 ${toneRing} transition hover:-translate-y-1 hover:bg-white hover:pin-shadow`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="grid h-8 w-8 place-items-center rounded-xl bg-white ring-1 ring-[color:var(--border)]"
            style={{ color: cat.color }}
          >
            <Icon className="h-4 w-4" />
          </span>
          <div className="text-sm font-semibold text-foreground">{cat.label}</div>
        </div>
        <span className={`h-2 w-2 rounded-full ${dot}`} />
      </div>

      {/* The vertical bar */}
      <div className="mt-4 flex items-end gap-3">
        <div className="relative h-44 w-8 overflow-hidden rounded-full bg-white ring-1 ring-[color:var(--border)]">
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: `${cat.score}%` }}
            viewport={{ once: true }}
            transition={{ delay: delay + 0.1, duration: 0.9, ease: "easeOut" }}
            className="absolute inset-x-0 bottom-0 rounded-full"
            style={{
              background: `linear-gradient(180deg, ${cat.color}, color-mix(in oklab, ${cat.color} 60%, white))`,
            }}
          />
          {/* grid ticks */}
          {[25, 50, 75].map((t) => (
            <div
              key={t}
              className="absolute inset-x-0 border-t border-dashed border-black/5"
              style={{ bottom: `${t}%` }}
            />
          ))}
        </div>

        {/* Y-axis labels for visibility */}
        <div className="relative h-44 w-10 text-[11px] text-muted-foreground flex flex-col justify-end items-end mr-2">
          {[100, 75, 50, 25, 0].map((v) => (
            <div key={v} style={{ height: "0px" }} className="relative w-full" aria-hidden>
              <span
                className="absolute -right-2 transform translate-y-1/2"
                style={{ bottom: `${v}%` }}
              >
                {v}
              </span>
            </div>
          ))}
        </div>

        <div className="flex-1">
          <div
            className="font-display text-3xl font-extrabold leading-none"
            style={{ color: cat.color }}
          >
            {cat.score}
          </div>
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">/ 100</div>
        </div>
      </div>

      {/* sub items */}
      <ul className="mt-4 space-y-1.5 border-t border-dashed border-[color:var(--border)] pt-3">
        {cat.items.map((i) => (
          <li key={i.label} className="flex items-center justify-between text-[11px]">
            <span className="text-muted-foreground">{i.label}</span>
            <span className="font-semibold text-foreground">{i.value}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
