import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Github, Mail, Sparkles, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useAuth } from "./AuthProvider";

export function AuthModal({
  open,
  onOpenChange,
  redirectUrl,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  redirectUrl?: string;
}) {
  const auth = useAuth();
  const [tab, setTab] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const loginWithProvider = async (provider: "google" | "github") => {
    onOpenChange(false);
    if (redirectUrl) {
      sessionStorage.setItem("ai_analyze_url", redirectUrl);
    }
    await auth.login({ provider, analyzeUrl: redirectUrl });
  };

  const handleSubmit = async () => {
    if (!email || !password) {
      setStatusMessage("Please enter both email and password.");
      return;
    }
    setIsLoading(true);
    setStatusMessage(null);
    try {
      if (tab === "signin") {
        await auth.login({ email, password, analyzeUrl: redirectUrl });
      } else {
        await auth.signUp({ email, password, analyzeUrl: redirectUrl });
      }
    } catch (error: any) {
      setStatusMessage(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-strong sm:max-w-md border-border/60">
        <div className="absolute inset-0 -z-10 rounded-2xl bg-[image:var(--gradient-soft)]" />
        <DialogHeader className="items-center text-center">
          <div className="mb-2 grid h-12 w-12 place-items-center rounded-2xl bg-[image:var(--gradient-primary)] glow">
            <Sparkles className="h-6 w-6 text-primary-foreground" />
          </div>
          <DialogTitle className="font-display text-2xl">
            Welcome to <span className="gradient-text">Lumina AI</span>
          </DialogTitle>
          <DialogDescription>
            Sign in or sign up to start your free AI website audit.
          </DialogDescription>
        </DialogHeader>

        <Tabs
          defaultValue="signin"
          value={tab}
          onValueChange={(v) => setTab(v as "signin" | "signup")}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="signin">Sign In</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>

          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-center gap-2 bg-white/5"
              onClick={() => loginWithProvider("google")}
            >
              <GoogleIcon /> Continue with Google
            </Button>
            <Button
              variant="outline"
              className="w-full justify-center gap-2 bg-white/5"
              onClick={() => loginWithProvider("github")}
            >
              <Github className="h-4 w-4" /> Continue with GitHub
            </Button>
            <div className="relative my-2 text-center text-xs text-muted-foreground">
              <span className="relative z-10 bg-transparent px-3">or</span>
              <div className="absolute left-0 top-1/2 h-px w-full bg-border" />
            </div>
            <div className="space-y-2">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="bg-white/5"
              />
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="bg-white/5 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <Button
                className="w-full bg-[image:var(--gradient-primary)] text-primary-foreground hover:opacity-90 glow"
                onClick={handleSubmit}
                disabled={isLoading}
              >
                {isLoading ? "Loading..." : tab === "signin" ? "Sign In" : "Sign Up"}
              </Button>
            </div>
            {statusMessage ? (
              <p className="text-center text-xs text-rose-500">{statusMessage}</p>
            ) : null}
            <p className="pt-2 text-center text-xs text-muted-foreground">
              By continuing, you agree to our Terms and Privacy Policy.
            </p>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 48 48" aria-hidden>
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3C33.7 32.4 29.3 35.5 24 35.5 17.6 35.5 12.5 30.4 12.5 24S17.6 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.9 6.5 29.2 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5 43.5 34.8 43.5 24c0-1.2-.1-2.4-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.6 16 19 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.9 6.5 29.2 4.5 24 4.5c-7.5 0-13.9 4.2-17.7 10.2z"
      />
      <path
        fill="#4CAF50"
        d="M24 43.5c5.1 0 9.7-1.9 13.2-5.1l-6.1-5.2c-2 1.5-4.5 2.3-7.1 2.3-5.3 0-9.7-3.1-11.3-7.5l-6.5 5C9.9 39.2 16.4 43.5 24 43.5z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4-4.1 5.2l6.1 5.2C40.9 35.4 43.5 30.1 43.5 24c0-1.2-.1-2.4 .1-3.5z"
      />
    </svg>
  );
}
