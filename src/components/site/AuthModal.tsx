import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Github, Mail, Sparkles } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

export function AuthModal({ open, onOpenChange, redirectUrl }: { open: boolean; onOpenChange: (o: boolean) => void; redirectUrl?: string }) {
  const navigate = useNavigate();
  const proceed = () => {
    onOpenChange(false);
    navigate({ to: "/analyze/loading", search: { url: redirectUrl ?? "" } as never });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-strong sm:max-w-md border-border/60">
        <div className="absolute inset-0 -z-10 rounded-2xl bg-[image:var(--gradient-soft)]" />
        <DialogHeader className="items-center text-center">
          <div className="mb-2 grid h-12 w-12 place-items-center rounded-2xl bg-[image:var(--gradient-primary)] glow">
            <Sparkles className="h-6 w-6 text-primary-foreground" />
          </div>
          <DialogTitle className="font-display text-2xl">Welcome to <span className="gradient-text">AI Reviewer</span></DialogTitle>
          <DialogDescription>Sign in to start your free AI website audit.</DialogDescription>
        </DialogHeader>

        <div className="mt-2 space-y-3">
          <Button variant="outline" className="w-full justify-center gap-2 bg-white/5" onClick={proceed}>
            <GoogleIcon /> Continue with Google
          </Button>
          <Button variant="outline" className="w-full justify-center gap-2 bg-white/5" onClick={proceed}>
            <Github className="h-4 w-4" /> Continue with GitHub
          </Button>
          <div className="relative my-2 text-center text-xs text-muted-foreground">
            <span className="relative z-10 bg-transparent px-3">or</span>
            <div className="absolute left-0 top-1/2 h-px w-full bg-border" />
          </div>
          <div className="space-y-2">
            <Input type="email" placeholder="you@example.com" className="bg-white/5" />
            <Button className="w-full bg-[image:var(--gradient-primary)] text-primary-foreground hover:opacity-90 glow" onClick={proceed}>
              <Mail className="mr-2 h-4 w-4" /> Continue with Email
            </Button>
          </div>
          <p className="pt-2 text-center text-xs text-muted-foreground">
            By continuing, you agree to our Terms and Privacy Policy.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.4 29.3 35.5 24 35.5 17.6 35.5 12.5 30.4 12.5 24S17.6 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.9 6.5 29.2 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5 43.5 34.8 43.5 24c0-1.2-.1-2.4-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 16 19 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.9 6.5 29.2 4.5 24 4.5c-7.5 0-13.9 4.2-17.7 10.2z"/>
      <path fill="#4CAF50" d="M24 43.5c5.1 0 9.7-1.9 13.2-5.1l-6.1-5.2c-2 1.5-4.5 2.3-7.1 2.3-5.3 0-9.7-3.1-11.3-7.5l-6.5 5C9.9 39.2 16.4 43.5 24 43.5z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4-4.1 5.2l6.1 5.2C40.9 35.4 43.5 30.1 43.5 24c0-1.2-.1-2.4 .1-3.5z"/>
    </svg>
  );
}
