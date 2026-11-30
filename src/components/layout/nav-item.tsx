"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "../../lib/utils";
import type { NavLink } from "./nav-links";

type NavItemProps = {
  link: NavLink;
  className?: string;
  activeClassName?: string;
  inactiveClassName?: string;
  onClick?: () => void;
};

/** A link that knows whether it points at the current page and marks it with aria-current. */
export function NavItem({
  link,
  className,
  activeClassName,
  inactiveClassName,
  onClick,
}: NavItemProps) {
  const pathname = usePathname();
  const active = pathname === link.href || pathname.startsWith(`${link.href}/`);

  return (
    <Link
      href={link.href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(className, active ? activeClassName : inactiveClassName)}
    >
      {link.label}
    </Link>
  );
}
