import { Hero } from "@/components/sections/Hero";
import { HelpSection, ProcessSection } from "@/components/sections/HelpAndProcess";
import { About } from "@/components/sections/About";
import { Offer } from "@/components/sections/Offer";
import { EventsTeaser } from "@/components/sections/EventsTeaser";
import { BlogTeaser } from "@/components/sections/BlogTeaser";
import { Contact } from "@/components/sections/Contact";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { notFound } from "next/navigation";
import { site } from "@/lib/site";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: dict.brand.role,
    email: `mailto:${site.email}`,
    telephone: site.phoneIntl,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Wojska Polskiego 14a/1",
      postalCode: "16-300",
      addressLocality: site.city,
      addressCountry: "PL",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero lang={lang} dict={dict} />
      <HelpSection dict={dict} />
      <SectionDivider variant="umbel" />
      <ProcessSection dict={dict} />
      <About dict={dict} />
      <Offer dict={dict} />
      <EventsTeaser lang={lang} dict={dict} />
      <SectionDivider variant="heart" />
      <BlogTeaser lang={lang} dict={dict} />
      <Contact dict={dict} />
    </>
  );
}
