import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Camera, Search, Brain, Wand2, Check, Loader2 } from "lucide-react";
import { Background } from "@/components/site/Background";

export const Route = createFileRoute("/analyze/loading")({
  validateSearch: (s: Record<string, unknown>) => ({ url: (s.url as string) ?? "" }),
  component: LoadingPage,
});

const steps = [
  { icon: Camera, label: "Capturing Screenshots" },
  { icon: Search, label: "Running SEO Audit" },
  { icon: Brain, label: "AI Reviewing UX" },
  { icon: Wand2, label: "Generating Suggestions" },
];

function LoadingPage() {
  const navigate = useNavigate();
  const { url } = Route.useSearch();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const i = setInterval(() => {
      setActive((a) => {
        if (a >= steps.length - 1) {
          clearInterval(i);
          setTimeout(() => navigate({ to: "/report/$id", params: { id: "rep_demo" } }), 800);
          return a + 1;
        }
        return a + 1;
      });
    }, 1100);
    return () => clearInterval(i);
  }, [navigate]);

  return (
    <div className="relative grid min-h-screen place-items-center px-6">
      <Background />
      <div className="w-full max-w-xl text-center">
        {/* Rotating gradient loader */}
        <div className="relative mx-auto h-32 w-32">
          <motion.div
            animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full"
            style={{ background: "conic-gradient(from 0deg, transparent, oklch(0.72 0.22 295), oklch(0.72 0.20 240), transparent)" }}
          />
          <div className="absolute inset-2 rounded-full bg-background grid place-items-center glass-strong">
            <div className="relative h-16 w-16 overflow-hidden rounded-xl border border-border">
              <div className="absolute inset-0 grid-bg opacity-50" />
              <div className="absolute inset-x-0 h-8 bg-gradient-to-b from-[color:var(--neon)]/60 to-transparent animate-scan" />
            </div>
          </div>
        </div>

        <h1 className="font-display mt-8 text-3xl font-semibold tracking-tight">
          Analyzing <span className="gradient-text">{url || "your website"}</span>
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">Our agents are reviewing your site. This usually takes 30–60 seconds.</p>

        <div className="glass-strong mt-8 rounded-2xl p-4">
          <ul className="space-y-2">
            {steps.map((s, i) => {
              const done = i < active;
              const current = i === active;
              return (
                <li key={s.label} className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition" style={{ background: current ? "oklch(1 0 0 / 0.04)" : "transparent" }}>
                  <div className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-[image:var(--gradient-soft)]">
                    {done ? <Check className="h-4 w-4 text-[color:var(--neon)]" /> : current ? <Loader2 className="h-4 w-4 animate-spin text-[color:var(--neon)]" /> : <s.icon className="h-4 w-4 text-muted-foreground" />}
                  </div>
                  <span className={done || current ? "text-sm" : "text-sm text-muted-foreground"}>{s.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
