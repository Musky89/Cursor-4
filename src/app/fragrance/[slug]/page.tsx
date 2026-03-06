import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { EditorialPanel } from "@/components/editorial-panel";
import { FragranceCard } from "@/components/fragrance-card";
import { MetricBadge } from "@/components/metric-badge";
import { SectionHeader } from "@/components/section-header";
import {
  buildFragranceMoodline,
  formatRatingCount,
  fragrances,
  getFragranceBySlug,
  getRelatedFragrances,
} from "@/lib/fragrances";

type FragrancePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return fragrances.map((fragrance) => ({
    slug: fragrance.slug,
  }));
}

export async function generateMetadata({
  params,
}: FragrancePageProps): Promise<Metadata> {
  const { slug } = await params;
  const fragrance = getFragranceBySlug(slug);

  if (!fragrance) {
    return {};
  }

  return {
    title: `${fragrance.name} — Oud Atlas`,
    description: fragrance.description,
    openGraph: {
      title: `${fragrance.name} — Oud Atlas`,
      description: fragrance.description,
      images: [
        {
          url: fragrance.imageUrl,
          width: 375,
          height: 500,
          alt: `${fragrance.name} bottle`,
        },
      ],
    },
  };
}

export default async function FragrancePage({ params }: FragrancePageProps) {
  const { slug } = await params;
  const fragrance = getFragranceBySlug(slug);

  if (!fragrance) {
    notFound();
  }

  const related = getRelatedFragrances(fragrance.brand, fragrance.slug, 2);
  const moodline = buildFragranceMoodline(fragrance);

  return (
    <div className="pb-24 pt-10 sm:pb-28 sm:pt-14">
      <div className="page-shell">
        <section className="grid gap-8 lg:grid-cols-[0.94fr_1.06fr] lg:items-center">
          <EditorialPanel className="min-h-[36rem] px-6 py-8 sm:px-10 sm:py-10">
            <div className="relative flex h-full items-center justify-center">
              <div className="absolute inset-x-10 bottom-10 h-20 rounded-full bg-black/45 blur-3xl" />
              <div className="absolute inset-0 rounded-[28px] border border-[rgba(214,176,106,0.08)]" />
              <Image
                src={fragrance.imageUrl}
                alt={`${fragrance.name} bottle`}
                width={460}
                height={620}
                priority
                className="relative h-[26rem] w-auto object-contain drop-shadow-[0_32px_42px_rgba(0,0,0,0.56)] sm:h-[30rem]"
              />
            </div>
          </EditorialPanel>

          <div className="space-y-8">
            <div className="space-y-5">
              <p className="editorial-kicker">Composition profile</p>
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.3em] text-[var(--gold-2)]/80">
                  {fragrance.brand}
                </p>
                <h1 className="font-display text-6xl leading-[0.88] tracking-[-0.055em] text-[var(--text-1)] sm:text-7xl">
                  {fragrance.name}
                </h1>
                <p className="max-w-2xl text-lg leading-9 text-[var(--text-2)] text-balance">
                  {moodline}
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <MetricBadge label="Launch" value={`${fragrance.launchYear}`} />
              <MetricBadge label="Rating" value={fragrance.ratingValue.toFixed(2)} />
              <MetricBadge
                label="Votes"
                value={formatRatingCount(fragrance.ratingCount)}
              />
            </div>

            <EditorialPanel>
              <div className="space-y-6">
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-[0.34em] text-[var(--gold-2)]/80">
                    Editorial impression
                  </p>
                  <div className="prose-fragrance">
                    <p>{fragrance.description}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-[0.34em] text-[var(--text-3)]">
                    Notes
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {fragrance.notes.map((note) => (
                      <span key={note} className="note-chip">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href={fragrance.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm tracking-[0.2em] uppercase text-[var(--text-3)] transition duration-300 hover:scale-[1.02] hover:text-[var(--gold-2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-1)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-900)]"
                  >
                    Source reference
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            </EditorialPanel>
          </div>
        </section>

        <section className="mt-24 space-y-10">
          <SectionHeader
            eyebrow={`More from ${fragrance.brand}`}
            title="Further from the same house."
            description="A second pass through the house signature, where proportion shifts and the base accord speaks in a different register."
          />

          {related.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {related.map((item) => (
                <FragranceCard key={item.id} fragrance={item} />
              ))}
            </div>
          ) : (
            <EditorialPanel>
              <p className="text-base leading-8 text-[var(--text-2)]">
                This house is represented here by a single composition for now.
              </p>
            </EditorialPanel>
          )}
        </section>
      </div>
    </div>
  );
}
