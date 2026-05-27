import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Search, Filter, Plus, TrendingUp, TrendingDown, ArrowRight, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Background } from "@/components/site/Background";
import { Navbar } from "@/components/site/Navbar";
import { useAuth } from "@/components/site/AuthProvider";
import { fetchJson } from "@/lib/api-client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  const auth = useAuth();
  useEffect(() => {
    if (!auth.isAuthenticated) {
      auth.showAuthModal({ redirect: "/dashboard" });
    }
  }, [auth]);

  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(0);
  const pageSize = 9;

  useEffect(() => {
    setPage(0);
  }, [q, filter]);

  const { data, isLoading, error } = useQuery({
    queryKey: ["dashboardReports", q, filter, page],
    queryFn: async () => {
      const query = new URLSearchParams();
      if (q) query.set("q", q);
      if (filter && filter !== "all")
        query.set("status", filter === "high" ? "completed" : "pending");
      query.set("limit", String(pageSize));
      query.set("offset", String(page * pageSize));
      const body = await fetchJson<{
        reports: {
          id: string;
          website_url: string;
          status: string;
          overall_score: number | null;
          created_at: string;
        }[];
      }>(`/api/reports?${query.toString()}`);
      return body.reports;
    },
    placeholderData: (previousData) => previousData,
  });

  const filtered = useMemo(() => {
    if (isLoading || !data) return [];
    return data.filter((r) => {
      if (q && !r.website_url.toLowerCase().includes(q.toLowerCase())) return false;
      if (filter === "high" && (r.overall_score ?? 0) < 80) return false;
      if (filter === "low" && (r.overall_score ?? 0) >= 80) return false;
      return true;
    });
  }, [data, filter, q, isLoading]);

  return (
    <div className="relative min-h-screen">
      <Background />
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 pt-10 pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Workspace</div>
            <h1 className="font-display mt-1 text-3xl font-semibold tracking-tight md:text-4xl">
              Your Reports
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Track every audit and revisit insights anytime.
            </p>
          </div>
          <Link to="/">
            <Button className="bg-[image:var(--gradient-primary)] text-primary-foreground glow hover:opacity-90">
              <Plus className="mr-2 h-4 w-4" /> New analysis
            </Button>
          </Link>
        </div>

        {/* Stat strip */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { k: "Total reports", v: String(data?.length ?? 0) },
            {
              k: "Avg. score",
              v:
                data && data.length
                  ? String(
                      Math.round(
                        data.reduce((sum, r) => sum + (r.overall_score ?? 0), 0) / data.length,
                      ),
                    )
                  : "—",
            },
            {
              k: "Pending reports",
              v: String(data?.filter((r) => r.status === "pending").length ?? 0),
            },
          ].map((s) => (
            <div key={s.k} className="glass rounded-2xl p-5">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.k}</div>
              <div className="font-display mt-1 text-3xl font-semibold gradient-text">{s.v}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="glass-strong mt-6 flex flex-wrap items-center gap-3 rounded-2xl p-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by website..."
              className="border-0 bg-white/5 pl-9"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-[160px] bg-white/5">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All scores</SelectItem>
                <SelectItem value="high">High (80+)</SelectItem>
                <SelectItem value="low">Below 80</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="glass animate-pulse rounded-2xl p-5" />
            ))
          ) : filtered.length === 0 ? (
            <div className="glass col-span-full rounded-2xl p-10 text-center text-sm text-muted-foreground">
              No reports found. Run a new audit to start tracking your website performance.
            </div>
          ) : (
            filtered.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ y: -4 }}
                className="glass group relative overflow-hidden rounded-2xl p-5"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-[image:var(--gradient-soft)] border border-border">
                      <Globe className="h-4 w-4 text-[color:var(--neon)]" />
                    </div>
                    <div>
                      <div className="font-medium">
                        {r.website_url.replace(/(^https?:\/\/)|\/$/g, "")}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(r.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-2xl font-semibold gradient-text">
                      {r.overall_score ?? "—"}
                    </div>
                    <div className="mt-0.5 text-[11px] text-muted-foreground">
                      {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                  {["UX", "SEO", "A11Y", "PERF"].map((label) => (
                    <div key={label} className="rounded-lg bg-white/5 p-2">
                      <div className="text-[10px] text-muted-foreground">{label}</div>
                      <div className="text-sm font-semibold">{r.overall_score ?? 0}</div>
                    </div>
                  ))}
                </div>

                <Link
                  to="/report/$id"
                  params={{ id: r.id }}
                  className="mt-5 inline-flex items-center gap-1 text-sm text-[color:var(--neon)] hover:opacity-80"
                >
                  View report <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </motion.div>
            ))
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-muted-foreground">
            Showing {filtered.length} report{filtered.length === 1 ? "" : "s"} on page {page + 1}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 0}
              onClick={() => setPage((current) => Math.max(current - 1, 0))}
            >
              Previous
            </Button>
            <Button
              size="sm"
              disabled={!data || data.length < pageSize}
              onClick={() => setPage((current) => current + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
