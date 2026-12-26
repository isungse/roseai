import { getImageProps } from "next/image";

import { cn } from "@/lib/utils";
import { pictureOf, type PictureKey } from "@/lib/works/pictures";

interface ScreenPictureProps {
  name: PictureKey;
  alt: string;
  /** Width the picture takes from `md` up. */
  sizes: string;
  /** Width it takes on a phone. */
  phoneSizes?: string;
  /** The picture a page opens with. */
  priority?: boolean;
  className?: string;
}

// A phone gets the product's own phone screen, not the PC screen made small (design-system.md 「제품 화면 표시」).
// The browser loads one of the two, and both carry their real dimensions, so nothing moves when they arrive.
export function ScreenPicture({
  name,
  alt,
  sizes,
  phoneSizes = "100vw",
  priority = false,
  className,
}: ScreenPictureProps) {
  const { pc, phone } = pictureOf(name);
  const common = {
    alt,
    loading: priority ? "eager" : "lazy",
    fetchPriority: priority ? "high" : undefined,
  } as const;
  const { props: wide } = getImageProps({ ...common, src: pc, sizes });
  const { props: base } = phone
    ? getImageProps({ ...common, src: phone, sizes: phoneSizes })
    : { props: wide };

  return (
    <picture>
      {phone && (
        <source
          media="(min-width: 768px)"
          srcSet={wide.srcSet}
          sizes={sizes}
          width={pc.width}
          height={pc.height}
        />
      )}
      <img {...base} alt={alt} className={cn("block h-auto w-full", className)} />
    </picture>
  );
}
