import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/site/AuthProvider";
import { Settings } from "lucide-react";
import { motion } from "framer-motion";

export function Navbar({ onLogin }: { onLogin?: () => void }) {
  const auth = useAuth();
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-40 w-full bg-[color:var(--background)]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground font-bold">
            L
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-foreground">
            Lumina<span className="text-primary">AI</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {[
            { label: "Explore", href: "/#features" },
            { label: "Demo", href: "/report/demo" },
            { label: "Pricing", href: "/#pricing" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-[color:var(--muted)]"
            >
              {l.label}
            </a>
          ))}
          <motion.button
            type="button"
            onClick={() => {
              if (auth.isAuthenticated) {
                navigate({ to: "/settings" });
              } else {
                auth.showAuthModal({ redirect: "/settings" });
              }
            }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-full px-3 py-2 text-sm font-semibold text-foreground transition hover:bg-[color:var(--muted)] flex items-center gap-2"
          >
            <Settings className="h-4 w-4 text-muted-foreground" />
            Settings
          </motion.button>

          <button
            type="button"
            onClick={() => {
              if (auth.isAuthenticated) {
                navigate({ to: "/dashboard" });
              } else {
                auth.showAuthModal({ redirect: "/dashboard" });
              }
            }}
            className="rounded-full px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-[color:var(--muted)]"
          >
            Dashboard
          </button>
        </nav>
        <div className="flex items-center gap-2">
          {auth.isAuthenticated ? (
            <>
              <Button
                size="sm"
                onClick={async () => await auth.logout()}
                className="rounded-full bg-primary px-4 font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Logout
              </Button>
            </>
          ) : (
            <>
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
            </>
          )}
        </div>
      </div>
    </header>
  );
}
