import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";

export function ScoreCard({ label, score, icon }: { label: string; score: number; icon?: React.ReactNode }) {
  const color = score >= 85 ? "var(--neon)" : score >= 70 ? "var(--neon-2)" : "oklch(0.75 0.18 35)";
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="glass relative overflow-hidden rounded-2xl p-5"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          {icon}<span>{label}</span>
        </div>
        <span className="font-display text-2xl font-semibold" style={{ color }}>{score}</span>
      </div>
      <Progress value={score} className="mt-3 h-1.5" />
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-30 blur-2xl" style={{ background: color }} />
    </motion.div>
  );
}
