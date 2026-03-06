import type { ReactNode } from "react";

import Link from "next/link";

import { cn } from "@/lib/utils";

type CTAButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

export function CTAButton({
  href,
  children,
  variant = "primary",
  className,
}: CTAButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full border px-5 py-3 text-sm tracking-[0.22em] uppercase transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-1)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-900)]",
        variant === "primary" &&
          "border-[color:rgba(214,176,106,0.42)] bg-[linear-gradient(180deg,rgba(214,176,106,0.22),rgba(214,176,106,0.08))] text-[var(--text-1)] hover:scale-[1.03] hover:border-[var(--gold-1)]",
        variant === "secondary" &&
          "border-[var(--line)] bg-[rgba(17,16,14,0.72)] text-[var(--text-2)] hover:scale-[1.02] hover:border-[color:rgba(214,176,106,0.32)] hover:text-[var(--text-1)]",
        variant === "ghost" &&
          "border-transparent px-0 py-2 text-[var(--gold-2)] underline-offset-4 hover:scale-[1.02] hover:underline",
        className,
      )}
    >
      {children}
    </Link>
  );
}
