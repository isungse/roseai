"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface NavLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

// Only the current page is the browser's business: the header stays on the
// server and styles the link with `aria-[current=page]:` variants.
export function NavLink({ href, children, className }: NavLinkProps) {
  const on = usePathname() === href;
  return (
    <Link href={href} aria-current={on ? "page" : undefined} className={className}>
      {children}
    </Link>
  );
}
