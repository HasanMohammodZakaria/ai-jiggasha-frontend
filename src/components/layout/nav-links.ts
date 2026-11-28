export type NavLink = {
  label: string;
  href: string;
};

/** Anchor links on the landing page. They use "/#id" so they also work from other pages. */
export const NAV_LINKS: readonly NavLink[] = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Trust", href: "/#trust" },
];
