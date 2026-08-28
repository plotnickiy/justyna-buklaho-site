import Image from "next/image";
import type { Dictionary } from "@/i18n/pl";

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="flex flex-col items-center gap-2 py-9 text-center">
      <Image src="/redesign/icons/icon-heart.svg" alt="" width={13} height={12} />
      <p className="text-[11.5px] uppercase tracking-[0.18em] text-bark/70">{dict.footer.rights}</p>
    </footer>
  );
}
