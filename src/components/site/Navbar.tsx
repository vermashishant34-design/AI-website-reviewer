import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function Navbar({ onLogin }: { onLogin?: () => void }) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[color:var(--background)]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground font-bold">
            P
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-foreground">
            Pin<span className="text-primary">Review</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {[
            { label: "Explore", href: "#features" },
            { label: "Demo", href: "#demo" },
            { label: "Pricing", href: "#pricing" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-[color:var(--muted)]"
            >
              {l.label}
            </a>
          ))}
          <Link
            to="/dashboard"
            className="rounded-full px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-[color:var(--muted)]"
          >
            Dashboard
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onLogin}
            className="rounded-full px-4 font-semibold hover:bg-[color:var(--muted)]"
          >
            Log in
          </Button>
          <Button
            size="sm"
            onClick={onLogin}
            className="rounded-full bg-primary px-4 font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Sign up
          </Button>
        </div>
      </div>
    </header>
  );
}
