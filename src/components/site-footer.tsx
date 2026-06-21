import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { BackToTop } from "@/components/back-to-top";
import { ContactButton } from "@/components/contact-button";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { getCategories } from "@/lib/data";
import { CONTACT } from "@/lib/contact";

const pages = [
  { href: "/", label: "Start" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/ueber-mich", label: "Über mich" },
];

const EMAIL = CONTACT.email;
const INSTAGRAM = CONTACT.instagram;

export async function SiteFooter() {
  const categories = await getCategories();
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-32 border-t border-carbon-800 bg-carbon-950">
      {/* ── Closing statement / CTA ─────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="label">Kontakt</p>
        <div className="mt-6 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-3xl text-balance text-4xl font-semibold leading-[0.95] tracking-tight text-white sm:text-6xl">
            Halten wir deinen
            <br />
            Moment fest.
          </h2>

          <ContactButton className="group inline-flex items-center gap-4 self-start lg:self-auto">
            <span className="font-display text-sm font-medium uppercase tracking-[0.18em] text-ash-200">
              Projekt anfragen
            </span>
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-carbon-700 text-ash-200 transition-all duration-300 group-hover:border-ash-200 group-hover:bg-ash-200 group-hover:text-carbon-950">
              <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
            </span>
          </ContactButton>
        </div>
      </div>

      {/* ── Columns ─────────────────────────────────────────────── */}
      <div className="border-t border-carbon-800">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Image
              src="/logo/app_logos/logo_white_trim.png"
              alt="SN Production"
              width={200}
              height={159}
              className="h-16 w-auto object-contain"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ash-400">
              Fotografie & Videografie aus Österreich. Wir halten jeden Moment
              fest  und machen ihn erlebbar.
            </p>
            <div className="mt-6 flex gap-3">
              <SocialLink href={INSTAGRAM} label="Instagram">
                <InstagramIcon className="h-4 w-4" strokeWidth={1.75} />
              </SocialLink>
              <SocialLink href={`mailto:${EMAIL}`} label="E-Mail">
                <Mail className="h-4 w-4" strokeWidth={1.75} />
              </SocialLink>
            </div>
          </div>

          {/* Navigation */}
          <FooterColumn title="Seiten" className="lg:col-span-2">
            {pages.map((p) => (
              <FooterLink key={p.href} href={p.href}>
                {p.label}
              </FooterLink>
            ))}
          </FooterColumn>

          {/* Leistungen */}
          <FooterColumn title="Leistungen" className="lg:col-span-2">
            {categories.map((c) => (
              <FooterLink key={c.slug} href={`/${c.slug}`}>
                {c.name}
              </FooterLink>
            ))}
          </FooterColumn>

          {/* Kontakt */}
          <FooterColumn title="Kontakt" className="lg:col-span-3">
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-ash-300 transition-colors hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href={`tel:${CONTACT.tel}`}
              className="inline-flex items-center gap-2 text-sm text-ash-300 transition-colors hover:text-white"
            >
              <Phone className="h-4 w-4" strokeWidth={1.75} />
              {CONTACT.phoneDisplay}
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="text-sm text-ash-300 transition-colors hover:text-white"
            >
              {EMAIL}
            </a>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-ash-300 transition-colors hover:text-white"
            >
              @sn.production
            </a>
            <span className="text-sm text-ash-400">Österreich</span>
          </FooterColumn>
        </div>
      </div>

      {/* ── Oversized wordmark signature ────────────────────────── */}
      <div className="overflow-hidden border-t border-carbon-800">
        <p
          aria-hidden
          className="select-none whitespace-nowrap pt-8 text-center font-display text-[23vw] font-bold leading-[0.8] tracking-tighter text-carbon-850"
        >
          SN PRODUCTION
        </p>
      </div>

      {/* ── Legal bar ───────────────────────────────────────────── */}
      <div className="border-t border-carbon-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-ash-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {year} SN Production. Alle Rechte vorbehalten.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/impressum" className="transition-colors hover:text-ash-200">
              Impressum
            </Link>
            <Link href="/datenschutz" className="transition-colors hover:text-ash-200">
              Datenschutz
            </Link>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  className,
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <p className="label mb-4">{title}</p>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-ash-300 transition-colors hover:text-white"
      >
        {children}
      </Link>
    </li>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-carbon-700 text-ash-300 transition-all duration-300 hover:border-ash-200 hover:text-white"
    >
      {children}
    </a>
  );
}
