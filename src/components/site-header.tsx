import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { buttonVariants } from "@/components/ui/button";
import { ContactButton } from "@/components/contact-button";
import { MobileNav } from "@/components/mobile-nav";
import { getCategories } from "@/lib/data";
import { navLinks } from "@/lib/nav";

export async function SiteHeader() {
  const categories = await getCategories();
  return (
    <header className="sticky top-0 z-50 border-b border-carbon-800/80 bg-carbon-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="SN Production  Start">
          <Image
            src="/logo/app_logos/logo_white_trim.png"
            alt="SN Production"
            width={183}
            height={146}
            priority
            className="h-16 w-auto object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.href} className="group relative">
                <Link
                  href={link.href}
                  className="flex items-center gap-1 font-display text-xs font-medium uppercase tracking-[0.18em] text-ash-400 transition-colors hover:text-ash-200"
                >
                  {link.label}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="h-3.5 w-3.5 transition-transform group-hover:rotate-180"
                  >
                    <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>

                {/* Mega-menu  pt-3 bridges the hover gap to the panel. */}
                <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
                  <div className="w-[34rem] rounded-xl border border-carbon-700 bg-carbon-900 p-5 shadow-2xl shadow-black/50">
                    <div className="grid grid-cols-2 gap-x-6 gap-y-5">
                      {categories.map((category) => (
                        <div key={category.slug}>
                          <Link
                            href={`/${category.slug}`}
                            className="text-sm font-semibold text-ash-200 transition-colors hover:text-accent"
                          >
                            {category.name}
                          </Link>
                          <ul className="mt-2 space-y-1.5">
                            {category.subcategories.map((sub) => (
                              <li key={sub.slug}>
                                <Link
                                  href={`/${category.slug}/${sub.slug}`}
                                  className="text-sm text-ash-400 transition-colors hover:text-ash-200"
                                >
                                  {sub.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <Link
                      href="/portfolio"
                      className="mt-5 block border-t border-carbon-800 pt-4 text-sm font-medium text-accent transition-colors hover:text-accent-soft"
                    >
                      Gesamtes Portfolio ansehen →
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="font-display text-xs font-medium uppercase tracking-[0.18em] text-ash-400 transition-colors hover:text-ash-200"
              >
                {link.label}
              </Link>
            ),
          )}
          <ContactButton className="font-display text-xs font-medium uppercase tracking-[0.18em] text-ash-400 transition-colors hover:text-ash-200">
            Kontakt
          </ContactButton>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/admin"
            className={cn(
              buttonVariants({ variant: "secondary", size: "sm" }),
              "hidden font-display text-xs uppercase tracking-[0.18em] md:inline-flex",
            )}
          >
            Admin
          </Link>
          <MobileNav categories={categories} />
        </div>
      </div>
    </header>
  );
}
