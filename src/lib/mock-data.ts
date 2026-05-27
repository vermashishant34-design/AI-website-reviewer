export const mockScores = {
  ux: 82,
  seo: 71,
  accessibility: 76,
  performance: 88,
};

export const mockTrend = [
  { name: "Mon", score: 62 },
  { name: "Tue", score: 70 },
  { name: "Wed", score: 68 },
  { name: "Thu", score: 75 },
  { name: "Fri", score: 80 },
  { name: "Sat", score: 84 },
  { name: "Sun", score: 88 },
];

export const mockSuggestions = [
  {
    title: "Increase hero contrast",
    impact: "High",
    desc: "Hero subtext is 3.8:1 — bump to ≥ 4.5:1 for WCAG AA.",
  },
  {
    title: "Compress hero image",
    impact: "Medium",
    desc: "Hero is 1.8MB. Use AVIF at ~220KB to cut LCP by ~1.2s.",
  },
  {
    title: "Add meta description",
    impact: "High",
    desc: "Missing meta description hurts CTR. Add 140–160 chars.",
  },
  {
    title: "Improve mobile tap targets",
    impact: "Medium",
    desc: "Footer links are 28px tall — increase to 44px min.",
  },
  {
    title: "Reduce CLS on load",
    impact: "Low",
    desc: "Reserve space for above-the-fold media to stop layout shift.",
  },
];

export const mockReports = [
  {
    id: "rep_01",
    name: "acme.com",
    url: "https://acme.com",
    score: 86,
    date: "2 hours ago",
    trend: "up",
  },
  {
    id: "rep_02",
    name: "lineargo.io",
    url: "https://lineargo.io",
    score: 74,
    date: "Yesterday",
    trend: "up",
  },
  {
    id: "rep_03",
    name: "northwind.dev",
    url: "https://northwind.dev",
    score: 62,
    date: "3 days ago",
    trend: "down",
  },
  {
    id: "rep_04",
    name: "pixelpress.studio",
    url: "https://pixelpress.studio",
    score: 91,
    date: "1 week ago",
    trend: "up",
  },
  {
    id: "rep_05",
    name: "vault.ai",
    url: "https://vault.ai",
    score: 68,
    date: "2 weeks ago",
    trend: "down",
  },
  {
    id: "rep_06",
    name: "atlas-cloud.com",
    url: "https://atlas-cloud.com",
    score: 79,
    date: "3 weeks ago",
    trend: "up",
  },
];
