import React, { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { supabase } from "@/lib/supabase/client";

type AuthContextType = {
  user: { id: string; name: string; email?: string } | null;
  isAuthenticated: boolean;
  login: (opts?: {
    provider?: "google" | "github";
    email?: string;
    password?: string;
    redirect?: string;
    analyzeUrl?: string;
  }) => Promise<void>;
  signUp: (opts: {
    email: string;
    password: string;
    redirect?: string;
    analyzeUrl?: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  authOpen: boolean;
  showAuthModal: (opts?: { redirect?: string; analyzeUrl?: string }) => void;
  setAuthOpen: (open: boolean) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ id: string; name: string; email?: string } | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [postLoginRedirect, setPostLoginRedirect] = useState<string | undefined>(undefined);
  const [analyzeUrl, setAnalyzeUrl] = useState<string | undefined>(undefined);

  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getSession();
      const session = data?.session;
      if (session?.user) {
        setUser({
          id: session.user.id,
          name: session.user.user_metadata?.full_name ?? session.user.email ?? "User",
          email: session.user.email ?? undefined,
        });
      }
      const analyzeUrl = sessionStorage.getItem("ai_analyze_url");
      const redirectTarget = sessionStorage.getItem("ai_redirect_target");
      if (session?.user && analyzeUrl) {
        sessionStorage.removeItem("ai_analyze_url");
        navigate({ to: "/analyze/loading", search: { url: analyzeUrl } as never });
      } else if (session?.user && redirectTarget) {
        sessionStorage.removeItem("ai_redirect_target");
        navigate({ to: redirectTarget });
      }
    };
    init();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          name: session.user.user_metadata?.full_name ?? session.user.email ?? "User",
          email: session.user.email ?? undefined,
        });

        const analyzeUrl = sessionStorage.getItem("ai_analyze_url");
        const redirectTarget = sessionStorage.getItem("ai_redirect_target");
        if (analyzeUrl) {
          sessionStorage.removeItem("ai_analyze_url");
          navigate({ to: "/analyze/loading", search: { url: analyzeUrl } as never });
        } else if (redirectTarget) {
          sessionStorage.removeItem("ai_redirect_target");
          navigate({ to: redirectTarget });
        }
      } else {
        setUser(null);
      }
    });

    return () => listener.subscription.unsubscribe();
  }, [navigate]);

  const login = async ({
    provider,
    email,
    password,
    redirect,
    analyzeUrl: aUrl,
  }: {
    provider?: "google" | "github";
    email?: string;
    password?: string;
    redirect?: string;
    analyzeUrl?: string;
  } = {}) => {
    try {
      if (aUrl) {
        sessionStorage.setItem("ai_analyze_url", aUrl);
      }
      if (redirect) {
        sessionStorage.setItem("ai_redirect_target", redirect);
      }

      if (provider) {
        await supabase.auth.signInWithOAuth({
          provider,
          options: { redirectTo: window.location.origin },
        });
        setAuthOpen(false);
        return;
      }

      if (email && password) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setAuthOpen(false);
        return;
      }

      if (aUrl) {
        navigate({ to: "/analyze/loading", search: { url: aUrl } as never });
        setAuthOpen(false);
        return;
      }

      if (redirect) {
        navigate({ to: redirect });
        setAuthOpen(false);
        return;
      }

      navigate({ to: "/dashboard" });
      setAuthOpen(false);
    } catch (error) {
      console.error("Login failed", error);
      throw error;
    }
  };

  const signUp = async ({
    email,
    password,
    redirect,
    analyzeUrl: aUrl,
  }: {
    email: string;
    password: string;
    redirect?: string;
    analyzeUrl?: string;
  }) => {
    try {
      if (aUrl) {
        sessionStorage.setItem("ai_analyze_url", aUrl);
      }
      if (redirect) {
        sessionStorage.setItem("ai_redirect_target", redirect);
      }

      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: window.location.origin,
        },
      });
      if (error) throw error;
      setAuthOpen(false);
    } catch (error) {
      console.error("Sign up failed", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
      await fetch("/api/auth/logout", { method: "POST" });
    } catch (error) {
      console.error(error);
    } finally {
      setUser(null);
      navigate({ to: "/" });
    }
  };

  const showAuthModal = ({
    redirect,
    analyzeUrl: aUrl,
  }: { redirect?: string; analyzeUrl?: string } = {}) => {
    setPostLoginRedirect(redirect);
    setAnalyzeUrl(aUrl);
    setAuthOpen(true);
  };

  // expose login wrapper that uses stored redirect/analyze values
  const wrappedLogin = (opts?: {
    provider?: "google" | "github";
    email?: string;
    password?: string;
    redirect?: string;
    analyzeUrl?: string;
  }) => login(opts ?? { redirect: postLoginRedirect, analyzeUrl });

  // expose signUp wrapper that uses stored redirect/analyze values
  const wrappedSignUp = (opts: {
    email: string;
    password: string;
    redirect?: string;
    analyzeUrl?: string;
  }) =>
    signUp({
      ...opts,
      redirect: opts.redirect ?? postLoginRedirect,
      analyzeUrl: opts.analyzeUrl ?? analyzeUrl,
    });

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login: wrappedLogin,
        signUp: wrappedSignUp,
        logout,
        authOpen,
        showAuthModal,
        setAuthOpen,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export default AuthProvider;
