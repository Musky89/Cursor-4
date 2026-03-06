import Image from "next/image";

import { CTAButton } from "@/components/cta-button";
import { EditorialPanel } from "@/components/editorial-panel";
import { FragranceCard } from "@/components/fragrance-card";
import { MetricBadge } from "@/components/metric-badge";
import { SectionHeader } from "@/components/section-header";
import { fragrances, getFeaturedFragrances } from "@/lib/fragrances";

const featured = getFeaturedFragrances(4);

export default function HomePage() {
  return (
    <div className="pb-24 pt-10 sm:pb-28 sm:pt-14">
      <div className="page-shell">
        <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div className="space-y-8 rounded-[36px] border border-[var(--line)] bg-[linear-gradient(180deg,rgba(17,16,14,0.94),rgba(8,7,6,0.88))] px-6 py-8 sm:px-10 sm:py-12">
            <p className="editorial-kicker">Opening spread</p>
            <div className="max-w-3xl space-y-6">
              <h1 className="font-display text-6xl leading-[0.88] tracking-[-0.055em] text-[var(--text-1)] sm:text-7xl lg:text-[5.4rem]">
                A private atlas of smoke, amber, lacquer, and lasting trail.
              </h1>
              <p className="max-w-2xl text-lg leading-9 text-[var(--text-2)] text-balance">
                Oud Atlas is an editorial catalog for people who remember the
                opening, listen for the heart, and stay with the dry-down.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <CTAButton href="/directory">Enter the directory</CTAButton>
              <CTAButton href="/brands" variant="secondary">
                For fragrance houses
              </CTAButton>
            </div>
          </div>

          <EditorialPanel className="min-h-[32rem] lg:min-h-[38rem]">
            <div className="flex h-full flex-col justify-between gap-10">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.34em] text-[var(--gold-2)]/80">
                  Featured composition
                </p>
                <div className="space-y-3">
                  <p className="text-sm uppercase tracking-[0.28em] text-[var(--text-3)]">
                    {fragrances[0].brand}
                  </p>
                  <h2 className="font-display text-5xl leading-none tracking-[-0.05em] text-[var(--text-1)]">
                    {fragrances[0].name}
                  </h2>
                  <p className="max-w-md text-base leading-8 text-[var(--text-2)]">
                    {fragrances[0].description}
                  </p>
                </div>
              </div>

              <div className="relative flex flex-1 items-center justify-center">
                <div className="absolute inset-x-0 bottom-8 h-16 rounded-full bg-black/45 blur-3xl" />
                <Image
                  src={fragrances[0].imageUrl}
                  alt={`${fragrances[0].name} bottle`}
                  width={420}
                  height={560}
                  priority
                  className="relative h-[24rem] w-auto object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.56)] sm:h-[28rem]"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <MetricBadge label="Launch" value={`${fragrances[0].launchYear}`} />
                <MetricBadge label="Rating" value={fragrances[0].ratingValue.toFixed(2)} />
                <MetricBadge label="Notes" value={`${fragrances[0].notes.length}`} />
              </div>
            </div>
          </EditorialPanel>
        </section>

        <section className="mt-24 space-y-10">
          <SectionHeader
            eyebrow="Featured compositions"
            title="A quiet first shelf."
            description="Each composition enters the atlas with context: the shape of the bottle, the architecture of the notes, and the feeling that remains after the last bright edges settle."
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {featured.map((fragrance, index) => (
              <FragranceCard
                key={fragrance.id}
                fragrance={fragrance}
                priority={index < 2}
              />
            ))}
          </div>
        </section>

        <section className="mt-24 grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          <EditorialPanel className="h-full">
            <SectionHeader
              eyebrow="Editorial mission"
              title="Less noise. More composition."
              description="The archive favors calm observation over hype. A fragrance is not reduced to notes alone; it is read through material, proportion, contrast, and the memory of its trail."
            />
          </EditorialPanel>

          <div className="grid gap-8 md:grid-cols-2">
            <EditorialPanel className="h-full">
              <p className="text-xs uppercase tracking-[0.34em] text-[var(--gold-2)]/80">
                Why this exists
              </p>
              <div className="mt-6 space-y-4">
                <h3 className="font-display text-4xl leading-none tracking-[-0.04em] text-[var(--text-1)]">
                  For collectors
                </h3>
                <p className="text-base leading-8 text-[var(--text-2)]">
                  To keep the bottle, the mood, and the dry-down in the same
                  room. The atlas is built for comparison, reflection, and the
                  pleasure of revisiting great work slowly.
                </p>
              </div>
            </EditorialPanel>

            <EditorialPanel className="h-full">
              <p className="text-xs uppercase tracking-[0.34em] text-[var(--gold-2)]/80">
                For houses
              </p>
              <div className="mt-6 space-y-4">
                <h3 className="font-display text-4xl leading-none tracking-[-0.04em] text-[var(--text-1)]">
                  For fragrance houses
                </h3>
                <p className="text-base leading-8 text-[var(--text-2)]">
                  To launch within an editorial frame that protects nuance:
                  bottle design, composition language, and narrative context,
                  rendered with restraint rather than marketplace noise.
                </p>
              </div>
            </EditorialPanel>
          </div>
        </section>

        <section className="mt-24 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <EditorialPanel>
            <blockquote className="space-y-6">
              <p className="text-xs uppercase tracking-[0.34em] text-[var(--gold-2)]/80">
                Collector note
              </p>
              <p className="font-display text-4xl leading-tight tracking-[-0.04em] text-[var(--text-1)] sm:text-5xl">
                “The best bottles leave two traces: one on the skin, one in the
                room after you have gone.”
              </p>
            </blockquote>
          </EditorialPanel>

          <div className="flex flex-col justify-between gap-6 rounded-[32px] border border-[var(--line)] bg-[rgba(11,10,9,0.7)] p-6 sm:p-8">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.34em] text-[var(--text-3)]">
                Closing note
              </p>
              <p className="max-w-lg font-display text-4xl leading-none tracking-[-0.04em] text-[var(--text-1)]">
                Built for the hush after the atomizer.
              </p>
              <p className="text-base leading-8 text-[var(--text-2)]">
                Browse the full archive, step into the Salon, or present a house
                launch within a setting that feels composed from the first fold.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <CTAButton href="/forum" variant="secondary">
                Enter the salon
              </CTAButton>
              <CTAButton href="/directory" variant="ghost">
                Read the archive
              </CTAButton>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
