import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  User,
  Palette,
  Bell,
  Shield,
  CreditCard,
  Zap,
  Copy,
  Clock,
  Users,
  LogOut,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Background } from "@/components/site/Background";
import { Navbar } from "@/components/site/Navbar";
import { useAuth } from "@/components/site/AuthProvider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { fetchJson } from "@/lib/api-client";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

const SIDEBAR = [
  { id: "profile", label: "Profile", icon: User },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "api", label: "API Usage", icon: Zap },
];

type ProfileData = {
  id: string;
  full_name: string | null;
  username: string | null;
  avatar_url: string | null;
  email: string;
  created_at: string;
};

type SubscriptionData = {
  id: string;
  plan: string;
  usage_count: number;
  renewal_date: string;
  created_at: string;
};

function SettingsPage() {
  const auth = useAuth();
  const [active, setActive] = useState<string>("profile");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      return fetchJson<{ profile: ProfileData; subscription: SubscriptionData | null }>(
        "/api/profile",
      );
    },
    enabled: auth.isAuthenticated,
  });

  const profile = data?.profile;
  const subscription = data?.subscription;
  const displayName = name || profile?.full_name || profile?.email.split("@")[0] || "User";
  const displayAvatar = avatar || profile?.avatar_url || displayName.slice(0, 2).toUpperCase();
  const displayEmail = email || profile?.email || "user@example.com";
  const createdAt = profile ? new Date(profile.created_at).toLocaleDateString() : "";

  useEffect(() => {
    if (!auth.isAuthenticated) {
      auth.showAuthModal({ redirect: "/settings" });
    }
  }, [auth.isAuthenticated, auth]);

  useEffect(() => {
    if (profile) {
      setName(profile.full_name ?? profile.email.split("@")[0]);
      setUsername(profile.username ?? profile.email.split("@")[0]);
      setAvatar(profile.avatar_url ?? profile.full_name?.slice(0, 2) ?? profile.email.slice(0, 2));
      setEmail(profile.email);
    }
  }, [profile]);

  async function handleSave() {
    setSaving(true);
    try {
      const updated = await fetchJson<{ profile: ProfileData }>("/api/profile", {
        method: "PATCH",
        body: JSON.stringify({ full_name: name, username, avatar_url: avatar, email }),
      });
      setName(updated.profile.full_name ?? updated.profile.email.split("@")[0]);
      setUsername(updated.profile.username ?? updated.profile.email.split("@")[0]);
      setToast("Profile updated successfully");
    } catch (error) {
      setToast(error instanceof Error ? error.message : "Unable to save profile.");
    } finally {
      setSaving(false);
      window.setTimeout(() => setToast(null), 2800);
    }
  }

  return (
    <div className="relative min-h-screen">
      <Background />
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Settings
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage your account, subscription and API access.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <motion.button
              onClick={() => setActive("billing")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-full px-4 py-2 bg-[image:var(--gradient-primary)] text-primary-foreground shadow-md"
            >
              Upgrade to Pro
            </motion.button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-[240px_1fr]">
          {/* Sidebar */}
          <aside className="order-2 md:order-1">
            <div className="sticky top-24 rounded-2xl bg-transparent">
              {/* Mobile selector */}
              <div className="md:hidden">
                <Select onValueChange={(v) => setActive(v)} defaultValue={active}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Section" />
                  </SelectTrigger>
                  <SelectContent>
                    {SIDEBAR.map((s) => (
                      <SelectItem key={s.id} value={s.id}>
                        {s.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <nav className="hidden md:block">
                <div className="rounded-2xl bg-white/3 p-3">
                  {SIDEBAR.map((s) => (
                    <SidebarItem
                      key={s.id}
                      item={s}
                      active={active === s.id}
                      onClick={() => setActive(s.id)}
                    />
                  ))}
                </div>

                <div className="mt-4 rounded-2xl bg-white/3 p-4 border border-border/30">
                  <div className="text-xs text-muted-foreground">Account</div>
                  <div className="mt-3 flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-[image:var(--gradient-primary)] text-primary-foreground">
                        {displayAvatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-medium">{displayName}</div>
                      <div className="text-xs text-muted-foreground">{displayEmail}</div>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Button
                      onClick={() => setActive("billing")}
                      className="w-full rounded-lg bg-[image:var(--gradient-primary)] text-primary-foreground"
                    >
                      Upgrade
                    </Button>
                  </div>
                </div>
              </nav>
            </div>
          </aside>

          {/* Content */}
          <section className="order-1 md:order-2">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28 }}
              >
                <div className="glass-strong rounded-2xl p-6">
                  {active === "profile" && (
                    <ProfilePanel
                      user={{
                        avatar: displayAvatar,
                        name: displayName,
                        email: displayEmail,
                        username,
                        createdAt,
                      }}
                      fullName={name}
                      usernameValue={username}
                      avatar={avatar}
                      email={email}
                      onFullNameChange={setName}
                      onUsernameChange={setUsername}
                      onAvatarChange={setAvatar}
                      onEmailChange={setEmail}
                      onSave={handleSave}
                      saving={saving}
                    />
                  )}

                  {active === "appearance" && <AppearancePanel onSave={() => handleSave()} />}

                  {active === "notifications" && <NotificationsPanel onSave={() => handleSave()} />}

                  {active === "security" && <SecurityPanel onSave={() => handleSave()} />}

                  {active === "billing" && (
                    <BillingPanel onSave={() => handleSave()} subscription={subscription} />
                  )}

                  {active === "api" && (
                    <ApiUsagePanel onSave={() => handleSave()} subscription={subscription} />
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </section>
        </div>
      </main>

      {/* subtle toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="fixed right-6 bottom-6 z-50"
          >
            <div className="rounded-xl bg-white/6 py-2 px-4 text-sm backdrop-blur-md border border-border/40">
              {toast}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SidebarItem({
  item,
  active,
  onClick,
}: {
  item: (typeof SIDEBAR)[0];
  active: boolean;
  onClick: () => void;
}) {
  const Icon = item.icon;
  return (
    <button
      onClick={onClick}
      className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${active ? "bg-white/6 ring-1 ring-white/10" : "hover:bg-white/2"}`}
    >
      <Icon className={`h-4 w-4 ${active ? "text-primary-foreground" : "text-muted-foreground"}`} />
      <div className={`flex-1 text-left ${active ? "font-medium" : ""}`}>{item.label}</div>
      <div
        className={`h-2 w-2 rounded-full ${active ? "bg-[image:var(--gradient-primary)]" : "bg-transparent"} transition`}
      />
    </button>
  );
}

function ProfilePanel({
  user,
  fullName,
  usernameValue,
  avatar,
  email,
  onFullNameChange,
  onUsernameChange,
  onAvatarChange,
  onEmailChange,
  onSave,
  saving,
}: {
  user: { avatar: string; name: string; email: string; username: string; createdAt: string };
  fullName: string;
  usernameValue: string;
  avatar: string;
  email: string;
  onFullNameChange: (value: string) => void;
  onUsernameChange: (value: string) => void;
  onAvatarChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onSave: () => void;
  saving?: boolean;
}) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <Avatar className="h-20 w-20">
          <AvatarFallback className="bg-[image:var(--gradient-primary)] text-primary-foreground">
            {user.avatar}
          </AvatarFallback>
        </Avatar>
        <div>
          <div className="text-lg font-medium">{user.name}</div>
          <div className="text-sm text-muted-foreground">{user.email}</div>
          <div className="mt-2 text-xs text-muted-foreground">Member since {user.createdAt}</div>
        </div>
        <div className="ml-auto flex gap-2">
          <Button variant="outline">Change photo</Button>
          <Button
            onClick={onSave}
            className="bg-[image:var(--gradient-primary)] text-primary-foreground"
          >
            {saving ? "Saving..." : "Save changes"}
          </Button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <Label>Display name</Label>
          <Input
            className="mt-1.5 bg-white/5"
            value={fullName}
            onChange={(e) => onFullNameChange(e.target.value)}
          />
        </div>
        <div>
          <Label>Username</Label>
          <Input
            className="mt-1.5 bg-white/5 font-mono"
            value={usernameValue}
            onChange={(e) => onUsernameChange(e.target.value)}
          />
        </div>
        <div>
          <Label>Email</Label>
          <Input
            className="mt-1.5 bg-white/5"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
          />
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-2">
        <Button variant="ghost">Cancel</Button>
        <Button
          onClick={onSave}
          className="bg-[image:var(--gradient-primary)] text-primary-foreground"
        >
          {saving ? "Saving..." : "Save changes"}
        </Button>
      </div>
    </div>
  );
}

function AppearancePanel({ onSave }: { onSave: () => void }) {
  const [theme, setTheme] = useState("system");
  const [density, setDensity] = useState("comfortable");

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label>Theme</Label>
          <div className="mt-2 flex gap-2">
            <button
              onClick={() => setTheme("dark")}
              className={`rounded-lg px-3 py-2 ${theme === "dark" ? "bg-white/6" : "bg-white/3"}`}
            >
              Dark
            </button>
            <button
              onClick={() => setTheme("light")}
              className={`rounded-lg px-3 py-2 ${theme === "light" ? "bg-white/6" : "bg-white/3"}`}
            >
              Light
            </button>
            <button
              onClick={() => setTheme("system")}
              className={`rounded-lg px-3 py-2 ${theme === "system" ? "bg-white/6" : "bg-white/3"}`}
            >
              System
            </button>
          </div>
        </div>

        <div>
          <Label>Interface density</Label>
          <div className="mt-2 flex gap-2">
            <button
              onClick={() => setDensity("comfortable")}
              className={`rounded-lg px-3 py-2 ${density === "comfortable" ? "bg-white/6" : "bg-white/3"}`}
            >
              Comfortable
            </button>
            <button
              onClick={() => setDensity("compact")}
              className={`rounded-lg px-3 py-2 ${density === "compact" ? "bg-white/6" : "bg-white/3"}`}
            >
              Compact
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="text-sm font-medium">Accent color</div>
        <div className="mt-3 flex gap-3">
          {["#7c3aed", "#06b6d4", "#ef4444", "#f59e0b"].map((c) => (
            <button
              key={c}
              style={{ background: c }}
              className="h-10 w-10 rounded-xl border-2 border-border transition hover:scale-105"
            />
          ))}
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <Button
          onClick={onSave}
          className="bg-[image:var(--gradient-primary)] text-primary-foreground"
        >
          Save appearance
        </Button>
      </div>
    </div>
  );
}

function NotificationsPanel({ onSave }: { onSave: () => void }) {
  const [email, setEmail] = useState(true);
  const [product, setProduct] = useState(true);
  const [reports, setReports] = useState(true);
  const [weekly, setWeekly] = useState(false);

  return (
    <div>
      <div className="divide-y divide-border/30">
        <div className="py-4 flex items-center justify-between">
          <div>
            <div className="text-sm font-medium">Email notifications</div>
            <div className="text-xs text-muted-foreground">
              Receive account related messages by email.
            </div>
          </div>
          <Switch defaultChecked={email} onCheckedChange={(v: any) => setEmail(!!v)} />
        </div>

        <div className="py-4 flex items-center justify-between">
          <div>
            <div className="text-sm font-medium">Product updates</div>
            <div className="text-xs text-muted-foreground">Announcements and new features.</div>
          </div>
          <Switch defaultChecked={product} onCheckedChange={(v: any) => setProduct(!!v)} />
        </div>

        <div className="py-4 flex items-center justify-between">
          <div>
            <div className="text-sm font-medium">AI report completion</div>
            <div className="text-xs text-muted-foreground">
              Get notified when long reports finish.
            </div>
          </div>
          <Switch defaultChecked={reports} onCheckedChange={(v: any) => setReports(!!v)} />
        </div>

        <div className="py-4 flex items-center justify-between">
          <div>
            <div className="text-sm font-medium">Weekly insights</div>
            <div className="text-xs text-muted-foreground">A weekly summary of your sites.</div>
          </div>
          <Switch defaultChecked={weekly} onCheckedChange={(v: any) => setWeekly(!!v)} />
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <Button
          onClick={onSave}
          className="bg-[image:var(--gradient-primary)] text-primary-foreground"
        >
          Save preferences
        </Button>
      </div>
    </div>
  );
}

function SecurityPanel({ onSave }: { onSave: () => void }) {
  const sessions = [
    { id: 1, device: "MacBook Pro • Safari", when: "2 hours ago", ip: "192.168.1.12" },
    { id: 2, device: "iPhone 14 • Safari", when: "3 days ago", ip: "73.45.12.9" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-medium">Connected provider</div>
          <div className="text-xs text-muted-foreground mt-1 flex items-center gap-2">
            Google • ava@acme.com
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Disconnect</Button>
        </div>
      </div>

      <div className="mt-6">
        <div className="text-sm font-medium">Recent activity</div>
        <div className="mt-3 space-y-3">
          {sessions.map((s) => (
            <div key={s.id} className="flex items-center justify-between rounded-md bg-white/3 p-3">
              <div>
                <div className="font-medium">{s.device}</div>
                <div className="text-xs text-muted-foreground">
                  {s.when} • {s.ip}
                </div>
              </div>
              <div className="text-xs text-muted-foreground">Active</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex gap-2 justify-end">
        <Button variant="outline">Change password</Button>
        <Button
          onClick={onSave}
          className="bg-[image:var(--gradient-primary)] text-primary-foreground"
        >
          Logout all sessions
        </Button>
      </div>
    </div>
  );
}

function BillingPanel({
  onSave,
  subscription,
}: {
  onSave: () => void;
  subscription: SubscriptionData | null | undefined;
}) {
  const plans = [
    { id: "free", name: "Free", price: "$0", desc: "5 reports / mo" },
    { id: "pro", name: "Pro", price: "$29", desc: "100 reports / mo", current: true },
    { id: "team", name: "Team", price: "$99", desc: "Unlimited reports / mo" },
  ];

  return (
    <div>
      <div className="mb-6 rounded-2xl border border-border/30 bg-white/5 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm text-muted-foreground">Current plan</div>
            <div className="mt-1 text-xl font-semibold">{subscription?.plan ?? "Free"}</div>
          </div>
          <div className="text-right text-sm text-muted-foreground">
            <div>
              {subscription ? `${subscription.usage_count} reports used` : "No usage data yet"}
            </div>
            <div>
              {subscription
                ? `Renewal ${new Date(subscription.renewal_date).toLocaleDateString()}`
                : "No renewal date"}
            </div>
          </div>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.id}
            className={`rounded-lg border border-border/30 p-4 ${p.current ? "bg-white/4" : ""}`}
          >
            <div className="text-sm text-muted-foreground">{p.name}</div>
            <div className="font-display mt-1 text-2xl font-semibold">
              {p.price}
              <span className="text-sm text-muted-foreground">/mo</span>
            </div>
            <div className="mt-3 text-sm">{p.desc}</div>
            <div className="mt-4">
              <Button
                className={`${p.current ? "bg-white/10" : "bg-[image:var(--gradient-primary)] text-primary-foreground"}`}
              >
                {p.current ? "Manage" : "Upgrade"}
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium">Usage this period</div>
            <div className="text-xs text-muted-foreground">54 of 100 reports used</div>
          </div>
          <div className="font-display text-2xl font-semibold">54%</div>
        </div>
        <Progress value={54} className="mt-3 h-2" />
      </div>

      <div className="mt-6">
        <div className="text-sm font-medium">Invoices</div>
        <div className="mt-3 overflow-auto">
          <table className="w-full text-sm">
            <thead className="text-xs text-muted-foreground">
              <tr>
                <th className="text-left py-2">Date</th>
                <th className="text-left py-2">Amount</th>
                <th className="text-left py-2">Status</th>
                <th className="text-right py-2" />
              </tr>
            </thead>
            <tbody>
              {[
                { d: "2024-04-01", a: "$29", s: "Paid" },
                { d: "2024-03-01", a: "$29", s: "Paid" },
              ].map((inv, i) => (
                <tr key={i} className="border-t border-border/20">
                  <td className="py-3">{inv.d}</td>
                  <td className="py-3">{inv.a}</td>
                  <td className="py-3">{inv.s}</td>
                  <td className="py-3 text-right">
                    <Button variant="outline">Download</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ApiUsagePanel({
  onSave,
  subscription,
}: {
  onSave: () => void;
  subscription: SubscriptionData | null | undefined;
}) {
  const usage = subscription?.usage_count ?? 0;
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="p-4 rounded-md bg-white/3">
          <div className="text-sm font-medium">Monthly analyses</div>
          <div className="mt-2 text-2xl font-display">{usage} / 100</div>
          <Progress value={Math.min(usage, 100)} className="mt-3 h-2" />
        </div>

        <div className="p-4 rounded-md bg-white/3">
          <div className="text-sm font-medium">API requests</div>
          <div className="mt-2 text-2xl font-display">12.3k</div>
          <div className="mt-3 text-xs text-muted-foreground">Last 30 days</div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="p-4 rounded-md bg-white/3">
          <div className="text-xs text-muted-foreground">Storage</div>
          <div className="text-lg font-medium mt-1">12GB / 50GB</div>
        </div>
        <div className="p-4 rounded-md bg-white/3">
          <div className="text-xs text-muted-foreground">Remaining quota</div>
          <div className="text-lg font-medium mt-1">32</div>
        </div>
        <div className="p-4 rounded-md bg-white/3">
          <div className="text-xs text-muted-foreground">Estimated cost</div>
          <div className="text-lg font-medium mt-1">$14.20</div>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <Button
          onClick={onSave}
          className="bg-[image:var(--gradient-primary)] text-primary-foreground"
        >
          Rotate API key
        </Button>
      </div>
    </div>
  );
}
