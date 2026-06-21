import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { CategoryCard } from "@/components/category-card";
import { getCategories, getCategory } from "@/lib/data";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const data = await getCategory(category);
  return { title: data ? data.name : "Nicht gefunden" };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const data = await getCategory(category);
  if (!data) notFound();

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <Breadcrumb
        items={[{ label: "Start", href: "/" }, { label: data.name }]}
      />

      <header className="mt-8 mb-12">
        <p className="label">Leistung</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          {data.name}
        </h1>
        {data.description && (
          <p className="mt-4 max-w-2xl text-ash-300">{data.description}</p>
        )}
      </header>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.subcategories.map((sub) => (
          <CategoryCard
            key={sub.slug}
            href={`/${data.slug}/${sub.slug}`}
            name={sub.name}
            description={sub.description}
            coverUrl={sub.coverUrl}
            meta={`${sub.media.length} Dateien`}
          />
        ))}
      </div>
    </div>
  );
}
