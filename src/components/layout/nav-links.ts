export type NavLink = {
  label: string;
  href: string;
};

/** The three marketing pages. Each one has its own route. */
export const NAV_LINKS: readonly NavLink[] = [
  { label: "Features", href: "/features" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Trust", href: "/trust" },
];
