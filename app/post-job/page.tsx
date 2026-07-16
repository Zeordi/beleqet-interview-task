"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export default function PostJobPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [publishedTitle, setPublishedTitle] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const form = new FormData(e.currentTarget);
    const title = String(form.get("title") ?? "").trim();
    const company = String(form.get("company") ?? "").trim();
    const location = String(form.get("location") ?? "").trim();
    const description = String(form.get("description") ?? "").trim();

    if (!title || !company || !location || !description) {
      setError("Please fill in all fields before publishing.");
      return;
    }

    try {
      const id = `${title}-${company}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

      const postedJobs = JSON.parse(localStorage.getItem("beleqet_posted_jobs") ?? "[]") as unknown[];
      postedJobs.unshift({
        id: id || `job-${Date.now()}`,
        title,
        company,
        location,
        type: "Full Time",
        category: "other",
        postedAgo: "Just now",
        featured: true,
        description,
        tags: [],
      });
      localStorage.setItem("beleqet_posted_jobs", JSON.stringify(postedJobs));
      setPublishedTitle(title);
      setSubmitted(true);
    } catch {
      setError("Could not publish this listing. Please try again.");
    }
  }

  return (
    <div className="container-page py-16 max-w-2xl">
      <h1 className="text-pageH1">Post a Job</h1>
      <p className="text-muted mt-4 leading-relaxed">
        Reach thousands of verified job seekers across Ethiopia. Fill out the form below to publish your listing.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 rounded-2xl border border-border bg-white p-7 space-y-4"
      >
        {submitted ? (
          <div className="space-y-3">
            <p className="text-sm text-brandGreen font-semibold">
              “{publishedTitle}” has been published successfully.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setPublishedTitle("");
                  setError("");
                }}
                className="inline-flex items-center rounded-full bg-brandGreen px-4 py-2 text-sm font-semibold text-white hover:bg-darkGreen transition-colors"
              >
                Post another job
              </button>
              <Link
                href="/jobs"
                className="inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-semibold text-ink hover:bg-pageBg transition-colors"
              >
                Browse jobs
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div>
              <label htmlFor="title" className="text-xs font-semibold text-ink">
                Job Title
              </label>
              <input
                id="title"
                name="title"
                required
                className="mt-1.5 w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-brandGreen"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="company" className="text-xs font-semibold text-ink">
                  Company
                </label>
                <input
                  id="company"
                  name="company"
                  required
                  className="mt-1.5 w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-brandGreen"
                />
              </div>
              <div>
                <label htmlFor="location" className="text-xs font-semibold text-ink">
                  Location
                </label>
                <input
                  id="location"
                  name="location"
                  required
                  className="mt-1.5 w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-brandGreen"
                />
              </div>
            </div>
            <div>
              <label htmlFor="description" className="text-xs font-semibold text-ink">
                Job Description
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows={5}
                className="mt-1.5 w-full rounded-lg border border-border px-3 py-2.5 text-sm outline-none focus:border-brandGreen"
              />
            </div>

            {error ? <p className="text-sm font-medium text-redAccent">{error}</p> : null}

            <button
              type="submit"
              className="w-full rounded-full bg-brandGreen text-white text-sm font-semibold py-3 hover:bg-darkGreen transition-colors"
            >
              Publish Listing
            </button>
          </>
        )}
      </form>
    </div>
  );
}
