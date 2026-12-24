import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "inverse";
export type ButtonSize = "md" | "sm";

interface ButtonClassOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

const BASE =
  "inline-flex items-center justify-center rounded-md text-sm font-semibold transition-colors";

const SIZE: Record<ButtonSize, string> = {
  md: "min-h-12 gap-3 px-5 py-3",
  sm: "min-h-10 gap-2 px-4 py-2",
};

const VARIANT: Record<ButtonVariant, string> = {
  primary: "bg-brand text-paper hover:bg-ink",
  secondary: "border border-hair bg-paper text-ink hover:border-ink hover:bg-g50",
  // On an ink panel the primary hover (ink) would disappear into the panel.
  inverse: "bg-paper text-ink hover:bg-brand hover:text-paper",
};

/** One look for every button, whether it navigates (ButtonLink) or submits. */
export function buttonClass({
  variant = "primary",
  size = "md",
  className,
}: ButtonClassOptions = {}): string {
  return cn(BASE, SIZE[size], VARIANT[variant], className);
}
