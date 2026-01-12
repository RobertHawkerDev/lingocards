"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";

import { forgotSchema, FormValues, signInSchema, signUpSchema } from "./schema";
import { createSupabaseBrowserClient } from "@/app/utils/supabase/supabase-client";

type Mode = "signIn" | "signUp" | "forgot";

export default function AuthForm() {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);

  const [mode, setMode] = useState<Mode>("signIn");
  const [showPassword, setShowPassword] = useState(false);

  const schema = useMemo(() => {
    if (mode === "signUp") return signUpSchema;
    if (mode === "forgot") return forgotSchema;
    return signInSchema;
  }, [mode]);

  const defaultValues = useMemo(() => {
    if (mode === "signUp")
      return { email: "", password: "", confirmPassword: "" };
    if (mode === "forgot") return { email: "" };
    return { email: "", password: "" };
  }, [mode]);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues,
  });

  const switchMode = (next: Mode) => {
    setMode(next);
    setShowPassword(false);
    if (next === "signUp")
      reset({ email: "", password: "", confirmPassword: "" } as any);
    else if (next === "forgot") reset({ email: "" } as any);
    else reset({ email: "", password: "" } as any);
  };

  const modeLabel =
    mode === "signIn"
      ? "Signed in"
      : mode === "signUp"
      ? "Signed up"
      : "Reset password";

  const onSubmit = async (values: FormValues) => {
    try {
      const email = "email" in values ? values.email : "";
      const password = "password" in values ? (values as any).password : "";

      if (mode === "signIn") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;

        alert(`${modeLabel} ✅\n\n` + JSON.stringify({ mode, email }, null, 2));
        reset({ email, password: "" } as any);
        return;
      }

      if (mode === "signUp") {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;

        alert(`${modeLabel} ✅\n\n` + JSON.stringify({ mode, email }, null, 2));
        reset({ email, password: "", confirmPassword: "" } as any);
        return;
      }

      // forgot
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        // Update this to your actual reset page route (recommended)
        redirectTo: `${window.location.origin}/auth/reset-password`,
      });
      if (error) throw error;

      alert(`${modeLabel} ✅\n\n` + JSON.stringify({ mode, email }, null, 2));
      reset({ email: "" } as any);
    } catch (err: any) {
      setError("root", {
        message: err?.message ?? "Something went wrong. Please try again.",
      } as any);
    }
  };

  const title =
    mode === "signIn"
      ? "Sign in"
      : mode === "signUp"
      ? "Create account"
      : "Forgot password";

  const subtitle =
    mode === "signIn"
      ? "Use your email and password to continue."
      : mode === "signUp"
      ? "Create your account with an email and password."
      : "We’ll send a reset link to your email.";

  const isPasswordMode = mode === "signIn" || mode === "signUp";

  return (
    <div className="min-h-screen bg-slate-50 px-4 flex flex-col">
      {/* Top logo */}
      <header className="pt-10 pb-6 flex justify-center">
        <Link
          href="/"
          className="text-3xl font-extrabold tracking-tight text-slate-900"
        >
          LingoCards
        </Link>
      </header>

      {/* Center form */}
      <main className="flex-1 flex items-center justify-center pb-10">
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-lg"
        >
          <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
          <p className="mt-1 text-sm text-slate-600">{subtitle}</p>

          {"root" in errors && (errors as any).root?.message ? (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {(errors as any).root.message}
            </div>
          ) : null}

          {/* Email */}
          <div className="mt-5">
            <label
              htmlFor="email"
              className="text-sm font-medium text-slate-700"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              disabled={isSubmitting}
              aria-invalid={!!(errors as any).email}
              className={[
                "mt-2 w-full rounded-xl border px-3 py-2.5 text-sm outline-none transition",
                "border-slate-300 bg-white text-slate-900 placeholder:text-slate-400",
                "focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-500/20",
                "disabled:cursor-not-allowed disabled:opacity-60",
                (errors as any).email
                  ? "border-red-400 focus-visible:border-red-500"
                  : "",
              ].join(" ")}
              {...register("email")}
            />
            {(errors as any).email ? (
              <p className="mt-2 text-xs text-red-600">
                {(errors as any).email.message}
              </p>
            ) : (
              <p className="mt-2 text-xs text-slate-500">
                {mode === "forgot"
                  ? "We’ll email you a reset link."
                  : "We’ll never share your email."}
              </p>
            )}
          </div>

          {/* Password */}
          {isPasswordMode && (
            <div className="mt-4">
              <label
                htmlFor="password"
                className="text-sm font-medium text-slate-700"
              >
                Password
              </label>

              <div className="mt-2 relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={
                    mode === "signUp" ? "new-password" : "current-password"
                  }
                  placeholder="••••••••"
                  disabled={isSubmitting}
                  aria-invalid={!!(errors as any).password}
                  className={[
                    "w-full rounded-xl border px-3 py-2.5 pr-11 text-sm outline-none transition",
                    "border-slate-300 bg-white text-slate-900 placeholder:text-slate-400",
                    "focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-500/20",
                    "disabled:cursor-not-allowed disabled:opacity-60",
                    (errors as any).password
                      ? "border-red-400 focus-visible:border-red-500"
                      : "",
                  ].join(" ")}
                  {...register("password")}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  disabled={isSubmitting}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className={[
                    "absolute right-2 top-1/2 -translate-y-1/2",
                    "inline-flex h-9 w-9 items-center justify-center rounded-lg",
                    "text-slate-600 hover:bg-slate-100 hover:text-slate-800",
                    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/20",
                    "disabled:cursor-not-allowed disabled:opacity-60",
                  ].join(" ")}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
              </div>

              {(errors as any).password ? (
                <p className="mt-2 text-xs text-red-600">
                  {(errors as any).password.message}
                </p>
              ) : (
                <p className="mt-2 text-xs text-slate-500">
                  Must be at least 8 characters.
                </p>
              )}
            </div>
          )}

          {/* Confirm Password */}
          {mode === "signUp" && (
            <div className="mt-4">
              <label
                htmlFor="confirmPassword"
                className="text-sm font-medium text-slate-700"
              >
                Confirm password
              </label>

              <div className="mt-2 relative">
                <input
                  id="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="••••••••"
                  disabled={isSubmitting}
                  aria-invalid={!!(errors as any).confirmPassword}
                  className={[
                    "w-full rounded-xl border px-3 py-2.5 pr-11 text-sm outline-none transition",
                    "border-slate-300 bg-white text-slate-900 placeholder:text-slate-400",
                    "focus-visible:border-blue-500 focus-visible:ring-4 focus-visible:ring-blue-500/20",
                    "disabled:cursor-not-allowed disabled:opacity-60",
                    (errors as any).confirmPassword
                      ? "border-red-400 focus-visible:border-red-500"
                      : "",
                  ].join(" ")}
                  {...register("confirmPassword")}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  disabled={isSubmitting}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className={[
                    "absolute right-2 top-1/2 -translate-y-1/2",
                    "inline-flex h-9 w-9 items-center justify-center rounded-lg",
                    "text-slate-600 hover:bg-slate-100 hover:text-slate-800",
                    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/20",
                    "disabled:cursor-not-allowed disabled:opacity-60",
                  ].join(" ")}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
              </div>

              {(errors as any).confirmPassword ? (
                <p className="mt-2 text-xs text-red-600">
                  {(errors as any).confirmPassword.message}
                </p>
              ) : (
                <p className="mt-2 text-xs text-slate-500">
                  Re-enter your password to confirm.
                </p>
              )}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/30 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting
              ? mode === "forgot"
                ? "Sending…"
                : "Submitting…"
              : mode === "signIn"
              ? "Sign in"
              : mode === "signUp"
              ? "Create account"
              : "Send reset link"}
          </button>

          {/* Links */}
          <div className="mt-5 flex flex-col gap-2 text-center text-sm">
            {mode === "signIn" && (
              <>
                <button
                  type="button"
                  onClick={() => switchMode("forgot")}
                  disabled={isSubmitting}
                  className="text-blue-700 hover:underline disabled:opacity-60"
                >
                  Forgot password?
                </button>
                <div className="text-slate-600">
                  Don’t have an account?{" "}
                  <button
                    type="button"
                    onClick={() => switchMode("signUp")}
                    disabled={isSubmitting}
                    className="font-medium text-blue-700 hover:underline disabled:opacity-60"
                  >
                    Sign up
                  </button>
                </div>
              </>
            )}

            {mode === "signUp" && (
              <div className="text-slate-600">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("signIn")}
                  disabled={isSubmitting}
                  className="font-medium text-blue-700 hover:underline disabled:opacity-60"
                >
                  Sign in
                </button>
              </div>
            )}

            {mode === "forgot" && (
              <div className="text-slate-600">
                Remembered your password?{" "}
                <button
                  type="button"
                  onClick={() => switchMode("signIn")}
                  disabled={isSubmitting}
                  className="font-medium text-blue-700 hover:underline disabled:opacity-60"
                >
                  Sign in
                </button>
              </div>
            )}
          </div>

          <div className="mt-3 text-center text-xs text-slate-500">
            {isSubmitSuccessful ? `${modeLabel}.` : "\u00A0"}
          </div>
        </form>
      </main>

      {/* Footer */}
      <footer className="pb-8 flex justify-center">
        <div className="text-xs text-slate-500">
          <Link
            href="/privacy-policy"
            className="hover:text-slate-700 hover:underline"
          >
            Privacy Policy
          </Link>
          <span className="mx-2">•</span>
          <Link
            href="/terms-of-service"
            className="hover:text-slate-700 hover:underline"
          >
            Terms of Service
          </Link>
        </div>
      </footer>
    </div>
  );
}
