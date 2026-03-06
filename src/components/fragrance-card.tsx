import Image from "next/image";
import Link from "next/link";

import type { Fragrance } from "@/lib/fragrances";
import { formatRatingCount } from "@/lib/fragrances";

type FragranceCardProps = {
  fragrance: Fragrance;
  priority?: boolean;
};

export function FragranceCard({
  fragrance,
  priority = false,
}: FragranceCardProps) {
  return (
    <Link
      href={`/fragrance/${fragrance.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-[var(--line)] bg-[linear-gradient(180deg,rgba(24,22,20,0.92),rgba(10,9,8,0.94))] transition duration-300 hover:scale-[1.03] hover:border-[color:rgba(214,176,106,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-1)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-900)]"
    >
      <div className="relative flex min-h-[18rem] items-center justify-center overflow-hidden border-b border-[color:rgba(42,38,33,0.85)] bg-[radial-gradient(circle_at_top,rgba(214,176,106,0.14),transparent_45%),linear-gradient(180deg,rgba(17,16,14,0.92),rgba(9,8,7,0.88))] px-6 py-8">
        <div className="absolute inset-x-10 bottom-6 h-10 rounded-full bg-black/35 blur-2xl" />
        <Image
          src={fragrance.imageUrl}
          alt={`${fragrance.name} bottle`}
          width={280}
          height={360}
          priority={priority}
          className="relative h-[16rem] w-auto object-contain drop-shadow-[0_24px_24px_rgba(0,0,0,0.55)] transition duration-300 group-hover:-translate-y-1"
        />
      </div>

      <div className="flex flex-1 flex-col gap-5 px-6 py-6">
        <div className="space-y-3">
          <p className="text-[0.68rem] uppercase tracking-[0.32em] text-[var(--gold-2)]/80">
            {fragrance.brand}
          </p>
          <h3 className="font-display text-3xl leading-[0.95] tracking-[-0.04em] text-[var(--text-1)]">
            {fragrance.name}
          </h3>
          <p className="text-sm leading-7 text-[var(--text-2)]">
            {fragrance.description}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-4 border-t border-[color:rgba(42,38,33,0.88)] pt-4 text-sm text-[var(--text-3)]">
          <span>{fragrance.launchYear}</span>
          <span>
            {fragrance.ratingValue.toFixed(2)} / {formatRatingCount(fragrance.ratingCount)} votes
          </span>
        </div>
      </div>
    </Link>
  );
}
