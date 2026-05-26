import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Eye, Globe, Accessibility, Zap, Wand2, Download, ExternalLink, Sparkles, ArrowRight,
  ShoppingBag, Star, TrendingUp, CheckCircle2, AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Background } from "@/components/site/Background";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ScoreCard } from "@/components/site/ScoreCard";
import { mockScores, mockSuggestions, mockTrend } from "@/lib/mock-data";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, RadialBar, RadialBarChart, PolarAngleAxis } from "recharts";

export const Route = createFileRoute("/report/$id")({
  component: ReportPage,
});

const categories = [
  {
    key: "ux", label: "UX", score: mockScores.ux, icon: Eye,
    color: "oklch(0.62 0.18 25)",
    items: [
      { label: "Visual hierarchy", value: 84 },
      { label: "Information density", value: 72 },
      { label: "CTA clarity", value: 90 },
      { label: "Whitespace balance", value: 78 },
    ],
  },
  {
    key: "seo", label: "SEO", score: mockScores.seo, icon: Globe,
    color: "oklch(0.62 0.16 250)",
    items: [
      { label: "Meta tags", value: 60 },
      { label: "Schema markup", value: 50 },
      { label: "Content quality", value: 82 },
      { label: "Internal links", value: 74 },
    ],
  },
  {
    key: "a11y", label: "Accessibility", score: mockScores.accessibility, icon: Accessibility,
    color: "oklch(0.6 0.17 150)",
    items: [
      { label: "Color contrast", value: 68 },
      { label: "ARIA labels", value: 80 },
      { label: "Keyboard nav", value: 76 },
      { label: "Alt text", value: 84 },
    ],
  },
  {
    key: "mobile", label: "Mobile", score: mockScores.performance, icon: Zap,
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
            <Button variant="outline" className="rounded-full"><Download className="mr-2 h-4 w-4" /> Export PDF</Button>
            <Button className="btn-pill bg-primary text-primary-foreground hover:bg-primary/90">
              <Sparkles className="mr-2 h-4 w-4" /> Generate Lovable Prompt
            </Button>
          </div>
        </div>

        {/* Top area */}
        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          {/* Site Preview Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-white p-2 pin-shadow ring-1 ring-[color:var(--border)] lg:col-span-3"
          >
            <div className="aspect-video relative overflow-hidden rounded-xl bg-gradient-to-br from-rose-50 via-white to-amber-50">
              {/* browser chrome */}
              <div className="flex items-center gap-1.5 border-b border-black/5 bg-white/70 px-3 py-2 backdrop-blur">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <div className="mx-auto rounded-full bg-black/5 px-3 py-0.5 text-[10px] text-muted-foreground">acme.com</div>
              </div>
              {/* fake site */}
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="grid h-7 w-7 place-items-center rounded-lg bg-primary text-white text-xs font-bold">A</div>
                    <span className="text-sm font-semibold text-foreground">Acme</span>
                  </div>
                  <div className="hidden gap-3 text-[11px] text-muted-foreground sm:flex">
                    <span>Shop</span><span>Stories</span><span>About</span>
                  </div>
                  <div className="h-6 w-6 rounded-full bg-black/10" />
                </div>

                <div className="mt-4 grid grid-cols-5 gap-3">
                  <div className="col-span-3 rounded-lg bg-gradient-to-br from-primary/15 to-amber-200/40 p-4">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-primary">New drop</div>
                    <div className="font-display mt-1 text-base font-bold leading-tight text-foreground">
                      Soft minimal essentials, made to last.
                    </div>
                    <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[10px] font-semibold text-white">
                      Shop now <ArrowRight className="h-2.5 w-2.5" />
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-[10px] text-muted-foreground">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      <span>4.8 · 2.1k reviews</span>
                    </div>
                  </div>
                  <div className="col-span-2 space-y-2">
                    {[
                      { name: "Linen tee", price: "$48" },
                      { name: "Wide trouser", price: "$92" },
                      { name: "Canvas tote", price: "$36" },
                    ].map((p) => (
                      <div key={p.name} className="flex items-center gap-2 rounded-md bg-white/80 p-2 ring-1 ring-black/5">
                        <div className="h-8 w-8 rounded bg-gradient-to-br from-stone-200 to-stone-300" />
                        <div className="flex-1">
                          <div className="text-[11px] font-medium text-foreground">{p.name}</div>
                          <div className="text-[10px] text-muted-foreground">{p.price}</div>
                        </div>
                        <ShoppingBag className="h-3 w-3 text-muted-foreground" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* scan overlay */}
              <motion.div
                aria-hidden
                initial={{ y: "-100%" }} animate={{ y: "120%" }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute inset-x-0 h-12 bg-gradient-to-b from-transparent via-primary/20 to-transparent"
              />
            </div>
          </motion.div>

          {/* Overall score */}
          <div className="relative overflow-hidden rounded-2xl bg-white p-6 pin-shadow ring-1 ring-[color:var(--border)] lg:col-span-2">
            <div className="text-sm text-muted-foreground">Overall Score</div>
            <div className="mt-2 flex items-center gap-4">
              <div className="h-32 w-32">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart innerRadius="75%" outerRadius="100%" data={[{ value: overall, fill: "oklch(0.58 0.23 27)" }]} startAngle={90} endAngle={-270}>
                    <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                    <RadialBar dataKey="value" cornerRadius={20} background={{ fill: "oklch(0.95 0.01 80)" }} />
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
                  <Tooltip contentStyle={{ background: "white", border: "1px solid oklch(0.92 0.01 80)", borderRadius: 8 }} />
                  <Area type="monotone" dataKey="score" stroke="oklch(0.58 0.23 27)" fill="url(#ag)" strokeWidth={2} />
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

        {/* Vertical bar diagram for all categories */}
        <section className="mt-10 rounded-2xl bg-white p-6 pin-shadow ring-1 ring-[color:var(--border)] sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight">Category breakdown</h2>
              <p className="text-sm text-muted-foreground">Compare UX, SEO, Accessibility and Mobile side by side.</p>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" />≥ 85</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-500" />70–84</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-rose-500" />&lt; 70</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {categories.map((cat, i) => <VerticalBar key={cat.key} cat={cat} delay={i * 0.1} />)}
          </div>
        </section>

        {/* AI suggestions BELOW the diagram */}
        <section className="mt-8 rounded-2xl bg-white p-6 pin-shadow ring-1 ring-[color:var(--border)] sm:p-8">
          <div className="flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-primary" />
            <h2 className="font-display text-2xl font-bold tracking-tight">AI Suggestions</h2>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">Prioritized fixes generated from the four categories above.</p>

          <Accordion type="single" collapsible className="mt-5 space-y-2">
            {mockSuggestions.map((s, i) => {
              const tone = s.impact === "High" ? "bg-rose-50 text-rose-700" : s.impact === "Medium" ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700";
              return (
                <AccordionItem key={s.title} value={`s-${i}`} className="rounded-xl border border-[color:var(--border)] px-4 data-[state=open]:bg-[color:var(--muted)]/40">
                  <AccordionTrigger className="hover:no-underline">
                    <div className="flex flex-1 items-center gap-3 pr-3 text-left">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                        {s.impact === "High" ? <AlertTriangle className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                      </span>
                      <span className="text-sm font-semibold text-foreground">{s.title}</span>
                      <span className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${tone}`}>{s.impact}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">{s.desc}</AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </section>

        {/* CTA */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-br from-primary to-rose-500 p-8 text-white pin-shadow">
          <div>
            <h3 className="font-display text-2xl font-bold">Ready to redesign with AI?</h3>
            <p className="text-sm text-white/85">Generate a ready‑to‑use Lovable prompt from this report.</p>
          </div>
          <Button className="btn-pill bg-white text-primary hover:bg-white/90">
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

function VerticalBar({ cat, delay }: { cat: typeof categories[number]; delay: number }) {
  const Icon = cat.icon;
  const toneRing =
    cat.score >= 85 ? "ring-emerald-200" :
    cat.score >= 70 ? "ring-amber-200" : "ring-rose-200";
  const dot =
    cat.score >= 85 ? "bg-emerald-500" :
    cat.score >= 70 ? "bg-amber-500" : "bg-rose-500";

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
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-white ring-1 ring-[color:var(--border)]" style={{ color: cat.color }}>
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
            style={{ background: `linear-gradient(180deg, ${cat.color}, color-mix(in oklab, ${cat.color} 60%, white))` }}
          />
          {/* grid ticks */}
          {[25, 50, 75].map((t) => (
            <div key={t} className="absolute inset-x-0 border-t border-dashed border-black/5" style={{ bottom: `${t}%` }} />
          ))}
        </div>
        <div className="flex-1">
          <div className="font-display text-3xl font-extrabold leading-none" style={{ color: cat.color }}>{cat.score}</div>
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
