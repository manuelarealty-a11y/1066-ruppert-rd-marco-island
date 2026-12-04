import { Hero } from "@/components/hero";
import { OpenHouseBanner } from "@/components/open-house-banner";
import { Gallery } from "@/components/gallery";
import { Details } from "@/components/details";
import { Area } from "@/components/area";
import { Faq } from "@/components/faq";
import { Contact } from "@/components/contact";
import { SiteFooter } from "@/components/site-footer";

export default function ListingPage() {
  return (
    <main>
      <Hero />
      <OpenHouseBanner />
      <Gallery />
      <Details />
      <Area />
      <Faq />
      <Contact />
      <SiteFooter />
    </main>
  );
}

