import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";

export function ScoreCard({
  label,
  score,
  icon,
}: {
  label: string;
  score: number;
  icon?: React.ReactNode;
}) {
  const tint =
    score >= 85
      ? "oklch(0.93 0.07 150)"
      : score >= 70
        ? "oklch(0.93 0.07 60)"
        : "oklch(0.93 0.08 30)";
  const accent =
    score >= 85
      ? "oklch(0.55 0.16 150)"
      : score >= 70
        ? "oklch(0.55 0.16 60)"
        : "oklch(0.58 0.23 27)";
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -3 }}
      className="relative overflow-hidden rounded-2xl bg-white p-5 pin-shadow ring-1 ring-[color:var(--border)]"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <span className="grid h-7 w-7 place-items-center rounded-lg" style={{ background: tint }}>
            {icon}
          </span>
          <span>{label}</span>
        </div>
        <span className="font-display text-3xl font-extrabold" style={{ color: accent }}>
          {score}
        </span>
      </div>
      <Progress value={score} className="mt-3 h-1.5" />
    </motion.div>
  );
}
