export interface NavLink {
  href: string;
  label: string;
  /** Whether this entry expands into the portfolio categories. */
  dropdown?: boolean;
}

// "Kontakt" is no longer a page — it opens the contact modal (ContactButton).
export const navLinks: NavLink[] = [
  { href: "/", label: "Start" },
  { href: "/portfolio", label: "Portfolio", dropdown: true },
  { href: "/ueber-mich", label: "Über mich" },
];
