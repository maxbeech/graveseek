import { NextResponse } from "next/server";

// Stripe Checkout for the premium tiers. Keys are injected as Vercel env vars
// (STRIPE_SECRET_KEY plus a per-tier price id). When absent — e.g. before the
// Stripe account is wired — the endpoint degrades gracefully: it returns a 200
// with a `message` so the UI shows "early access" instead of throwing a 500.
const PRICE_ENV: Record<string, string> = {
  premium: "STRIPE_PRICE_PREMIUM",
  pro: "STRIPE_PRICE_PRO",
};

export async function POST(request: Request) {
  const secret = process.env.STRIPE_SECRET_KEY;
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://graveseek.vercel.app";

  let tier = "premium";
  try {
    const body = await request.json();
    if (body?.tier && typeof body.tier === "string") tier = body.tier;
  } catch {
    /* empty body is fine */
  }

  const priceId = process.env[PRICE_ENV[tier] ?? ""];

  if (!secret || !priceId) {
    return NextResponse.json(
      { message: "Premium plans are launching shortly. Email hello@graveseek.com for early access." },
      { status: 200 },
    );
  }

  try {
    const form = new URLSearchParams({
      mode: tier === "pro" ? "subscription" : "subscription",
      "line_items[0][price]": priceId,
      "line_items[0][quantity]": "1",
      success_url: `${base}/pricing?status=success`,
      cancel_url: `${base}/pricing?status=cancel`,
      allow_promotion_codes: "true",
    });
    const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: form,
    });
    const session = await res.json();
    if (!res.ok) return NextResponse.json({ message: session?.error?.message ?? "Stripe error" }, { status: 502 });
    return NextResponse.json({ url: session.url });
  } catch {
    return NextResponse.json({ message: "Could not reach Stripe. Please try again." }, { status: 502 });
  }
}
