import React from "react";
import { motion } from "framer-motion";
import { Eye, Globe, Accessibility, Zap, Wand2 } from "lucide-react";
import { mockScores } from "@/lib/mock-data";

const categories = [
  {
    key: "ux",
    label: "UX",
    score: mockScores.ux,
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
    score: mockScores.seo,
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
    score: mockScores.accessibility,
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
    score: mockScores.performance,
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

function VerticalBar({ cat, delay }: { cat: (typeof categories)[number]; delay: number }) {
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

      <div className="mt-4 flex items-end gap-3">
        <div className="relative h-44 w-8 overflow-hidden rounded-full bg-white ring-1 ring-[color:var(--border)]">
          <div
            className="absolute inset-x-0 bottom-0 rounded-full"
            style={{
              background: `linear-gradient(180deg, ${cat.color}, color-mix(in oklab, ${cat.color} 60%, white))`,
              height: `${cat.score}%`,
            }}
          />
          {[25, 50, 75].map((t) => (
            <div
              key={t}
              className="absolute inset-x-0 border-t border-dashed border-black/5"
              style={{ bottom: `${t}%` }}
            />
          ))}
        </div>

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

export default function CategoryBreakdown() {
  return (
    <section className="mt-10 rounded-2xl bg-white p-6 pin-shadow ring-1 ring-[color:var(--border)] sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">Category breakdown</h2>
          <p className="text-sm text-muted-foreground">
            Compare UX, SEO, Accessibility and Mobile side by side.
          </p>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />≥ 85
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            70–84
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-rose-500" />
            &lt; 70
          </span>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {categories.map((cat, i) => (
          <VerticalBar key={cat.key} cat={cat} delay={i * 0.1} />
        ))}
      </div>
      {/* Overview (overall + small score cards) will be shown on landing page below this */}
    </section>
  );
}
