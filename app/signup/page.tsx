"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type StoredUser = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
};

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const firstName = String(form.get("firstName") ?? "").trim();
    const lastName = String(form.get("lastName") ?? "").trim();
    const email = String(form.get("email") ?? "").trim().toLowerCase();
    const password = String(form.get("password") ?? "");
    const confirmPassword = String(form.get("confirmPassword") ?? "");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      setLoading(false);
      return;
    }

    try {
      const users = JSON.parse(localStorage.getItem("beleqet_users") ?? "[]") as StoredUser[];

      if (users.some((u) => u.email === email)) {
        setError("An account with this email already exists. Please log in.");
        setLoading(false);
        return;
      }

      const nextUser: StoredUser = { email, password, firstName, lastName };
      localStorage.setItem("beleqet_users", JSON.stringify([...users, nextUser]));
      localStorage.setItem(
        "beleqet_session",
        JSON.stringify({ email, firstName, lastName })
      );
      router.push("/");
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="container-page py-16 max-w-md">
      <h1 className="text-pageH1">Sign up</h1>
      <p className="text-muted mt-4 leading-relaxed">
        Create a Beleqet account to post jobs and manage your listings.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 rounded-2xl border border-border bg-white p-7 space-y-4"
      >
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="firstName" className="text-xs font-semibold text-ink">
              First Name
            </label>
            <input
              id="firstName"
              name="firstName"
              required
              autoComplete="given-name"
              className="mt-1.5 w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-brandGreen"
            />
          </div>
          <div>
            <label htmlFor="lastName" className="text-xs font-semibold text-ink">
              Last Name
            </label>
            <input
              id="lastName"
              name="lastName"
              required
              autoComplete="family-name"
              className="mt-1.5 w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-brandGreen"
            />
          </div>
        </div>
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
            autoComplete="new-password"
            className="mt-1.5 w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-brandGreen"
          />
        </div>
        <div>
          <label htmlFor="confirmPassword" className="text-xs font-semibold text-ink">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            className="mt-1.5 w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-brandGreen"
          />
        </div>

        {error ? <p className="text-sm font-medium text-redAccent">{error}</p> : null}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-brandGreen text-white text-sm font-semibold py-3 hover:bg-darkGreen transition-colors disabled:opacity-60"
        >
          {loading ? "Creating account…" : "Create account"}
        </button>

        <p className="text-sm text-muted text-center">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-brandGreen hover:text-darkGreen">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}
