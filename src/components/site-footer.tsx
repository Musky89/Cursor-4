export function SiteFooter() {
  return (
    <footer className="border-t border-[color:rgba(42,38,33,0.74)]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 text-sm text-[var(--text-3)] sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12">
        <div className="max-w-xl space-y-2">
          <p className="font-display text-2xl leading-none text-[var(--text-1)]">
            Oud Atlas
          </p>
          <p className="leading-7">
            A quiet atlas of lasting compositions, built for collectors,
            editors, and houses who still believe scent deserves context.
          </p>
        </div>
        <p className="text-[0.7rem] uppercase tracking-[0.28em] text-[var(--text-3)]">
          Fine fragrance, observed slowly.
        </p>
      </div>
    </footer>
  );
}
