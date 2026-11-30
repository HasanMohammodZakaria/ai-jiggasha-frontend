type AnchorNavProps = {
  links: { label: string; href: string }[];
};

export function AnchorNav({ links }: AnchorNavProps) {
  return (
    <nav
      aria-label="On this page"
      className="flex flex-wrap justify-center gap-2 pt-4"
    >
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="inline-flex min-h-9 items-center rounded-full border border-border bg-surface px-3.5 text-sm text-muted-foreground hover:bg-surface-hover hover:text-foreground"
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
