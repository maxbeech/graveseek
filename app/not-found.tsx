import Link from "next/link";
import { Mark } from "@/components/Brand";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-6 py-24 text-center">
      <Mark className="h-12 w-12" />
      <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight text-ink-900">This record isn&apos;t in the archive</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
        The page you&apos;re looking for may have moved, or the record hasn&apos;t been added yet. Try a search, or contribute the memorial you were hoping to find.
      </p>
      <div className="mt-7 flex gap-3">
        <Link href="/" className="bg-moss-600 px-5 py-2.5 text-[14px] font-semibold text-paper transition hover:bg-moss-700">Search records</Link>
        <Link href="/contribute" className="border border-ink-300 px-5 py-2.5 text-[14px] font-semibold text-ink-700 transition hover:border-moss-500 hover:text-ink-900">Add a memorial</Link>
      </div>
    </div>
  );
}
