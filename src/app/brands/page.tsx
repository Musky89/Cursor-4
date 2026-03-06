import { EditorialPanel } from "@/components/editorial-panel";
import { SectionHeader } from "@/components/section-header";

const packages = [
  {
    name: "Opening Note",
    rate: "$3,200",
    format: "Editorial profile",
    description:
      "A composed brand and fragrance introduction with bottle stills, composition language, and a private launch note written for collectors.",
    details: [
      "brand narrative study",
      "one hero composition",
      "editorial placement on the journal",
    ],
  },
  {
    name: "House Chapter",
    rate: "$6,800",
    format: "Launch feature",
    description:
      "For a release that needs more room: house story, two compositions, tailored layout treatment, and a Salon conversation prompt.",
    details: [
      "custom landing spread",
      "two fragrance profiles",
      "founder or perfumer quote treatment",
    ],
  },
  {
    name: "Atlas Residency",
    rate: "By arrangement",
    format: "Seasonal presence",
    description:
      "A longer editorial residence shaped around discovery, archival storytelling, and an evolving conversation with the house.",
    details: [
      "editorial program design",
      "launch sequencing",
      "collector-facing follow-through",
    ],
  },
];

const promises = [
  {
    title: "Art direction with restraint",
    copy:
      "Bottle, tone, and composition are treated with the composure expected by luxury houses rather than the urgency of sales creative.",
  },
  {
    title: "Precise fragrance language",
    copy:
      "We write from accord, movement, and texture. The work is sensual and exact, never padded with startup language or broad claims.",
  },
  {
    title: "Launches built for longevity",
    copy:
      "The result should still feel considered after the launch window closes: a lasting editorial object, not a campaign page that expires.",
  },
];

export default function BrandsPage() {
  return (
    <div className="pb-24 pt-10 sm:pb-28 sm:pt-14">
      <div className="page-shell">
        <section className="grid gap-8 lg:grid-cols-[1.04fr_0.96fr]">
          <EditorialPanel>
            <div className="space-y-6">
              <p className="editorial-kicker">For houses</p>
              <h1 className="font-display text-6xl leading-[0.9] tracking-[-0.055em] text-[var(--text-1)] sm:text-7xl">
                Launch fragrance with editorial gravity.
              </h1>
              <p className="max-w-2xl text-lg leading-9 text-[var(--text-2)]">
                Oud Atlas gives premium houses an atmosphere to launch into:
                dark, refined, and paced for collectors who read bottle, copy,
                and composition as one object.
              </p>
            </div>
          </EditorialPanel>

          <div className="rounded-[32px] border border-[var(--line)] bg-[rgba(11,10,9,0.7)] p-6 sm:p-8">
            <p className="text-xs uppercase tracking-[0.34em] text-[var(--gold-2)]/80">
              Who this suits
            </p>
            <div className="mt-6 space-y-5">
              <p className="font-display text-4xl leading-none tracking-[-0.04em] text-[var(--text-1)]">
                Houses with something to say beyond launch day.
              </p>
              <p className="text-base leading-8 text-[var(--text-2)]">
                Independent houses, heritage maisons, and creative teams who
                want their bottle, story, and composition language presented
                with restraint rather than retail friction.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-20 space-y-10">
          <SectionHeader
            eyebrow="Editorial packages"
            title="Shaped as bespoke commissions."
            description="These are not software tiers. Each package is a framing device for how a house enters the journal and how the work is held afterwards."
          />

          <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
            <EditorialPanel className="h-full">
              <div className="flex h-full flex-col gap-8">
                <div className="space-y-4">
                  <p className="text-xs uppercase tracking-[0.34em] text-[var(--gold-2)]/80">
                    {packages[0].format}
                  </p>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div className="space-y-2">
                      <h2 className="font-display text-5xl leading-none tracking-[-0.04em] text-[var(--text-1)]">
                        {packages[0].name}
                      </h2>
                      <p className="text-base leading-8 text-[var(--text-2)]">
                        {packages[0].description}
                      </p>
                    </div>
                    <p className="font-display text-3xl text-[var(--gold-2)]">
                      {packages[0].rate}
                    </p>
                  </div>
                </div>
                <ul className="grid gap-4 sm:grid-cols-3">
                  {packages[0].details.map((detail) => (
                    <li
                      key={detail}
                      className="rounded-[22px] border border-[var(--line)] bg-[rgba(11,10,9,0.58)] px-4 py-4 text-sm uppercase tracking-[0.2em] text-[var(--text-2)]"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </EditorialPanel>

            <div className="grid gap-6">
              {packages.slice(1).map((item) => (
                <EditorialPanel key={item.name} className="h-full">
                  <div className="space-y-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                      <div className="space-y-2">
                        <p className="text-xs uppercase tracking-[0.34em] text-[var(--gold-2)]/80">
                          {item.format}
                        </p>
                        <h2 className="font-display text-4xl leading-none tracking-[-0.04em] text-[var(--text-1)]">
                          {item.name}
                        </h2>
                      </div>
                      <p className="font-display text-3xl text-[var(--gold-2)]">
                        {item.rate}
                      </p>
                    </div>
                    <p className="text-base leading-8 text-[var(--text-2)]">
                      {item.description}
                    </p>
                    <ul className="space-y-2 text-sm leading-7 text-[var(--text-3)]">
                      {item.details.map((detail) => (
                        <li key={detail}>— {detail}</li>
                      ))}
                    </ul>
                  </div>
                </EditorialPanel>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-24">
          <EditorialPanel className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
            <SectionHeader
              eyebrow="Execution promise"
              title="What the work should feel like."
              description="Every deliverable is built to hold the house's tone intact. The aim is composure, not noise; texture, not clutter."
            />
            <div className="grid gap-5 sm:grid-cols-3">
              {promises.map((promise) => (
                <div
                  key={promise.title}
                  className="rounded-[24px] border border-[var(--line)] bg-[rgba(11,10,9,0.58)] p-5"
                >
                  <p className="font-display text-3xl leading-none tracking-[-0.03em] text-[var(--text-1)]">
                    {promise.title}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-[var(--text-2)]">
                    {promise.copy}
                  </p>
                </div>
              ))}
            </div>
          </EditorialPanel>
        </section>
      </div>
    </div>
  );
}
