import Image from "next/image";

interface SectionHeadingProps {
  title: string;
  align?: "center" | "left";
  level?: 2;
}

/** Uppercase serif section title with the gold line–heart–line divider. */
export function SectionHeading({ title, align = "center" }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <h2 className="font-serif text-[22px] uppercase tracking-[0.28em] text-pine md:text-[26px]">
        {title}
      </h2>
      <div
        aria-hidden="true"
        className={`mt-4 flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}
      >
        <span className="h-px w-16 bg-gold/70" />
        <Image src="/redesign/icons/icon-heart.svg" alt="" width={15} height={14} />
        <span className="h-px w-16 bg-gold/70" />
      </div>
    </div>
  );
}
