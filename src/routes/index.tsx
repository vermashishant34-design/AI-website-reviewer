import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight, Search, Sparkles, Gauge, Eye, Smartphone, Wand2, BarChart3,
  Globe, Accessibility, Zap, CheckCircle2, Clipboard, Brain, ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Background } from "@/components/site/Background";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { AuthModal } from "@/components/site/AuthModal";
import { ScoreCard } from "@/components/site/ScoreCard";
import { mockScores, mockSuggestions, mockTrend } from "@/lib/mock-data";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Website Reviewer — Instant UX, SEO & Accessibility Audits" },
      { name: "description", content: "Get AI-powered UX, SEO, accessibility and redesign suggestions for any website in seconds." },
      { property: "og:title", content: "AI Website Reviewer" },
      { property: "og:description", content: "Audit any website with AI in seconds." },
    ],
  }),
  component: Home,
});

function Home() {
  const [url, setUrl] = useState("");
  const [authOpen, setAuthOpen] = useState(false);
  const navigate = useNavigate();

  const onAnalyze = () => {
    if (!url) return;
    setAuthOpen(true);
  };

  return (
    <div className="relative min-h-screen">
      <Background />
      <Navbar onLogin={() => setAuthOpen(true)} />

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6 pt-20 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="mx-auto inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground"
        >
          <Sparkles className="h-3 w-3 text-[color:var(--neon)]" />
          Powered by frontier AI models
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05, duration: 0.6 }}
          className="font-display mx-auto mt-6 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl"
        >
          AI‑Powered <span className="gradient-text">Website Analyzer</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}
          className="mx-auto mt-5 max-w-2xl text-balance text-lg text-muted-foreground"
        >
          Get UX, SEO, Accessibility, and Redesign Suggestions in Seconds.
        </motion.p>

        {/* URL input */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.5 }}
          className="mx-auto mt-10 max-w-2xl"
        >
          <div className="gradient-border glow rounded-2xl">
            <div className="glass-strong flex items-center gap-2 rounded-2xl p-2">
              <div className="flex items-center pl-3 text-muted-foreground">
                <Search className="h-4 w-4" />
              </div>
              <Input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && onAnalyze()}
                placeholder="https://yourwebsite.com"
                className="h-12 border-0 bg-transparent text-base shadow-none focus-visible:ring-0"
              />
              <Button
                onClick={onAnalyze}
                size="lg"
                className="h-12 rounded-xl bg-[image:var(--gradient-primary)] px-6 text-primary-foreground hover:opacity-90"
              >
                Analyze Website <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* trust badges */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {[
              { icon: Brain, label: "AI‑Powered" },
              { icon: Globe, label: "SEO Analysis" },
              { icon: Eye, label: "UX Review" },
              { icon: Accessibility, label: "Accessibility Audit" },
            ].map((b) => (
              <div key={b.label} className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-muted-foreground">
                <b.icon className="h-3.5 w-3.5 text-[color:var(--neon)]" /> {b.label}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Floating UI cards */}
        <FloatingCards />
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeader eyebrow="How it works" title="From URL to insight in seconds" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { icon: Clipboard, title: "Paste Website URL", desc: "Drop any public URL — landing, app, blog or store." },
            { icon: Brain, title: "AI Analyzes Your Website", desc: "We render, audit, and review with multi‑agent AI." },
            { icon: Wand2, title: "Get Redesign Suggestions", desc: "Receive actionable, prioritized improvements." },
          ].map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass group relative overflow-hidden rounded-2xl p-6"
            >
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/20 blur-2xl transition-opacity group-hover:opacity-100" />
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-[image:var(--gradient-soft)] border border-border">
                <s.icon className="h-5 w-5 text-[color:var(--neon)]" />
              </div>
              <div className="mt-4 text-xs text-muted-foreground">Step {i + 1}</div>
              <h3 className="mt-1 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeader eyebrow="Features" title="Everything you need to ship a better site" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Eye, title: "UX Analysis", desc: "Heuristic + visual review of clarity, hierarchy and flow." },
            { icon: Globe, title: "SEO Audit", desc: "Meta, schema, performance and content signal scoring." },
            { icon: Accessibility, title: "Accessibility Review", desc: "WCAG 2.2 checks, contrast, ARIA and keyboard paths." },
            { icon: Smartphone, title: "Mobile Responsiveness", desc: "Layouts validated across 12 viewports and devices." },
            { icon: Wand2, title: "AI Redesign Suggestions", desc: "Concrete copy, layout and component improvements." },
            { icon: Gauge, title: "Website Scoring", desc: "Composite score with category breakdown and trends." },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="glass group relative overflow-hidden rounded-2xl p-6 transition"
            >
              <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[color:var(--neon)]/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-[image:var(--gradient-soft)] border border-border">
                <f.icon className="h-5 w-5 text-[color:var(--neon)]" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Demo report preview */}
      <section id="demo" className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeader eyebrow="Live preview" title="A peek at your AI audit report" />
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass-strong gradient-border mt-12 overflow-hidden rounded-3xl p-2"
        >
          <div className="rounded-2xl bg-background/40 p-6">
            {/* fake browser */}
            <div className="flex items-center gap-2 border-b border-border/60 pb-3">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
              </div>
              <div className="ml-3 flex-1 truncate rounded-md bg-white/5 px-3 py-1 text-xs text-muted-foreground">https://acme.com</div>
              <div className="text-xs text-muted-foreground">Overall <span className="ml-1 gradient-text font-semibold">84</span></div>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-5">
              <div className="lg:col-span-3">
                <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-[image:var(--gradient-soft)] relative">
                  <div className="absolute inset-0 grid-bg opacity-60" />
                  <div className="absolute inset-6 rounded-lg glass-strong p-4">
                    <div className="h-3 w-24 rounded bg-white/20" />
                    <div className="mt-2 h-6 w-2/3 rounded bg-white/15" />
                    <div className="mt-2 h-3 w-1/2 rounded bg-white/10" />
                    <div className="mt-6 grid grid-cols-3 gap-3">
                      <div className="h-16 rounded-md bg-white/10" />
                      <div className="h-16 rounded-md bg-white/10" />
                      <div className="h-16 rounded-md bg-white/10" />
                    </div>
                  </div>
                  <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[color:var(--neon)]/40 to-transparent animate-scan" />
                </div>

                <div className="mt-6 glass rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium">7‑day score trend</div>
                    <BarChart3 className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="mt-2 h-32">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={mockTrend}>
                        <XAxis dataKey="name" tick={{ fill: "oklch(0.7 0.03 270)", fontSize: 11 }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ background: "oklch(0.18 0.04 270 / 0.9)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 8, color: "white" }} />
                        <Line type="monotone" dataKey="score" stroke="oklch(0.72 0.22 295)" strokeWidth={2.5} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 lg:col-span-2">
                <ScoreCard label="UX" score={mockScores.ux} icon={<Eye className="h-4 w-4" />} />
                <ScoreCard label="SEO" score={mockScores.seo} icon={<Globe className="h-4 w-4" />} />
                <ScoreCard label="Accessibility" score={mockScores.accessibility} icon={<Accessibility className="h-4 w-4" />} />
                <ScoreCard label="Performance" score={mockScores.performance} icon={<Zap className="h-4 w-4" />} />
              </div>
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {mockSuggestions.slice(0, 4).map((s) => (
                <div key={s.title} className="glass rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-medium"><Wand2 className="h-4 w-4 text-[color:var(--neon)]" /> {s.title}</div>
                    <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">{s.impact}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-muted-foreground">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Final CTA */}
      <section id="pricing" className="mx-auto max-w-7xl px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass-strong gradient-border glow relative overflow-hidden rounded-3xl p-12 text-center"
        >
          <div className="absolute inset-0 -z-10 bg-[image:var(--gradient-soft)]" />
          <ShieldCheck className="mx-auto h-8 w-8 text-[color:var(--neon)]" />
          <h2 className="font-display mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
            Start Your <span className="gradient-text">Free AI</span> Website Audit
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            No credit card. Get your first report in under 60 seconds.
          </p>
          <Button
            size="lg"
            onClick={() => setAuthOpen(true)}
            className="mt-8 h-12 rounded-xl bg-[image:var(--gradient-primary)] px-7 text-primary-foreground hover:opacity-90 glow"
          >
            Analyze My Website <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[color:var(--neon)]" /> Free forever plan</span>
            <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[color:var(--neon)]" /> No setup</span>
            <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-[color:var(--neon)]" /> Cancel anytime</span>
          </div>
        </motion.div>
      </section>

      <Footer />
      <AuthModal open={authOpen} onOpenChange={setAuthOpen} redirectUrl={url} />
    </div>
  );
}

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
        <Sparkles className="h-3 w-3 text-[color:var(--neon)]" /> {eyebrow}
      </div>
      <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight md:text-5xl">{title}</h2>
    </div>
  );
}

function FloatingCards() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 hidden md:block">
      <motion.div
        animate={{ y: [0, -14, 0] }} transition={{ duration: 6, repeat: Infinity }}
        className="glass absolute left-6 top-40 w-48 rounded-xl p-3"
      >
        <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Performance</div>
        <div className="mt-1 flex items-baseline justify-between">
          <span className="font-display text-2xl font-semibold gradient-text">88</span>
          <Zap className="h-4 w-4 text-[color:var(--neon)]" />
        </div>
      </motion.div>
      <motion.div
        animate={{ y: [0, 14, 0] }} transition={{ duration: 7, repeat: Infinity }}
        className="glass absolute right-8 top-56 w-52 rounded-xl p-3"
      >
        <div className="text-[10px] uppercase tracking-wider text-muted-foreground">AI Suggestion</div>
        <div className="mt-1 text-sm">Improve hero contrast for AA compliance</div>
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0] }} transition={{ duration: 8, repeat: Infinity }}
        className="glass absolute left-16 bottom-10 w-44 rounded-xl p-3"
      >
        <div className="text-[10px] uppercase tracking-wider text-muted-foreground">SEO</div>
        <div className="mt-1 flex items-baseline justify-between">
          <span className="font-display text-2xl font-semibold gradient-text">71</span>
          <Globe className="h-4 w-4 text-[color:var(--neon)]" />
        </div>
      </motion.div>
    </div>
  );
}
