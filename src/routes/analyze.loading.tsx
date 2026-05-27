import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Camera, Search, Brain, Wand2, Check, Loader2, AlertTriangle } from "lucide-react";
import { Background } from "@/components/site/Background";
import { fetchJson } from "@/lib/api-client";

export const Route = createFileRoute("/analyze/loading")({
  validateSearch: (s: Record<string, unknown>) => ({ url: (s.url as string) ?? "" }),
  component: LoadingPage,
});

const steps = [
  { icon: Camera, label: "Capturing Screenshots" },
  { icon: Search, label: "Running Lighthouse audit" },
  { icon: Brain, label: "Generating AI review" },
  { icon: Wand2, label: "Finalizing report" },
];

function LoadingPage() {
  const navigate = useNavigate();
  const { url } = Route.useSearch();
  const [active, setActive] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const currentStep = useMemo(
    () => steps[Math.min(active, steps.length - 1)]?.label ?? "Starting analysis",
    [active],
  );

  useEffect(() => {
    if (!url) {
      navigate({ to: "/" });
      return;
    }

    let isMounted = true;
    let pollInterval: ReturnType<typeof setInterval> | undefined;

    const startAnalysis = async () => {
      try {
        const payload = await fetchJson<{ reportId: string }>("/api/analyze", {
          method: "POST",
          body: JSON.stringify({ url }),
        });

        setActive(1);
        pollInterval = setInterval(async () => {
          try {
            const statusPayload = await fetchJson<{ status: string; overall_score: number | null }>(
              `/api/reports/${payload.reportId}/status`,
            );
            if (statusPayload.status === "completed") {
              clearInterval(pollInterval);
              if (!isMounted) return;
              navigate({ to: "/report/$id", params: { id: payload.reportId } });
              return;
            }
            if (statusPayload.status === "failed") {
              throw new Error("Report processing failed. Please try again later.");
            }
            setActive((current) => Math.min(current + 1, steps.length - 1));
          } catch (innerError) {
            if (!isMounted) return;
            setError(innerError instanceof Error ? innerError.message : String(innerError));
            clearInterval(pollInterval);
          }
        }, 2500);
      } catch (failure) {
        if (!isMounted) return;
        setError(failure instanceof Error ? failure.message : String(failure));
      }
    };

    void startAnalysis();
    return () => {
      isMounted = false;
      if (pollInterval) clearInterval(pollInterval);
    };
  }, [navigate, url]);

  if (error) {
    return (
      <div className="relative grid min-h-screen place-items-center px-6">
        <Background />
        <div className="w-full max-w-xl rounded-3xl bg-white p-8 text-center shadow-lg ring-1 ring-border">
          <AlertTriangle className="mx-auto h-12 w-12 text-rose-500" />
          <h1 className="mt-4 text-2xl font-semibold text-foreground">
            Unable to complete analysis
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">{error}</p>
          <button
            onClick={() => navigate({ to: "/" })}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Back to home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative grid min-h-screen place-items-center px-6">
      <Background />
      <div className="w-full max-w-xl text-center">
        <div className="relative mx-auto h-32 w-32">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, transparent, oklch(0.72 0.22 295), oklch(0.72 0.20 240), transparent)",
            }}
          />
          <div className="absolute inset-2 rounded-full bg-background grid place-items-center glass-strong">
            <div className="relative h-16 w-16 overflow-hidden rounded-xl border border-border">
              <div className="absolute inset-0 grid-bg opacity-50" />
              <div className="absolute inset-x-0 h-8 bg-gradient-to-b from-[color:var(--neon)]/60 to-transparent animate-scan" />
            </div>
          </div>
        </div>

        <h1 className="font-display mt-8 text-3xl font-semibold tracking-tight">
          Analyzing <span className="gradient-text">{url}</span>
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">{currentStep}</p>

        <div className="glass-strong mt-8 rounded-2xl p-4">
          <ul className="space-y-2">
            {steps.map((s, i) => {
              const done = i < active;
              const current = i === active;
              return (
                <li
                  key={s.label}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition"
                  style={{ background: current ? "oklch(1 0 0 / 0.04)" : "transparent" }}
                >
                  <div className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-[image:var(--gradient-soft)]">
                    {done ? (
                      <Check className="h-4 w-4 text-[color:var(--neon)]" />
                    ) : current ? (
                      <Loader2 className="h-4 w-4 animate-spin text-[color:var(--neon)]" />
                    ) : (
                      <s.icon className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                  <span className={done || current ? "text-sm" : "text-sm text-muted-foreground"}>
                    {s.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
