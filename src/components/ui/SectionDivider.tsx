import Image from "next/image";

/**
 * Decorative divider between major sections — the botanical line-heart-line
 * WebP from decor/, blended into the base background. The image carries a
 * lot of empty watercolor padding, so it is shown through a fixed-height
 * window to stay compact.
 */
export function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="flex h-20 items-center justify-center overflow-hidden md:h-24"
    >
      <Image
        src="/images/decor/botanical-divider.webp"
        alt=""
        width={460}
        height={282}
        className="max-w-none mix-blend-multiply"
      />
    </div>
  );
}
