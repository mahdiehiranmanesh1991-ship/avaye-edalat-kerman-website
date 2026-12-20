import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import WhyUs from "@/components/sections/WhyUs";
import Process from "@/components/sections/Process";
import Team from "@/components/sections/Team";
import Expertise from "@/components/sections/Expertise";
import ArticlesPreview from "@/components/sections/ArticlesPreview";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";

import { site, rawPhone } from "@/lib/site";
import { lawyers } from "@/lib/lawyers";

const schema = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: site.name,
  url: site.url,
  telephone: "+" + rawPhone,
  areaServed: "کرمان",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    addressLocality: "کرمان",
    addressRegion: "کرمان",
    addressCountry: "IR",
  },
  employee: lawyers.slice(0, 2).map(lawyer => ({
    "@type": ["Person", "Attorney"],
    name: lawyer.name,
    jobTitle: lawyer.role,
    url: site.url + "/lawyers/" + lawyer.slug,
  })),
};

export default function HomePage() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <Hero />
      <About />
      <Services />
      <WhyUs />
      <Process />
      <Team />
      <Expertise />
      <ArticlesPreview />
      <Faq />
      <Contact />
    </main>
  );
}
