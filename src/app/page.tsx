import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import CollectionSection from "@/components/home/CollectionSection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import BrandStory from "@/components/home/BrandStory";
import WorkshopSection from "@/components/home/WorkshopSection";
import InstagramGallery from "@/components/home/InstagramGallery";
import BrandValues from "@/components/home/BrandValues";
import Newsletter from "@/components/home/Newsletter";
import { getStoreSnapshot } from "@/services/storefront";

export default async function HomePage() {
  const { site, workshop: concreteArtWorkshop } = await getStoreSnapshot();
  /** Organization structured data for search engines. */
  const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: site.name,
  description: site.description,
  slogan: site.tagline,
  sameAs: [site.instagram.url],
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressRegion: "Sindh", addressCountry: "PK" },
  makesOffer: {
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: concreteArtWorkshop.name },
    priceCurrency: "PKR",
    price: concreteArtWorkshop.pricing[1].amount,
  },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main">
        <Hero />
        <Marquee />
        <CollectionSection />
        <FeaturedProducts />
        <BrandStory />
        <WorkshopSection />
        <InstagramGallery />
        <BrandValues />
        <Newsletter />
      </main>
    </>
  );
}
