"use client";

import { useEffect, useState } from "react";
import { Mail, Phone, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { CONTACT } from "@/lib/contact";
import { WhatsAppIcon } from "@/components/ui/icons";

/**
 * Renders a trigger (button) that opens a contact modal with 3 actions:
 * Anrufen · WhatsApp · E-Mail. WhatsApp is the primary channel.
 *
 * Use anywhere a "Kontakt" action is needed — pass className/children to
 * style the trigger like a button, nav link, or full card.
 */
export function ContactButton({
  className,
  children = "Kontakt",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        {children}
      </button>
      {open && <ContactModal onClose={() => setOpen(false)} />}
    </>
  );
}

function ContactModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Kontakt"
      onClick={onClose}
      className="fixed inset-0 z-[200] flex items-end justify-center bg-carbon-950/80 p-4 backdrop-blur-sm sm:items-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-fade-up w-full max-w-md rounded-2xl border border-carbon-700 bg-carbon-900 p-6 shadow-2xl shadow-black/60 sm:p-8"
      >
        <div className="mb-6 flex items-start justify-between">
          <div>
            <p className="label">Kontakt</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-white">
              Schreib oder ruf uns an
            </h2>
          </div>
          <button
            type="button"
            aria-label="Schließen"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-md text-ash-400 transition-colors hover:bg-carbon-800 hover:text-ash-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3">
          <Option
            href={CONTACT.whatsapp}
            external
            icon={<WhatsAppIcon className="h-5 w-5" />}
            title="WhatsApp"
            subtitle={CONTACT.phoneDisplay}
            featured
          />
          <Option
            href={`tel:${CONTACT.tel}`}
            icon={<Phone className="h-5 w-5" strokeWidth={1.75} />}
            title="Anrufen"
            subtitle={CONTACT.phoneDisplay}
          />
          <Option
            href={`mailto:${CONTACT.email}`}
            icon={<Mail className="h-5 w-5" strokeWidth={1.75} />}
            title="E-Mail"
            subtitle={CONTACT.email}
          />
        </div>
      </div>
    </div>
  );
}

function Option({
  href,
  external,
  icon,
  title,
  subtitle,
  featured,
}: {
  href: string;
  external?: boolean;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  featured?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group flex items-center gap-4 rounded-xl border p-4 transition-all duration-300",
        featured
          ? "border-transparent bg-ash-200 text-carbon-950 hover:bg-white"
          : "border-carbon-700 text-ash-200 hover:border-ash-300 hover:bg-carbon-850",
      )}
    >
      <span
        className={cn(
          "flex h-11 w-11 shrink-0 items-center justify-center rounded-lg",
          featured ? "bg-carbon-950/10 text-carbon-950" : "bg-carbon-800 text-ash-200",
        )}
      >
        {icon}
      </span>
      <span className="flex-1">
        <span className="block font-display text-base font-semibold">{title}</span>
        <span
          className={cn(
            "block text-sm",
            featured ? "text-carbon-950/70" : "text-ash-400",
          )}
        >
          {subtitle}
        </span>
      </span>
    </a>
  );
}
