import Image from "next/image";
import type { Dictionary } from "@/i18n/pl";

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="section-watercolor-gold flex flex-col items-center gap-3 pb-8 pt-4 text-center">
      <div aria-hidden="true" className="flex items-center gap-3">
        <span className="h-px w-20 bg-pine/25 md:w-32" />
        <Image
          src="/images/botanical-kit/accent-heart-leaf.webp"
          alt=""
          width={20}
          height={20}
          className="h-5 w-5 object-contain"
        />
        <span className="h-px w-20 bg-pine/25 md:w-32" />
      </div>
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-bark/85">
        {dict.footer.rights}
      </p>
    </footer>
  );
}
