import { createFileRoute } from "@tanstack/react-router";

import { ContactSection } from "@/components/site/ContactSection";
import { SiteLayout } from "@/components/site/SiteChrome";
import {
  HomeHero,
  heroSrc,
  heroSet,
  Comparison,
  StudiesSection,
  ServicesSection,
  StudioSection,
  WorkSection,
} from "@/components/site/Sections";
import { heroAlt } from "@/content/portfolio";
import { SITE_URL, seoHead } from "@/lib/seo";

const homeSeo = seoHead({
  title: "VR ArchiTechs | Architecture, Interiors & 3D Visualisation",
  description:
    "Explore VR ArchiTechs, Vishnu Ahir’s Gandhinagar studio for residential architecture, structural design, interiors and photorealistic 3D visualisation.",
  path: "/",
  image: "/images/social/home.webp",
  imageAlt: heroAlt,
});

export const Route = createFileRoute("/")({
  head: () => ({
    ...homeSeo,
    links: [
      ...homeSeo.links,
      {
        rel: "preload",
        as: "image",
        href: heroSrc,
        imageSrcSet: heroSet,
        imageSizes: "100vw",
        fetchPriority: "high",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "VR ArchiTechs",
          url: SITE_URL,
          image: SITE_URL + "/images/social/home.webp",
          description: homeSeo.meta[1]?.content,
          founder: { "@type": "Person", name: "Vishnu Ahir" },
          address: {
            "@type": "PostalAddress",
            addressLocality: "Gandhinagar",
            addressRegion: "Gujarat",
            addressCountry: "IN",
          },
          areaServed: "Worldwide",
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout home>
      <HomeHero />
      <WorkSection />
      <ServicesSection />
      <Comparison />
      <StudiesSection />
      <StudioSection />
      <ContactSection />
    </SiteLayout>
  );
}
