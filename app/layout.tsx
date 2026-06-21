import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { SITE } from "@/lib/site";
import { Wordmark, Mark } from "@/components/Brand";

const display = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", weight: ["400", "500", "600", "700"], style: ["normal", "italic"] });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} · ${SITE.tagline}`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: { title: SITE.name, description: SITE.description, url: SITE.url, siteName: SITE.name, type: "website" },
  twitter: { card: "summary_large_image", title: SITE.name, description: SITE.description },
};

const NAV = [
  { href: "/states", label: "By state" },
  { href: "/cemeteries", label: "Cemeteries" },
  { href: "/names", label: "By name" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-paper/92 backdrop-blur print:hidden">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-center justify-between border-b border-ink-100 py-1.5">
          <span className="label text-ink-400">A community archive of burial records</span>
          <span className="label hidden text-ink-400 sm:block">Free gravestone finder</span>
        </div>
        <div className="flex items-baseline justify-between py-3.5">
          <Link href="/" aria-label={`${SITE.name} home`}><Wordmark /></Link>
          <nav className="flex items-center gap-5">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}
                className="hidden text-[13px] font-medium text-ink-600 underline-offset-4 transition hover:text-moss-600 hover:underline sm:inline">
                {n.label}
              </Link>
            ))}
            <Link href="/contribute"
              className="border border-moss-600 px-3 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-moss-700 transition hover:bg-moss-600 hover:text-paper">
              Contribute
            </Link>
            <details className="group relative sm:hidden">
              <summary aria-label="Open menu" className="grid h-8 w-8 cursor-pointer list-none place-items-center border border-ink-200 text-ink-700 [&::-webkit-details-marker]:hidden">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="stroke-current group-open:hidden" strokeWidth="2" strokeLinecap="round"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="hidden stroke-current group-open:block" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </summary>
              <div className="absolute right-0 mt-2 w-52 border border-ink-200 bg-paper p-2 shadow-xl">
                {NAV.map((n) => (
                  <Link key={n.href} href={n.href} className="block px-3 py-2 text-sm font-medium text-ink-700 hover:bg-ink-50">{n.label}</Link>
                ))}
                <Link href="/pricing" className="block px-3 py-2 text-sm font-medium text-ink-700 hover:bg-ink-50">Pricing</Link>
              </div>
            </details>
          </nav>
        </div>
      </div>
      <div className="rule-masthead mx-auto max-w-6xl" />
    </header>
  );
}

function Footer() {
  const cols: { head: string; links: { href: string; label: string }[] }[] = [
    { head: "Find", links: [
      { href: "/", label: "Search records" }, { href: "/states", label: "Browse by state" },
      { href: "/cemeteries", label: "Browse cemeteries" }, { href: "/names", label: "Browse by surname" },
    ] },
    { head: "Contribute", links: [
      { href: "/contribute", label: "Add a memorial" }, { href: "/pricing", label: "Plans & Cemetery Pro" },
      { href: "/journal", label: "The Journal" },
    ] },
    { head: "About", links: [
      { href: "/about", label: "About GraveSeek" }, { href: "/about#data", label: "Where data comes from" },
      { href: "/llms.txt", label: "llms.txt" }, { href: "/sitemap.xml", label: "Sitemap" },
    ] },
  ];
  return (
    <footer className="mt-20 border-t-2 border-ink-900 bg-paper print:hidden">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 sm:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2"><Mark className="h-7 w-7" /><span className="font-display text-lg font-semibold text-ink-900">GraveSeek</span></Link>
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-ink-500">{SITE.tagline}. A free, community-tended index of cemetery and gravestone records.</p>
          </div>
          {cols.map((c) => (
            <div key={c.head}>
              <p className="label text-ink-400">{c.head}</p>
              <ul className="mt-3 space-y-2">
                {c.links.map((l) => (
                  <li key={l.href + l.label}><Link href={l.href} className="text-[13.5px] text-ink-600 underline-offset-4 transition hover:text-moss-600 hover:underline">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-ink-100 pt-5 text-[12px] text-ink-400 sm:flex-row">
          <span>© {new Date().getFullYear()} {SITE.name}. Records are community-contributed and public-domain; please verify before relying on them.</span>
          <span className="label">In memoriam</span>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
