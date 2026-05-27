import React from "react";
import {
  ResponsiveContainer,
  RadialBarChart,
  PolarAngleAxis,
  RadialBar,
  AreaChart,
  Area,
} from "recharts";
import { TrendingUp, Eye, Globe, Accessibility, Zap } from "lucide-react";
import { mockScores, mockTrend } from "@/lib/mock-data";
import { ScoreCard } from "@/components/site/ScoreCard";

export default function CategoryOverview() {
  const overall = Math.round(
    (mockScores.ux + mockScores.seo + mockScores.accessibility + mockScores.performance) / 4,
  );

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-5">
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

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-4">
        <ScoreCard label="UX" score={mockScores.ux} icon={<Eye className="h-4 w-4" />} />
        <ScoreCard label="SEO" score={mockScores.seo} icon={<Globe className="h-4 w-4" />} />
        <ScoreCard
          label="Accessibility"
          score={mockScores.accessibility}
          icon={<Accessibility className="h-4 w-4" />}
        />
        <ScoreCard
          label="Performance"
          score={mockScores.performance}
          icon={<Zap className="h-4 w-4" />}
        />
      </div>
    </div>
  );
}
