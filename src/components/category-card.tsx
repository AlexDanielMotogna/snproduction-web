import Image from "next/image";
import Link from "next/link";

interface CategoryCardProps {
  href: string;
  name: string;
  description?: string;
  coverUrl: string;
  /** e.g. "2 Kollektionen" or "14 Dateien". */
  meta?: string;
}

export function CategoryCard({
  href,
  name,
  description,
  coverUrl,
  meta,
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-carbon-850 shadow-xl shadow-black/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/60"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={coverUrl}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-carbon-950/30 to-transparent" />
      </div>

      {/* Glass: diagonal sheen + inner highlight + top light line */}
      <span className="glass-sheen pointer-events-none absolute inset-0" />
      <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/15 transition-colors duration-500 group-hover:ring-accent/40" />
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

      {/* Frosted glass info panel */}
      <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-carbon-950/40 p-5 backdrop-blur-md">
        <h3 className="text-lg font-semibold text-white">{name}</h3>
        {description && (
          <p className="mt-1 line-clamp-2 text-sm text-ash-300">{description}</p>
        )}
        {meta && (
          <p className="mt-3 text-[0.7rem] uppercase tracking-[0.18em] text-ash-400">
            {meta}
          </p>
        )}
      </div>
    </Link>
  );
}
