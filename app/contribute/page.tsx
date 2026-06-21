import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContributeForm from "@/components/ContributeForm";

export const metadata: Metadata = {
  title: "Contribute a Memorial",
  description: "Add a grave, correct a record, or request a gravestone photo. Help build a free, accurate cemetery records archive on GraveSeek.",
  alternates: { canonical: "/contribute" },
};

export default function Contribute() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contribute", href: "/contribute" }]} />
      <h1 className="font-display text-4xl font-semibold tracking-tight text-ink-900">Add a memorial</h1>
      <p className="mt-4 text-[15.5px] leading-relaxed text-ink-700">
        The archive grows from records people like you contribute. Add a grave you know, and the next person searching that name
        finds your work instead of a dead end. Every submission is reviewed before it appears, so the archive stays accurate.
      </p>

      <div className="mt-8">
        <ContributeForm />
      </div>

      <div className="mt-10 border-t border-ink-100 pt-6 text-[13.5px] leading-relaxed text-ink-500">
        <p><strong className="text-ink-700">What we do with this.</strong> Submissions are queued for moderation. We may email you to confirm details before publishing. We never sell contributor data.</p>
        <p className="mt-2"><strong className="text-ink-700">Corrections and photo requests</strong> are welcome here too — note what needs changing in the notes field, or that you&apos;d like a local volunteer to photograph a stone.</p>
      </div>
    </div>
  );
}
