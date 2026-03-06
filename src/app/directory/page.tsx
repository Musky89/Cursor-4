import { EditorialPanel } from "@/components/editorial-panel";
import { FragranceCard } from "@/components/fragrance-card";
import { SectionHeader } from "@/components/section-header";
import { fragrances, getBrands } from "@/lib/fragrances";

type DirectoryPageProps = {
  searchParams?: Promise<{
    q?: string;
    brand?: string;
  }>;
};

export default async function DirectoryPage({
  searchParams,
}: DirectoryPageProps) {
  const params = (await searchParams) ?? {};
  const query = (params.q ?? "").trim().toLowerCase();
  const brand = (params.brand ?? "").trim();

  const filtered = fragrances.filter((fragrance) => {
    const matchesQuery =
      query.length === 0 ||
      fragrance.name.toLowerCase().includes(query) ||
      fragrance.brand.toLowerCase().includes(query) ||
      fragrance.notes.some((note) => note.toLowerCase().includes(query));

    const matchesBrand = brand.length === 0 || fragrance.brand === brand;

    return matchesQuery && matchesBrand;
  });

  const brands = getBrands();

  return (
    <div className="pb-24 pt-10 sm:pb-28 sm:pt-14">
      <div className="page-shell">
        <section className="space-y-10">
          <SectionHeader
            eyebrow="Directory"
            title="A curated archive of composition and trail."
            description="Search quietly. Filter by house. Move through the catalog as you would a collector's cabinet rather than a marketplace shelf."
          />

          <EditorialPanel className="p-4 sm:p-5">
            <form className="grid gap-4 md:grid-cols-[1fr_16rem_auto]">
              <label className="block">
                <span className="sr-only">Search fragrances</span>
                <input
                  type="search"
                  name="q"
                  defaultValue={params.q}
                  placeholder="Search by composition, house, or note"
                  className="quiet-input"
                />
              </label>
              <label className="block">
                <span className="sr-only">Filter by brand</span>
                <select
                  name="brand"
                  defaultValue={brand}
                  className="quiet-select"
                >
                  <option value="">All houses</option>
                  {brands.map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full border border-[color:rgba(214,176,106,0.35)] bg-[rgba(214,176,106,0.12)] px-6 py-3 text-sm uppercase tracking-[0.28em] text-[var(--text-1)] transition duration-300 hover:scale-[1.03] hover:border-[var(--gold-1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-1)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-900)]"
              >
                Filter
              </button>
            </form>
          </EditorialPanel>
        </section>

        <section className="mt-12">
          {filtered.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {filtered.map((fragrance, index) => (
                <FragranceCard
                  key={fragrance.id}
                  fragrance={fragrance}
                  priority={index < 2}
                />
              ))}
            </div>
          ) : (
            <EditorialPanel className="px-8 py-12">
              <div className="max-w-2xl space-y-5">
                <p className="text-xs uppercase tracking-[0.34em] text-[var(--gold-2)]/80">
                  Empty shelf
                </p>
                <h2 className="font-display text-4xl leading-none tracking-[-0.04em] text-[var(--text-1)]">
                  Nothing answered that search.
                </h2>
                <p className="text-base leading-8 text-[var(--text-2)]">
                  Try another note, a different house, or a wider phrase. Some
                  compositions reveal themselves only when you step back from the
                  first impulse.
                </p>
              </div>
            </EditorialPanel>
          )}
        </section>
      </div>
    </div>
  );
}
