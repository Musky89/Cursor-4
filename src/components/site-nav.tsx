import Link from "next/link";

import { cn } from "@/lib/utils";

const navigation = [
  { href: "/", label: "Journal" },
  { href: "/directory", label: "Directory" },
  { href: "/forum", label: "Salon" },
  { href: "/brands", label: "For Houses" },
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-[color:rgba(42,38,33,0.72)] bg-[rgba(8,7,6,0.78)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <Link href="/" className="group inline-flex items-center gap-4">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color:rgba(214,176,106,0.38)] bg-[rgba(17,16,14,0.86)] font-display text-xl text-[var(--gold-2)] transition duration-300 group-hover:scale-[1.03]">
            OA
          </span>
          <span>
            <span className="block font-display text-2xl leading-none tracking-[-0.04em] text-[var(--text-1)]">
              Oud Atlas
            </span>
            <span className="mt-1 block text-[0.68rem] uppercase tracking-[0.35em] text-[var(--text-3)]">
              private fragrance journal
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm tracking-[0.2em] uppercase text-[var(--text-2)] transition duration-300 hover:scale-[1.02] hover:text-[var(--text-1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-1)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-900)]",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
