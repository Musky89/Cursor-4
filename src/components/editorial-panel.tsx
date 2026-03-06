import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type EditorialPanelProps = {
  children: ReactNode;
  className?: string;
};

export function EditorialPanel({ children, className }: EditorialPanelProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[32px] border border-[var(--line)] bg-[linear-gradient(180deg,rgba(26,24,21,0.96),rgba(10,9,8,0.9))] p-6 shadow-[0_32px_80px_rgba(0,0,0,0.28)] before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_top,rgba(232,204,160,0.07),transparent_42%)] before:content-[''] sm:p-8",
        className,
      )}
    >
      <div className="relative">{children}</div>
    </div>
  );
}
