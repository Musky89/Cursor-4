import { EditorialPanel } from "@/components/editorial-panel";
import { MetricBadge } from "@/components/metric-badge";
import { SectionHeader } from "@/components/section-header";

const rooms = [
  {
    name: "First Mist",
    description:
      "Openings, sparkle, lift, and the volatile moments that vanish before the room can agree on them.",
    threads: 48,
    pace: "Active now",
  },
  {
    name: "The Heart Room",
    description:
      "Composition, balance, florals, woods, spices, and the slow mid-section where character becomes clear.",
    threads: 72,
    pace: "Steady discussion",
  },
  {
    name: "Dry-Down Ledger",
    description:
      "Longevity, texture, skin chemistry, trail, and the accords that stay after everything bright has faded.",
    threads: 54,
    pace: "Measured pace",
  },
  {
    name: "House Correspondence",
    description:
      "Launch notes, creative direction, bottle studies, and what makes a house instantly legible to collectors.",
    threads: 29,
    pace: "New dispatches",
  },
];

export default function ForumPage() {
  return (
    <div className="pb-24 pt-10 sm:pb-28 sm:pt-14">
      <div className="page-shell">
        <section className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <EditorialPanel>
            <div className="space-y-6">
              <p className="editorial-kicker">Salon</p>
              <h1 className="font-display text-6xl leading-[0.9] tracking-[-0.055em] text-[var(--text-1)] sm:text-7xl">
                Conversations held in low light.
              </h1>
              <p className="max-w-xl text-lg leading-9 text-[var(--text-2)]">
                The Salon favors considered fragrance talk: less ranking, more
                language. Rooms are arranged by atmosphere and wearing
                experience, not utility alone.
              </p>
            </div>
          </EditorialPanel>

          <div className="grid gap-4 sm:grid-cols-3">
            <MetricBadge label="Rooms" value="04" />
            <MetricBadge label="Open threads" value="203" />
            <MetricBadge label="Tone" value="Measured" />
          </div>
        </section>

        <section className="mt-20 space-y-10">
          <SectionHeader
            eyebrow="Conversations"
            title="Each room keeps a different mood."
            description="Fragrance talk changes with context. Some subjects ask for quick impressions. Others need slow language, comparison, and a little silence between replies."
          />

          <div className="grid gap-6 lg:grid-cols-2">
            {rooms.map((room) => (
              <EditorialPanel key={room.name} className="h-full">
                <div className="flex h-full flex-col gap-6">
                  <div className="space-y-4">
                    <p className="text-xs uppercase tracking-[0.34em] text-[var(--gold-2)]/80">
                      {room.pace}
                    </p>
                    <h2 className="font-display text-4xl leading-none tracking-[-0.04em] text-[var(--text-1)]">
                      {room.name}
                    </h2>
                    <p className="text-base leading-8 text-[var(--text-2)]">
                      {room.description}
                    </p>
                  </div>
                  <div className="mt-auto flex items-center justify-between border-t border-[var(--line)] pt-4 text-sm uppercase tracking-[0.24em] text-[var(--text-3)]">
                    <span>{room.threads} threads</span>
                    <span>Enter room</span>
                  </div>
                </div>
              </EditorialPanel>
            ))}
          </div>
        </section>

        <section className="mt-24">
          <EditorialPanel className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeader
              eyebrow="Discussion quality"
              title="Why the Salon stays quiet."
              description="Threads are framed around composition, wear, and context. The point is not volume; it is better language and more useful disagreement."
            />
            <div className="grid gap-5 sm:grid-cols-3">
              <div className="rounded-[24px] border border-[var(--line)] bg-[rgba(11,10,9,0.58)] p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold-2)]/80">
                  Substance
                </p>
                <p className="mt-4 text-sm leading-7 text-[var(--text-2)]">
                  We reward detail: note evolution, texture, performance, and
                  setting.
                </p>
              </div>
              <div className="rounded-[24px] border border-[var(--line)] bg-[rgba(11,10,9,0.58)] p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold-2)]/80">
                  Precision
                </p>
                <p className="mt-4 text-sm leading-7 text-[var(--text-2)]">
                  Collector language matters. So does restraint when the nose is
                  still uncertain.
                </p>
              </div>
              <div className="rounded-[24px] border border-[var(--line)] bg-[rgba(11,10,9,0.58)] p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold-2)]/80">
                  Civility
                </p>
                <p className="mt-4 text-sm leading-7 text-[var(--text-2)]">
                  Strong disagreement is welcome; flat hype, pile-ons, and lazy
                  dismissal are not.
                </p>
              </div>
            </div>
          </EditorialPanel>
        </section>
      </div>
    </div>
  );
}
