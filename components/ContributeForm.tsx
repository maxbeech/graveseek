"use client";

import { useState } from "react";

// Community submission form. Posts to /api/submit, which records the submission
// when a database is configured and otherwise acknowledges receipt by email — so
// the form is honest about what happens without a backend wired up.
export default function ContributeForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(form.entries())),
      });
      const data = await res.json();
      setMessage(data.message ?? "Thank you — your submission has been received.");
      setStatus(res.ok ? "done" : "error");
    } catch {
      setMessage("Could not submit right now. Please try again.");
      setStatus("error");
    }
  }

  const field = "w-full border border-ink-200 bg-white px-3 py-2.5 text-[15px] text-ink-900 outline-none transition placeholder:text-ink-400 focus:border-moss-500";
  const label = "mb-1 block text-[13px] font-medium text-ink-600";

  if (status === "done") {
    return (
      <div className="border border-moss-200 bg-moss-50 p-6">
        <p className="font-display text-lg text-ink-900">Received with thanks.</p>
        <p className="mt-1 text-sm text-ink-600">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="first">First name</label>
          <input id="first" name="first" required className={field} placeholder="Emily" />
        </div>
        <div>
          <label className={label} htmlFor="last">Last name</label>
          <input id="last" name="last" required className={field} placeholder="Dickinson" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="birth">Year of birth</label>
          <input id="birth" name="birth" className={field} placeholder="1830" inputMode="numeric" />
        </div>
        <div>
          <label className={label} htmlFor="death">Year of death</label>
          <input id="death" name="death" className={field} placeholder="1886" inputMode="numeric" />
        </div>
      </div>
      <div>
        <label className={label} htmlFor="cemetery">Cemetery, city &amp; state</label>
        <input id="cemetery" name="cemetery" className={field} placeholder="West Cemetery, Amherst, MA" />
      </div>
      <div>
        <label className={label} htmlFor="notes">Epitaph or notes (optional)</label>
        <textarea id="notes" name="notes" rows={3} className={field} placeholder="Anything documented about the marker or the person." />
      </div>
      <div>
        <label className={label} htmlFor="email">Your email (so we can confirm)</label>
        <input id="email" name="email" type="email" className={field} placeholder="you@example.com" />
      </div>
      {status === "error" && <p className="text-[13px] text-load-600">{message}</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className="justify-self-start bg-moss-600 px-5 py-2.5 text-[14px] font-semibold text-paper transition hover:bg-moss-700 disabled:opacity-60"
      >
        {status === "sending" ? "Submitting…" : "Submit memorial"}
      </button>
    </form>
  );
}
