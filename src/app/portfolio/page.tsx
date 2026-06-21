import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { CategoryCard } from "@/components/category-card";
import { countMedia, getCategories } from "@/lib/data";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Alle Kollektionen: Events & Aftermovies, Fotoshootings für Privat & Business und Content für Unternehmen.",
};

export default async function PortfolioPage() {
  const categories = await getCategories();
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <Breadcrumb items={[{ label: "Start", href: "/" }, { label: "Portfolio" }]} />

      <header className="mt-8 mb-16">
        <p className="label">Portfolio</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          Alle Arbeiten
        </h1>
        <p className="mt-4 max-w-2xl text-ash-300">
          Alle Kollektionen, nach Leistung sortiert.
        </p>
      </header>

      <div className="space-y-20">
        {categories.map((category, i) => (
          <section key={category.slug} className="scroll-mt-20" id={category.slug}>
            <div className="mb-6 flex items-end justify-between border-b border-carbon-800 pb-4">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-sm tabular-nums text-ash-400">
                  0{i + 1}
                </span>
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight text-white">
                    {category.name}
                  </h2>
                  {category.description && (
                    <p className="mt-1 text-sm text-ash-400">
                      {category.description}
                    </p>
                  )}
                </div>
              </div>
              <Link
                href={`/${category.slug}`}
                className="shrink-0 text-[0.7rem] uppercase tracking-[0.18em] text-ash-400 transition-colors hover:text-ash-200"
              >
                {category.subcategories.length} Kollektionen
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {category.subcategories.map((sub) => (
                <CategoryCard
                  key={sub.slug}
                  href={`/${category.slug}/${sub.slug}`}
                  name={sub.name}
                  description={sub.description}
                  coverUrl={sub.coverUrl}
                  meta={`${sub.media.length} Dateien`}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
