import Link from "next/link";

import { EditorialPanel } from "@/components/editorial-panel";

export default function NotFound() {
  return (
    <div className="page-shell flex min-h-[70vh] items-center py-20">
      <EditorialPanel className="w-full max-w-3xl">
        <div className="space-y-6">
          <p className="editorial-kicker">Lost page</p>
          <h1 className="font-display text-5xl leading-none tracking-[-0.05em] text-[var(--text-1)] sm:text-6xl">
            That composition is not in the archive.
          </h1>
          <p className="max-w-2xl text-base leading-8 text-[var(--text-2)]">
            Return to the journal or browse the directory for another trail.
          </p>
          <Link
            href="/directory"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.24em] text-[var(--gold-2)] transition duration-300 hover:scale-[1.02]"
          >
            Back to directory
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </EditorialPanel>
    </div>
  );
}
