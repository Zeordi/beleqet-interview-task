"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim().toLowerCase();
    const password = String(form.get("password") ?? "");

    try {
      const users = JSON.parse(localStorage.getItem("beleqet_users") ?? "[]") as Array<{
        email: string;
        password: string;
        firstName: string;
        lastName: string;
      }>;
      const user = users.find((u) => u.email === email && u.password === password);

      if (!user) {
        setError("Invalid email or password. Sign up if you do not have an account yet.");
        setLoading(false);
        return;
      }

      localStorage.setItem(
        "beleqet_session",
        JSON.stringify({
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
        })
      );
      router.push("/");
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="container-page py-16 max-w-md">
      <h1 className="text-pageH1">Log in</h1>
      <p className="text-muted mt-4 leading-relaxed">
        Welcome back. Sign in to manage your account and post job listings.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 rounded-2xl border border-border bg-white p-7 space-y-4"
      >
        <div>
          <label htmlFor="email" className="text-xs font-semibold text-ink">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-1.5 w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-brandGreen"
          />
        </div>
        <div>
          <label htmlFor="password" className="text-xs font-semibold text-ink">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete="current-password"
            className="mt-1.5 w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-brandGreen"
          />
        </div>

        {error ? <p className="text-sm font-medium text-redAccent">{error}</p> : null}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-brandGreen text-white text-sm font-semibold py-3 hover:bg-darkGreen transition-colors disabled:opacity-60"
        >
          {loading ? "Signing in…" : "Log in"}
        </button>

        <p className="text-sm text-muted text-center">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-semibold text-brandGreen hover:text-darkGreen">
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
}
