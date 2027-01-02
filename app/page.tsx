import { Hero } from "@/components/hero";
import { OpenHouseBanner } from "@/components/open-house-banner";
import { Gallery } from "@/components/gallery";
import { Details } from "@/components/details";
import { Area } from "@/components/area";
import { Faq } from "@/components/faq";
import { SimilarHomes } from "@/components/similar-homes";
import { Contact } from "@/components/contact";
import { SiteFooter } from "@/components/site-footer";

export default function ListingPage() {
  return (
    <main>
      <OpenHouseBanner />
      <Hero />
      <Gallery />
      <Details />
      <Area />
      <Faq />
      <SimilarHomes />
      <Contact />
      <SiteFooter />
    </main>
  );
}


