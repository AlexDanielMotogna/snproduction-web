import Link from "next/link";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav className="flex flex-wrap items-center gap-1.5 text-sm text-ash-400">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {item.href ? (
            <Link
              href={item.href}
              className="transition-colors hover:text-ash-200"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-ash-200">{item.label}</span>
          )}
          {i < items.length - 1 && <span className="text-carbon-600">/</span>}
        </span>
      ))}
    </nav>
  );
}
