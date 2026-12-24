import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  /** Only where the title alone does not say what the section holds. */
  eyebrow?: string;
  lead?: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, lead, className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow && <p className="mb-3 text-body font-semibold text-copy">{eyebrow}</p>}
      <h2 className="whitespace-pre-line text-balance text-h2 font-bold tracking-tight md:text-section">
        {title}
      </h2>
      {lead && <p className="mt-4 text-pretty text-body text-copy md:text-body-lg">{lead}</p>}
    </div>
  );
}
