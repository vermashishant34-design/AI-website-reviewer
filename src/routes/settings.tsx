import { createFileRoute } from "@tanstack/react-router";
import { User, Palette, CreditCard, Activity, Sparkles, Copy } from "lucide-react";
import { Background } from "@/components/site/Background";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <div className="relative min-h-screen">
      <Background />
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 pt-10 pb-20">
        <h1 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage your account, subscription and API access.</p>

        <Tabs defaultValue="profile" className="mt-8">
          <TabsList className="bg-white/5">
            <TabsTrigger value="profile"><User className="mr-2 h-4 w-4" /> Profile</TabsTrigger>
            <TabsTrigger value="theme"><Palette className="mr-2 h-4 w-4" /> Theme</TabsTrigger>
            <TabsTrigger value="plan"><CreditCard className="mr-2 h-4 w-4" /> Plan</TabsTrigger>
            <TabsTrigger value="api"><Activity className="mr-2 h-4 w-4" /> API Usage</TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <div className="glass-strong mt-4 rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="bg-[image:var(--gradient-primary)] text-primary-foreground">AJ</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">Ava Johnson</div>
                  <div className="text-sm text-muted-foreground">ava@acme.com</div>
                </div>
                <Button variant="outline" className="ml-auto bg-white/5">Change photo</Button>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field label="Full name" defaultValue="Ava Johnson" />
                <Field label="Email" type="email" defaultValue="ava@acme.com" />
                <Field label="Company" defaultValue="Acme Inc." />
                <Field label="Role" defaultValue="Product Designer" />
              </div>
              <div className="mt-6 flex justify-end gap-2">
                <Button variant="ghost">Cancel</Button>
                <Button className="bg-[image:var(--gradient-primary)] text-primary-foreground hover:opacity-90">Save changes</Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="theme">
            <div className="glass-strong mt-4 rounded-2xl p-6">
              <Row title="Dark mode" desc="Use a darker palette across the app." defaultOn />
              <Row title="Reduce motion" desc="Minimize animation across interactions." />
              <Row title="Glass effects" desc="Frosted backgrounds and translucent cards." defaultOn />
              <div className="mt-6">
                <div className="text-sm font-medium">Accent palette</div>
                <div className="mt-3 flex gap-3">
                  {["var(--gradient-primary)", "linear-gradient(135deg, oklch(0.7 0.18 200), oklch(0.7 0.2 160))", "linear-gradient(135deg, oklch(0.7 0.22 30), oklch(0.7 0.22 360))"].map((g, i) => (
                    <button key={i} className="h-10 w-10 rounded-xl border-2 border-border transition hover:scale-105" style={{ background: g, borderColor: i === 0 ? "oklch(0.72 0.22 295)" : undefined }} />
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="plan">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { name: "Starter", price: "$0", features: ["5 reports / mo", "Basic insights", "Community support"] },
                { name: "Pro", price: "$29", features: ["100 reports / mo", "AI redesign prompts", "Priority support"], current: true },
                { name: "Team", price: "$99", features: ["Unlimited reports", "Multi‑user workspace", "SSO + API"] },
              ].map((p) => (
                <div key={p.name} className={`glass-strong relative rounded-2xl p-6 ${p.current ? "gradient-border glow" : ""}`}>
                  {p.current && <span className="absolute -top-3 right-4 rounded-full bg-[image:var(--gradient-primary)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-primary-foreground">Current</span>}
                  <div className="text-sm text-muted-foreground">{p.name}</div>
                  <div className="font-display mt-1 text-3xl font-semibold">{p.price}<span className="text-sm text-muted-foreground">/mo</span></div>
                  <ul className="mt-4 space-y-2 text-sm">
                    {p.features.map((f) => (<li key={f} className="flex items-center gap-2"><Sparkles className="h-3.5 w-3.5 text-[color:var(--neon)]" /> {f}</li>))}
                  </ul>
                  <Button className={`mt-5 w-full ${p.current ? "bg-white/10" : "bg-[image:var(--gradient-primary)] text-primary-foreground hover:opacity-90"}`}>{p.current ? "Manage" : "Upgrade"}</Button>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="api">
            <div className="glass-strong mt-4 rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">Monthly usage</div>
                  <div className="text-xs text-muted-foreground">68 / 100 reports used</div>
                </div>
                <div className="font-display text-2xl font-semibold gradient-text">68%</div>
              </div>
              <Progress value={68} className="mt-3 h-2" />
              <div className="mt-6">
                <Label className="text-sm">API key</Label>
                <div className="mt-2 flex gap-2">
                  <Input readOnly value="sk_live_ai_•••••••••••••••• 42af" className="bg-white/5 font-mono" />
                  <Button variant="outline" className="bg-white/5"><Copy className="h-4 w-4" /></Button>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">Keep your API key secret. Rotate it if exposed.</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <Label className="text-sm">{label}</Label>
      <Input className="mt-1.5 bg-white/5" {...props} />
    </div>
  );
}

function Row({ title, desc, defaultOn }: { title: string; desc: string; defaultOn?: boolean }) {
  return (
    <div className="flex items-center justify-between border-b border-border/40 py-4 last:border-0">
      <div>
        <div className="text-sm font-medium">{title}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      <Switch defaultChecked={defaultOn} />
    </div>
  );
}
