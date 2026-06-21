"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { navLinks } from "@/lib/nav";
import type { Category } from "@/lib/types";
import { buttonVariants } from "@/components/ui/button";
import { ContactButton } from "@/components/contact-button";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "@/components/ui/icons";

export function MobileNav({ categories }: { categories: Category[] }) {
  const [open, setOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const pathname = usePathname();

  // Close the drawer whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock background scroll + close on Escape while open.
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Menü öffnen"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="flex h-9 w-9 items-center justify-center rounded-md text-ash-200 transition-colors hover:bg-carbon-800"
      >
        <MenuIcon className="h-5 w-5" />
      </button>

      {/* Overlay */}
      <div
        aria-hidden={!open}
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 z-[90] bg-carbon-950/70 backdrop-blur-sm transition-opacity duration-200",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {/* Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        className={cn(
          "fixed inset-y-0 right-0 z-[91] flex w-[82%] max-w-sm flex-col border-l border-carbon-800 bg-carbon-900 shadow-2xl transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex h-20 items-center justify-between border-b border-carbon-800 px-5">
          <Image
            src="/logo/app_logos/logo_white_trim.png"
            alt="SN Production"
            width={163}
            height={130}
            className="h-14 w-auto object-contain"
          />
          <button
            type="button"
            aria-label="Menü schließen"
            onClick={() => setOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-md text-ash-200 transition-colors hover:bg-carbon-800"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.href}>
                <div className="flex items-center">
                  <Link
                    href={link.href}
                    className="flex-1 rounded-md px-3 py-3 font-display text-sm font-medium uppercase tracking-[0.18em] text-ash-200 transition-colors hover:bg-carbon-800"
                  >
                    {link.label}
                  </Link>
                  <button
                    type="button"
                    aria-label="Kategorien anzeigen"
                    aria-expanded={portfolioOpen}
                    onClick={() => setPortfolioOpen((v) => !v)}
                    className="flex h-10 w-10 items-center justify-center rounded-md text-ash-400 transition-colors hover:bg-carbon-800 hover:text-ash-200"
                  >
                    <ChevronDownIcon
                      className={cn(
                        "h-4 w-4 transition-transform",
                        portfolioOpen && "rotate-180",
                      )}
                    />
                  </button>
                </div>

                {/* Accordion: categories + subcategories */}
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-300",
                    portfolioOpen ? "max-h-[36rem]" : "max-h-0",
                  )}
                >
                  <div className="space-y-4 border-l border-carbon-800 pb-2 pl-4 pt-1">
                    {categories.map((category) => (
                      <div key={category.slug}>
                        <Link
                          href={`/${category.slug}`}
                          className="block px-3 py-1.5 text-sm font-semibold text-ash-200 transition-colors hover:text-accent"
                        >
                          {category.name}
                        </Link>
                        <ul>
                          {category.subcategories.map((sub) => (
                            <li key={sub.slug}>
                              <Link
                                href={`/${category.slug}/${sub.slug}`}
                                className="block rounded-md px-3 py-1.5 text-sm text-ash-400 transition-colors hover:bg-carbon-800 hover:text-ash-200"
                              >
                                {sub.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-md px-3 py-3 font-display text-sm font-medium uppercase tracking-[0.18em] text-ash-200 transition-colors hover:bg-carbon-800"
              >
                {link.label}
              </Link>
            ),
          )}
          <ContactButton className="block w-full rounded-md px-3 py-3 text-left font-display text-sm font-medium uppercase tracking-[0.18em] text-ash-200 transition-colors hover:bg-carbon-800">
            Kontakt
          </ContactButton>
        </nav>

        <div className="border-t border-carbon-800 p-4">
          <Link
            href="/admin"
            className={buttonVariants({ variant: "secondary", className: "w-full" })}
          >
            Admin
          </Link>
        </div>
      </div>
    </div>
  );
}
