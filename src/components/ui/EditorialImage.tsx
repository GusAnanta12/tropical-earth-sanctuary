import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

interface EditorialImageProps extends Omit<ImageProps, "fill" | "className"> {
  aspectClassName?: string;
  containerClassName?: string;
  imageClassName?: string;
  interactive?: boolean;
}

/**
 * Komponen gambar terpusat dengan animasi hover editorial yang selaras
 * (zoom halus + lapisan gelap hangat lembut) di seluruh situs.
 */
export function EditorialImage({
  aspectClassName = "aspect-[4/5]",
  containerClassName,
  imageClassName,
  interactive = true,
  alt,
  ...props
}: EditorialImageProps) {
  return (
    <div
      className={cn(
        "editorial-image-frame relative w-full overflow-hidden bg-surface-alt",
        interactive && "editorial-image-interactive",
        aspectClassName,
        containerClassName
      )}
    >
      <Image
        alt={alt}
        fill
        className={cn("editorial-image-media object-cover", imageClassName)}
        {...props}
      />
    </div>
  );
}