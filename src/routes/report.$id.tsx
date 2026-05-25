import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Eye, Globe, Accessibility, Zap, Wand2, Download, ExternalLink, Sparkles, ArrowRight, Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Background } from "@/components/site/Background";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ScoreCard } from "@/components/site/ScoreCard";
import { mockScores, mockSuggestions, mockTrend } from "@/lib/mock-data";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, RadialBar, RadialBarChart, PolarAngleAxis } from "recharts";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/report/$id")({
  component: ReportPage,
});

function ReportPage() {
  const { id } = Route.useParams();
  const overall = Math.round((mockScores.ux + mockScores.seo + mockScores.accessibility + mockScores.performance) / 4);

  return (
    <div className="relative min-h-screen">
      <Background />
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 pt-10 pb-20">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Report · {id}</div>
            <h1 className="font-display mt-1 text-3xl font-semibold tracking-tight md:text-4xl">acme.com</h1>
            <a href="#" className="mt-1 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
              https://acme.com <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="bg-white/5"><Download className="mr-2 h-4 w-4" /> Export PDF</Button>
            <Button className="bg-[image:var(--gradient-primary)] text-primary-foreground glow hover:opacity-90">
              <Sparkles className="mr-2 h-4 w-4" /> Generate Lovable Prompt
            </Button>
          </div>
        </div>

        {/* Top area */}
        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-strong rounded-2xl p-2 lg:col-span-3">
            <div className="aspect-video relative overflow-hidden rounded-xl border border-border bg-[image:var(--gradient-soft)]">
              <div className="absolute inset-0 grid-bg opacity-60" />
              <div className="absolute inset-6 rounded-lg glass-strong p-4">
                <div className="h-3 w-24 rounded bg-white/20" />
                <div className="mt-2 h-6 w-2/3 rounded bg-white/15" />
                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="h-20 rounded-md bg-white/10" />
                  <div className="h-20 rounded-md bg-white/10" />
                  <div className="h-20 rounded-md bg-white/10" />
                </div>
              </div>
            </div>
          </motion.div>

          <div className="glass-strong relative overflow-hidden rounded-2xl p-6 lg:col-span-2">
            <div className="text-sm text-muted-foreground">Overall Score</div>
            <div className="mt-2 flex items-center gap-4">
              <div className="h-32 w-32">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart innerRadius="75%" outerRadius="100%" data={[{ value: overall, fill: "url(#gg)" }]} startAngle={90} endAngle={-270}>
                    <defs>
                      <linearGradient id="gg" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="oklch(0.72 0.22 295)" />
                        <stop offset="100%" stopColor="oklch(0.72 0.20 240)" />
                      </linearGradient>
                    </defs>
                    <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                    <RadialBar dataKey="value" cornerRadius={20} background={{ fill: "oklch(1 0 0 / 0.06)" }} />
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>
              <div>
                <div className="font-display text-5xl font-semibold gradient-text">{overall}</div>
                <div className="text-xs text-muted-foreground">/ 100</div>
                <div className="mt-3 inline-flex rounded-full bg-white/5 px-2.5 py-1 text-xs text-[color:var(--neon)]">Good</div>
              </div>
            </div>
            <div className="mt-4 h-20">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockTrend}>
                  <defs>
                    <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.72 0.22 295)" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="oklch(0.72 0.22 295)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" hide />
                  <Tooltip contentStyle={{ background: "oklch(0.18 0.04 270 / 0.9)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 8, color: "white" }} />
                  <Area type="monotone" dataKey="score" stroke="oklch(0.72 0.22 295)" fill="url(#ag)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Score cards */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ScoreCard label="UX" score={mockScores.ux} icon={<Eye className="h-4 w-4" />} />
          <ScoreCard label="SEO" score={mockScores.seo} icon={<Globe className="h-4 w-4" />} />
          <ScoreCard label="Accessibility" score={mockScores.accessibility} icon={<Accessibility className="h-4 w-4" />} />
          <ScoreCard label="Performance" score={mockScores.performance} icon={<Zap className="h-4 w-4" />} />
        </div>

        {/* Tabs */}
        <div className="glass-strong mt-8 rounded-2xl p-2">
          <Tabs defaultValue="ux">
            <TabsList className="bg-white/5">
              <TabsTrigger value="ux">UX</TabsTrigger>
              <TabsTrigger value="seo">SEO</TabsTrigger>
              <TabsTrigger value="a11y">Accessibility</TabsTrigger>
              <TabsTrigger value="mobile">Mobile</TabsTrigger>
              <TabsTrigger value="ai">AI Suggestions</TabsTrigger>
            </TabsList>

            <TabsContent value="ux" className="p-4">
              <ReviewBlock title="AI UX Feedback" items={[
                { label: "Visual hierarchy", value: 84 },
                { label: "Information density", value: 72 },
                { label: "CTA clarity", value: 90 },
                { label: "Whitespace balance", value: 78 },
              ]} />
            </TabsContent>
            <TabsContent value="seo" className="p-4">
              <ReviewBlock title="SEO Analysis" items={[
                { label: "Meta tags", value: 60 },
                { label: "Schema markup", value: 50 },
                { label: "Content quality", value: 82 },
                { label: "Internal links", value: 74 },
              ]} />
            </TabsContent>
            <TabsContent value="a11y" className="p-4">
              <ReviewBlock title="Accessibility Review" items={[
                { label: "Color contrast", value: 68 },
                { label: "ARIA labels", value: 80 },
                { label: "Keyboard nav", value: 76 },
                { label: "Alt text", value: 84 },
              ]} />
            </TabsContent>
            <TabsContent value="mobile" className="p-4">
              <ReviewBlock title="Mobile Responsiveness" icon={<Smartphone className="h-4 w-4" />} items={[
                { label: "Viewport scaling", value: 92 },
                { label: "Tap target size", value: 70 },
                { label: "Text legibility", value: 86 },
                { label: "Layout shift", value: 78 },
              ]} />
            </TabsContent>
            <TabsContent value="ai" className="p-4">
              <Accordion type="single" collapsible className="space-y-2">
                {mockSuggestions.map((s, i) => (
                  <AccordionItem key={s.title} value={`s-${i}`} className="glass rounded-xl border-0 px-4">
                    <AccordionTrigger className="hover:no-underline">
                      <div className="flex items-center gap-3">
                        <Wand2 className="h-4 w-4 text-[color:var(--neon)]" />
                        <span className="text-sm font-medium">{s.title}</span>
                        <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">{s.impact}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground">{s.desc}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>
          </Tabs>
        </div>

        {/* CTA */}
        <div className="glass-strong gradient-border glow mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl p-6">
          <div>
            <h3 className="font-display text-2xl font-semibold">Ready to redesign with AI?</h3>
            <p className="text-sm text-muted-foreground">Generate a ready‑to‑use Lovable prompt from this report.</p>
          </div>
          <Button className="bg-[image:var(--gradient-primary)] text-primary-foreground hover:opacity-90">
            Generate Lovable Prompt <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="mt-6 text-center">
          <Link to="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">← Back to dashboard</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function ReviewBlock({ title, items, icon }: { title: string; items: { label: string; value: number }[]; icon?: React.ReactNode }) {
  return (
    <div>
      <h3 className="flex items-center gap-2 text-lg font-semibold">{icon}{title}</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map((i) => (
          <div key={i.label} className="glass rounded-xl p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{i.label}</span>
              <span className="font-medium">{i.value}</span>
            </div>
            <Progress value={i.value} className="mt-2 h-1.5" />
          </div>
        ))}
      </div>
    </div>
  );
}
