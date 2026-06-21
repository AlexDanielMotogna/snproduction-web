import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Breadcrumb } from "@/components/breadcrumb";
import { GalleryView } from "@/components/gallery/gallery-view";
import { getCategories, getSubcategory } from "@/lib/data";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.flatMap((c) =>
    c.subcategories.map((s) => ({ category: c.slug, subcategory: s.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; subcategory: string }>;
}): Promise<Metadata> {
  const { category, subcategory } = await params;
  const data = await getSubcategory(category, subcategory);
  return { title: data ? data.subcategory.name : "Nicht gefunden" };
}

export default async function SubcategoryPage({
  params,
}: {
  params: Promise<{ category: string; subcategory: string }>;
}) {
  const { category, subcategory } = await params;
  const data = await getSubcategory(category, subcategory);
  if (!data) notFound();

  const { category: cat, subcategory: sub } = data;
  const photos = sub.media.filter((m) => m.type === "photo").length;
  const videos = sub.media.filter((m) => m.type === "video").length;

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <Breadcrumb
        items={[
          { label: "Start", href: "/" },
          { label: cat.name, href: `/${cat.slug}` },
          { label: sub.name },
        ]}
      />

      <header className="mt-8 mb-10">
        <p className="label">{cat.name}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          {sub.name}
        </h1>
        {sub.description && (
          <p className="mt-4 max-w-2xl text-ash-300">{sub.description}</p>
        )}
        <p className="mt-4 text-[0.7rem] uppercase tracking-[0.18em] text-ash-400">
          {photos} Fotos · {videos} Videos
        </p>
      </header>

      <GalleryView items={sub.media} />
    </div>
  );
}
