import Link from "next/link";

import { JiggashaLogo } from "../brand/jiggasha-logo";
import { PageContainer } from "../shared/page-container";
import { Separator } from "../ui/separator";
import { NAV_LINKS, type NavLink } from "./nav-links";

const PRODUCT_LINKS: readonly NavLink[] = [
  { label: "Home", href: "/" },
  ...NAV_LINKS,
];

const ACCOUNT_LINKS: readonly NavLink[] = [
  { label: "Study workspace", href: "/dashboard" },
  { label: "Log in", href: "/login" },
  { label: "Create account", href: "/register" },
  { label: "Forgot password", href: "/forgot-password" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly NavLink[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="text-sm font-medium text-foreground">{title}</h2>
      <ul className="mt-3 space-y-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-block rounded-md py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Marketing footer: stacks on mobile, three columns from `md`. */
export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <PageContainer className="py-10 md:py-12">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.5fr)_repeat(2,minmax(0,1fr))]">
          <div className="min-w-0">
            <JiggashaLogo />
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              An AI study assistant that answers only from your own notes and
              shows where each answer came from.
            </p>
          </div>
          <FooterColumn title="Product" links={PRODUCT_LINKS} />
          <FooterColumn title="Account" links={ACCOUNT_LINKS} />
        </div>

        <Separator className="my-8" />

        <p className="text-sm text-muted-foreground">
          Uploaded notes are sent to third-party AI services for processing.
        </p>
        <p className="mt-2 text-xs text-subtle-foreground">© Jiggasha</p>
      </PageContainer>
    </footer>
  );
}
