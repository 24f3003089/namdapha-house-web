"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { ArrowRight, KeyRound, Loader2, LogIn, ShieldCheck, UserPlus } from "lucide-react";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { useToast } from "@/components/ui/Toast";
import { useAuth } from "@/lib/auth/AuthProvider";

type Mode = "signin" | "signup" | "reset";

function LoginInner() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/account";
  const { mode, profile, signIn, signUp, signInWithGoogle, resetPassword } = useAuth();
  const { toast } = useToast();

  const [view, setView] = useState<Mode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      if (view === "reset") {
        await resetPassword(email);
        toast({
          title: "Reset link sent",
          description: "Check your inbox (and spam) for the Firebase reset email.",
        });
        setView("signin");
        return;
      }
      if (view === "signup") {
        await signUp(name, email, password);
        toast({ title: "Account created", description: "Welcome to the house." });
      } else {
        await signIn(email, password);
        toast({ title: "Signed in" });
      }
      router.push(next);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  async function google() {
    setBusy(true);
    setError(null);
    try {
      await signInWithGoogle();
      router.push(next);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Google sign-in failed.");
    } finally {
      setBusy(false);
    }
  }

  if (mode === "local") {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
        <Breadcrumb current="Sign in" />
        <div className="rounded-3xl border-2 border-forest-base bg-white p-8 shadow-tactile">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-forest-700">
            Demo mode
          </p>
          <h1 className="mt-1 font-serif text-4xl text-forest-dark">
            No login needed yet
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            Firebase keys are not configured, so the portal runs against this
            browser&apos;s local storage and you are already signed in as a demo
            Super Admin. Everything in the dashboard is safe to try.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/admin"
              className="btn border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm"
            >
              <ShieldCheck size={14} aria-hidden="true" />
              Open the dashboard
            </Link>
            <Link
              href="/the-hub"
              className="btn border-forest-base bg-sand-100 px-4 py-2.5 text-xs text-forest-dark shadow-tactile-sm"
            >
              Visit the Hub
            </Link>
          </div>
          <p className="mt-5 border-t border-gray-100 pt-4 font-mono text-[10px] leading-relaxed text-gray-500">
            To enable real accounts, add the six NEXT_PUBLIC_FIREBASE_* values and
            follow docs/FIREBASE_SETUP.md.
          </p>
        </div>
      </div>
    );
  }

  if (profile) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 sm:px-6">
        <Breadcrumb current="Sign in" />
        <div className="rounded-3xl border-2 border-forest-base bg-white p-8 shadow-tactile">
          <h1 className="font-serif text-3xl text-forest-dark">
            You are already signed in
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            {profile.name} · {profile.email}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href={profile.role === "student" ? "/account" : "/admin"}
              className="btn border-forest-dark bg-forest-base px-4 py-2.5 text-xs text-sand-50 shadow-tactile-sm"
            >
              Continue
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="texture-grid pb-24 pt-10">
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        <Breadcrumb current="Sign in" />

        <div className="rounded-3xl border-2 border-forest-base bg-white p-7 shadow-tactile sm:p-9">
          <p className="inline-block rounded-full border border-forest-300 bg-forest-100 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-forest-800">
            Namdapha accounts
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-tight text-forest-dark">
            {view === "reset"
              ? "Reset your password"
              : view === "signup"
                ? "Join the commons"
                : "Welcome back"}
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-gray-600">
            {view === "reset"
              ? "We will email you a secure link from Firebase."
              : view === "signup"
                ? "Create a student account for the Hub community. Council roles are assigned by a Super Admin."
                : "Sign in to post in the Hub, or to reach the council dashboard."}
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            {view === "signup" ? (
              <label className="block">
                <span className="field-label">Full name</span>
                <input
                  className="field"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                  required
                />
              </label>
            ) : null}

            <label className="block">
              <span className="field-label">Email</span>
              <input
                className="field"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </label>

            {view !== "reset" ? (
              <label className="block">
                <span className="field-label">Password</span>
                <input
                  className="field"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete={view === "signup" ? "new-password" : "current-password"}
                  minLength={6}
                  required
                />
              </label>
            ) : null}

            {error ? (
              <p
                role="alert"
                className="rounded-lg border-2 border-red-300 bg-red-50 px-3 py-2 font-mono text-[11px] leading-relaxed text-red-800"
              >
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={busy}
              className="btn w-full border-forest-dark bg-forest-base px-4 py-3 text-sm text-sand-50 shadow-tactile-sm hover:bg-forest-900"
            >
              {busy ? (
                <Loader2 size={15} className="animate-spin" aria-hidden="true" />
              ) : view === "reset" ? (
                <KeyRound size={15} aria-hidden="true" />
              ) : view === "signup" ? (
                <UserPlus size={15} aria-hidden="true" />
              ) : (
                <LogIn size={15} aria-hidden="true" />
              )}
              {view === "reset"
                ? "Send reset link"
                : view === "signup"
                  ? "Create account"
                  : "Sign in"}
            </button>
          </form>

          {view !== "reset" ? (
            <>
              <div className="my-5 flex items-center gap-3">
                <span className="h-px flex-1 bg-gray-200" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-gray-500">
                  or
                </span>
                <span className="h-px flex-1 bg-gray-200" />
              </div>
              <button
                type="button"
                onClick={google}
                disabled={busy}
                className="btn w-full border-forest-base bg-white px-4 py-2.5 text-sm text-forest-dark shadow-tactile-sm hover:bg-sand-100"
              >
                Continue with Google
              </button>
            </>
          ) : null}

          <div className="mt-5 flex flex-wrap justify-between gap-2 border-t border-gray-100 pt-4 font-mono text-[10px] font-bold text-forest-700">
            {view === "signin" ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setView("signup");
                    setError(null);
                  }}
                  className="underline decoration-dotted underline-offset-4"
                >
                  Create an account
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setView("reset");
                    setError(null);
                  }}
                  className="underline decoration-dotted underline-offset-4"
                >
                  Forgot password?
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setView("signin");
                  setError(null);
                }}
                className="underline decoration-dotted underline-offset-4"
              >
                Back to sign in
              </button>
            )}
          </div>
        </div>

        <p className="mt-4 text-center font-mono text-[10px] leading-relaxed text-gray-500">
          Staff accounts are created by a Super Admin. If you were expecting
          dashboard access, ask them to assign your role.
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-xl px-4 py-20 font-mono text-xs text-gray-500">
          Loading sign-in…
        </div>
      }
    >
      <LoginInner />
    </Suspense>
  );
}
