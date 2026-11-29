import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { Button } from "../../../components/ui/button";

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ComponentProps<typeof Button>["variant"];
};

/** A link that looks like a button. Large touch target on every screen. */
export function ActionLink({
  href,
  children,
  variant = "default",
}: ActionLinkProps) {
  return (
    <Button asChild variant={variant} className="h-11 px-5 text-sm">
      <Link href={href}>{children}</Link>
    </Button>
  );
}
