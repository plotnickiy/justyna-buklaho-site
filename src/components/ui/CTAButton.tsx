import Image from "next/image";
import Link from "next/link";

interface CTAButtonProps {
  href: string;
  label: string;
  variant?: "solid" | "outline";
  compactMobile?: boolean;
  className?: string;
}

/** Dark green pill button with the calendar icon, as in the mockup. */
export function CTAButton({
  href,
  label,
  variant = "solid",
  compactMobile = false,
  className = "",
}: CTAButtonProps) {
  const padding = compactMobile ? "px-4 py-2 md:px-7 md:py-3.5" : "px-7 py-3.5";
  const base =
    `inline-flex items-center gap-2 md:gap-2.5 rounded-full ${padding} text-xs font-bold uppercase tracking-[0.14em] md:tracking-[0.16em] transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine`;
  const styles =
    variant === "solid"
      ? "bg-pine text-cream shadow-sm hover:bg-pine-deep hover:shadow-md"
      : "border border-pine/50 bg-transparent text-pine hover:border-pine hover:bg-pine/5";
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      <Image
        src={
          variant === "outline"
            ? "/images/botanical-kit/icon-calendar.webp"
            : "/redesign/icons/icon-calendar.svg"
        }
        alt=""
        width={variant === "outline" ? 20 : 17}
        height={variant === "outline" ? 20 : 17}
        className={variant === "outline" ? "h-4 w-4 md:h-5 md:w-5 object-contain" : "h-3.5 w-3.5 md:h-4 md:w-4"}
      />
      {label}
    </Link>
  );
}

/** Quiet underlined text link, e.g. "Warunki konsultacji". */
export function GhostLink({ href, label, className = "" }: { href: string; label: string; className?: string }) {
  return (
    <Link
      href={href}
      className={`rounded-sm text-xs font-bold uppercase tracking-[0.18em] text-pine underline decoration-gold decoration-2 underline-offset-[6px] transition-colors hover:text-pine-deep hover:decoration-gold-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine ${className}`}
    >
      {label}
    </Link>
  );
}
