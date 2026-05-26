import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight, Search, Sparkles, Gauge, Eye, Smartphone, Wand2, BarChart3,
  Globe, Accessibility, Zap, CheckCircle2, Clipboard, Brain, ShieldCheck, Heart, Bookmark, Share2,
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
      { title: "PinReview — Pin-perfect AI audits for your storefront" },
      { name: "description", content: "AI-powered UX, SEO and accessibility audits, served on a Pinterest-style board." },
      { property: "og:title", content: "PinReview" },
      { property: "og:description", content: "Audit any website with AI in seconds." },
    ],
  }),
  component: Home,
});

function Home() {
  const [url, setUrl] = useState("");
  const [authOpen, setAuthOpen] = useState(false);
  const navigate = useNavigate();
  void navigate;

  const onAnalyze = () => {
    if (!url) return;
    setAuthOpen(true);
  };

  return (
    <div className="relative min-h-screen">
      <Background />
      <Navbar onLogin={() => setAuthOpen(true)} />

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-6 pt-16 pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full bg-[color:var(--muted)] px-3 py-1 text-xs font-semibold text-foreground"
            >
              <Sparkles className="h-3 w-3 text-primary" />
              New · AI audits in seconds
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
              className="font-display mt-5 text-5xl font-extrabold leading-[1.02] tracking-tight text-foreground md:text-6xl lg:text-7xl"
            >
              Pin-perfect
              <br />
              <span className="text-primary">website audits.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="mt-5 max-w-lg text-base text-muted-foreground md:text-lg"
            >
              Drop your URL and we'll board up a moodboard of UX, SEO and accessibility wins —
              ready to save, share, and ship.
            </motion.p>

            {/* URL input */}
            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
              className="mt-8 max-w-xl"
            >
              <div className="flex items-center gap-2 rounded-full bg-white p-1.5 pin-shadow ring-1 ring-[color:var(--border)] focus-within:ring-2 focus-within:ring-primary/50">
                <div className="flex items-center pl-4 text-muted-foreground">
                  <Search className="h-4 w-4" />
                </div>
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && onAnalyze()}
                  placeholder="Search any website url..."
                  className="h-11 flex-1 border-0 bg-transparent text-sm shadow-none focus-visible:ring-0"
                />
                <Button
                  onClick={onAnalyze}
                  className="h-11 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground hover:bg-primary/90"
                >
                  Analyze
                </Button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-muted-foreground">Try:</span>
                {["airbnb.com", "stripe.com", "notion.so", "linear.app"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setUrl(`https://${t}`)}
                    className="rounded-full bg-[color:var(--muted)] px-3 py-1 text-xs font-semibold text-foreground transition hover:bg-[color:var(--accent)]"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Pinterest-style masonry collage */}
          <PinCollage />
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeader eyebrow="How it works" title="From URL to insight board" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            { icon: Clipboard, title: "Paste a URL", desc: "Drop any public site — landing, app, blog, or store." },
            { icon: Brain, title: "AI audits the page", desc: "We render, score and review with multi-agent AI." },
            { icon: Wand2, title: "Save your pins", desc: "Pin actionable suggestions to your board and ship." },
          ].map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl bg-white p-6 pin-shadow ring-1 ring-[color:var(--border)] transition hover:-translate-y-1"
            >
              <div className="grid h-11 w-11 place-items-center rounded-full bg-primary/10">
                <s.icon className="h-5 w-5 text-primary" />
              </div>
              <div className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Step {i + 1}</div>
              <h3 className="mt-1 text-xl font-bold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeader eyebrow="Features" title="Everything you need to ship a better site" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Eye, title: "UX Analysis", desc: "Heuristic + visual review of clarity, hierarchy and flow.", tint: "oklch(0.92 0.06 30)" },
            { icon: Globe, title: "SEO Audit", desc: "Meta, schema, performance and content signal scoring.", tint: "oklch(0.92 0.06 240)" },
            { icon: Accessibility, title: "Accessibility", desc: "WCAG 2.2 checks, contrast, ARIA and keyboard paths.", tint: "oklch(0.93 0.07 150)" },
            { icon: Smartphone, title: "Responsive", desc: "Layouts validated across 12 viewports and devices.", tint: "oklch(0.92 0.08 80)" },
            { icon: Wand2, title: "AI Redesign", desc: "Concrete copy, layout and component improvements.", tint: "oklch(0.92 0.07 320)" },
            { icon: Gauge, title: "Site Scoring", desc: "Composite score with category breakdown and trends.", tint: "oklch(0.93 0.05 60)" },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-3xl bg-white p-6 pin-shadow ring-1 ring-[color:var(--border)] transition"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl" style={{ background: f.tint }}>
                <f.icon className="h-5 w-5 text-foreground" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-foreground">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Demo report preview */}
      <section id="demo" className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeader eyebrow="Live preview" title="A peek at your audit board" />
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-12 overflow-hidden rounded-3xl bg-white p-2 pin-shadow ring-1 ring-[color:var(--border)]"
        >
          <div className="rounded-2xl bg-[color:var(--muted)] p-6">
            {/* fake browser */}
            <div className="flex items-center gap-2 border-b border-[color:var(--border)] pb-3">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.7_0.18_27)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.82_0.16_85)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.72_0.18_150)]" />
              </div>
              <div className="ml-3 flex-1 truncate rounded-full bg-white px-3 py-1 text-xs text-muted-foreground ring-1 ring-[color:var(--border)]">https://acme.com</div>
              <div className="text-xs font-semibold text-muted-foreground">Overall <span className="ml-1 text-primary font-bold">84</span></div>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-5">
              <div className="lg:col-span-3">
                <div className="aspect-video w-full overflow-hidden rounded-2xl bg-white ring-1 ring-[color:var(--border)] relative">
                  <div className="absolute inset-0 grid-bg opacity-60" />
                  <div className="absolute inset-6 rounded-xl bg-white p-4 pin-shadow">
                    <div className="h-3 w-24 rounded bg-[color:var(--muted)]" />
                    <div className="mt-2 h-6 w-2/3 rounded bg-[color:var(--accent)]" />
                    <div className="mt-2 h-3 w-1/2 rounded bg-[color:var(--muted)]" />
                    <div className="mt-6 grid grid-cols-3 gap-3">
                      <div className="h-16 rounded-md bg-[color:var(--muted)]" />
                      <div className="h-16 rounded-md bg-[color:var(--muted)]" />
                      <div className="h-16 rounded-md bg-[color:var(--muted)]" />
                    </div>
                  </div>
                  <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-primary/30 to-transparent animate-scan" />
                </div>

                <div className="mt-6 rounded-2xl bg-white p-4 ring-1 ring-[color:var(--border)]">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-bold text-foreground">7-day score trend</div>
                    <BarChart3 className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="mt-2 h-32">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={mockTrend}>
                        <XAxis dataKey="name" tick={{ fill: "oklch(0.45 0.015 340)", fontSize: 11 }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ background: "white", border: "1px solid oklch(0.18 0.015 340 / 0.1)", borderRadius: 12, color: "oklch(0.18 0.015 340)" }} />
                        <Line type="monotone" dataKey="score" stroke="oklch(0.58 0.23 27)" strokeWidth={2.5} dot={false} />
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
                <div key={s.title} className="rounded-2xl bg-white p-4 ring-1 ring-[color:var(--border)]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-bold text-foreground"><Wand2 className="h-4 w-4 text-primary" /> {s.title}</div>
                    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">{s.impact}</span>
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
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2rem] bg-primary p-12 text-center text-primary-foreground"
        >
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -left-20 -bottom-20 h-80 w-80 rounded-full bg-black/10 blur-3xl" />
          <ShieldCheck className="mx-auto h-8 w-8" />
          <h2 className="font-display mx-auto mt-4 max-w-2xl text-4xl font-extrabold tracking-tight md:text-5xl">
            Start your free audit board today
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/90">
            No credit card. Your first report lands in under 60 seconds.
          </p>
          <Button
            size="lg"
            onClick={() => setAuthOpen(true)}
            className="mt-8 h-12 rounded-full bg-white px-7 text-sm font-bold text-primary hover:bg-white/90"
          >
            Analyze my website <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-primary-foreground/90">
            <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> Free forever plan</span>
            <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> No setup</span>
            <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> Cancel anytime</span>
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
      <div className="inline-flex items-center gap-2 rounded-full bg-[color:var(--muted)] px-3 py-1 text-xs font-semibold text-foreground">
        <Sparkles className="h-3 w-3 text-primary" /> {eyebrow}
      </div>
      <h2 className="font-display mt-4 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">{title}</h2>
    </div>
  );
}

type Pin = {
  h: number; // height in px-ish (we'll use aspect via min-h)
  tint: string;
  title: string;
  score?: number;
  badge?: string;
  icon?: React.ComponentType<{ className?: string }>;
  body?: string;
};

function PinCollage() {
  const col1: Pin[] = [
    { h: 180, tint: "oklch(0.93 0.07 30)", title: "UX score", score: 82, icon: Eye },
    { h: 240, tint: "oklch(0.94 0.05 80)", title: "Hero contrast", badge: "High impact", body: "Bump subtext to 4.5:1 for AA.", icon: Wand2 },
    { h: 160, tint: "oklch(0.93 0.06 240)", title: "SEO", score: 71, icon: Globe },
  ];
  const col2: Pin[] = [
    { h: 220, tint: "oklch(0.94 0.06 320)", title: "Suggested redesign", badge: "AI", body: "Tighten nav, lift CTA, lighten hero crop.", icon: Sparkles },
    { h: 170, tint: "oklch(0.93 0.07 150)", title: "Accessibility", score: 76, icon: Accessibility },
    { h: 200, tint: "oklch(0.94 0.06 60)", title: "Performance", score: 88, icon: Zap },
  ];

  return (
    <div className="relative">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-4 pt-8">
          {col1.map((p, i) => <PinCard key={i} pin={p} delay={i * 0.08} />)}
        </div>
        <div className="flex flex-col gap-4">
          {col2.map((p, i) => <PinCard key={i} pin={p} delay={0.1 + i * 0.08} />)}
        </div>
      </div>
      <div className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-primary/5 blur-3xl" />
    </div>
  );
}

function PinCard({ pin, delay }: { pin: Pin; delay: number }) {
  const Icon = pin.icon ?? Sparkles;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-2xl bg-white pin-shadow ring-1 ring-[color:var(--border)]"
      style={{ minHeight: pin.h }}
    >
      <div className="h-2/3 w-full" style={{ background: pin.tint, minHeight: pin.h * 0.55 }}>
        <div className="flex h-full items-center justify-center p-4">
          <div className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/70 backdrop-blur">
              <Icon className="h-5 w-5 text-foreground" />
            </div>
            {pin.score !== undefined && (
              <span className="font-display text-4xl font-extrabold text-foreground">{pin.score}</span>
            )}
          </div>
        </div>
      </div>
      <div className="p-3">
        <div className="flex items-center justify-between">
          <div className="text-sm font-bold text-foreground">{pin.title}</div>
          {pin.badge && (
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">{pin.badge}</span>
          )}
        </div>
        {pin.body && <p className="mt-1 text-xs text-muted-foreground">{pin.body}</p>}
      </div>

      {/* Hover action bar */}
      <div className="pointer-events-none absolute inset-x-2 top-2 flex items-center justify-between opacity-0 transition group-hover:opacity-100">
        <span className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-[11px] font-bold text-primary-foreground">
          <Bookmark className="h-3 w-3" /> Save
        </span>
        <div className="pointer-events-auto flex gap-1">
          <button className="grid h-7 w-7 place-items-center rounded-full bg-white/95 ring-1 ring-[color:var(--border)]">
            <Heart className="h-3.5 w-3.5 text-foreground" />
          </button>
          <button className="grid h-7 w-7 place-items-center rounded-full bg-white/95 ring-1 ring-[color:var(--border)]">
            <Share2 className="h-3.5 w-3.5 text-foreground" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
