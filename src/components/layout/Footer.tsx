import Image from "next/image";
import type { Dictionary } from "@/i18n/pl";

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="flex flex-col items-center gap-2.5 py-10 text-center">
      <Image src="/redesign/icons/icon-heart.svg" alt="" width={13} height={12} />
      <p className="text-[11.5px] font-medium uppercase tracking-[0.18em] text-bark/90">{dict.footer.rights}</p>
    </footer>
  );
}
