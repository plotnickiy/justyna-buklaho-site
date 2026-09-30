interface SectionHeadingProps {
  title: string;
  align?: "center" | "left";
  level?: 2;
}

/** Uppercase serif section title. */
export function SectionHeading({ title, align = "center" }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <h2 className="font-serif text-[22px] uppercase tracking-[0.28em] text-pine md:text-[26px]">
        {title}
      </h2>
    </div>
  );
}
