import Image from "next/image";

interface SectionHeadingProps {
  title: string;
  align?: "center" | "left";
  showOrnament?: boolean;
  level?: 2;
}

/** Uppercase serif section title with optional delicate line-heart-line ornament. */
export function SectionHeading({
  title,
  align = "center",
  showOrnament = true,
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <h2 className="font-serif text-xl uppercase tracking-[0.22em] text-pine sm:text-2xl md:text-3xl md:tracking-[0.24em]">
        {title}
      </h2>
      {showOrnament && (
        <div
          aria-hidden="true"
          className={`mt-2 flex items-center gap-2.5 sm:mt-2.5 ${
            align === "center" ? "justify-center" : "justify-start"
          }`}
        >
          <span
            className={`h-px bg-pine/30 ${
              align === "center" ? "w-10 sm:w-12 md:w-16" : "w-7 md:w-9"
            }`}
          />
          <Image
            src="/images/botanical-kit/accent-heart-leaf.webp"
            alt=""
            width={20}
            height={20}
            className="h-4 w-4 object-contain sm:h-5 sm:w-5"
          />
          <span
            className={`h-px bg-pine/30 ${
              align === "center" ? "w-10 sm:w-12 md:w-16" : "w-7 md:w-9"
            }`}
          />
        </div>
      )}
    </div>
  );
}
