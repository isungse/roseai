import Link from "next/link";
import type { ReactNode } from "react";

import { buttonClass, type ButtonSize, type ButtonVariant } from "./buttonStyles";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
}: ButtonLinkProps) {
  return (
    <Link href={href} className={buttonClass({ variant, size, className })}>
      <span>{children}</span>
      <span aria-hidden="true">→</span>
    </Link>
  );
}
