import Image from "next/image";

interface SectionDividerProps {
  variant?: "heart" | "umbel";
}

/**
 * Delicate horizontal section divider using the unified watercolor botanical kit.
 */
export function SectionDivider({ variant = "heart" }: SectionDividerProps) {
  const isUmbel = variant === "umbel";
  return (
    <div aria-hidden="true" className="flex items-center justify-center px-6 py-3">
      <Image
        src={isUmbel ? "/images/botanical-kit/divider-umbel.webp" : "/images/botanical-kit/divider-heart.webp"}
        alt=""
        width={isUmbel ? 1125 : 1129}
        height={isUmbel ? 209 : 118}
        className="pointer-events-none h-7 w-auto max-w-2xl select-none object-contain opacity-90 md:h-9"
      />
    </div>
  );
}
