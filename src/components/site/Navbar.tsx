import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar({ onLogin }: { onLogin?: () => void }) {
  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="mx-auto mt-4 max-w-7xl px-4">
        <div className="glass flex items-center justify-between rounded-2xl px-4 py-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-[image:var(--gradient-primary)] glow">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-semibold tracking-tight">
              AI Website <span className="gradient-text">Reviewer</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm text-muted-foreground transition hover:text-foreground">Features</a>
            <a href="#demo" className="text-sm text-muted-foreground transition hover:text-foreground">Demo</a>
            <a href="#pricing" className="text-sm text-muted-foreground transition hover:text-foreground">Pricing</a>
            <Link to="/dashboard" className="text-sm text-muted-foreground transition hover:text-foreground">Dashboard</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="hidden sm:inline-flex" onClick={onLogin}>Login</Button>
            <Button size="sm" className="bg-[image:var(--gradient-primary)] text-primary-foreground hover:opacity-90 glow" onClick={onLogin}>
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
