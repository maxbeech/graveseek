"use client";

import { useState } from "react";

// Calls /api/checkout. When Stripe keys are absent the route returns a friendly
// message (HTTP 200) instead of a session URL, so the button degrades to an
// "early access" note rather than erroring.
export default function CheckoutButton({ tier, label, className }: { tier: string; label: string; className?: string }) {
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function go() {
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tier }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
        return;
      }
      setMsg(data.message ?? "Checkout is not available yet.");
    } catch {
      setMsg("Could not start checkout. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <button onClick={go} disabled={busy} className={className}>
        {busy ? "One moment…" : label}
      </button>
      {msg && <p className="mt-2 text-[13px] leading-relaxed text-ink-500">{msg}</p>}
    </div>
  );
}
