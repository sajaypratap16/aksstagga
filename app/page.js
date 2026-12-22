import SiteHeader from "../components/layout/SiteHeader";
import HeroSection from "../components/sections/HeroSection";
import CoutureProcess from "../components/sections/CoutureProcess";
import CollectionsSection from "../components/sections/CollectionsSection";
import CraftsmanshipSection from "../components/sections/CraftsmanshipSection";
import CategoriesSection from "../components/sections/CategoriesSection";
import FounderSection from "../components/sections/FounderSection";
import TestimonialSection from "../components/sections/TestimonialSection";
import PressSection from "../components/sections/PressSection";
import FinalStatement from "../components/sections/FinalStatement";
import styles from "./page.module.css";
import EditorialTicker from "../components/ui/EditorialTicker";
import FeaturedPieces from "../components/sections/FeaturedPieces";
import RosePetals from "../components/RosePetals";
import { getPublishedContent } from "../lib/supabase/content";
import SpotlightSection from "../components/sections/SpotlightSection";
import { pageSeo } from "../lib/seo";

export const metadata = pageSeo("AKSSTAGGA | Bespoke Indian Couture", "Discover bespoke Indian couture by AKSSTAGGA, from bridal and occasion wear to handcrafted pieces made to order.", "/");

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [pieceRows, collectionRows, categoryRows, journalRows, sectionRows, spotlightRows] = await Promise.all([getPublishedContent("pieces"), getPublishedContent("collections"), getPublishedContent("categories"), getPublishedContent("journal"), getPublishedContent("sections"), getPublishedContent("spotlight")]);
  const collectionNames = Object.fromEntries((collectionRows || []).map((item) => [item.slug, item.name]));
  const featured = pieceRows?.map((item) => ({ ...item, image: item.image_url, code: item.reference_code, collection: collectionNames[item.collection_slug] || item.collection_slug, category: item.category_slug }));
  const heroRow = sectionRows?.find((item) => item.section_key === "hero");
  const heroStory = heroRow ? { image: heroRow.image_url || "/images/hero-couture-ref.webp", alt: heroRow.content?.alt || "AKSSTAGGA couture campaign", eyebrow: heroRow.content?.eyebrow || "Bespoke Indian Couture", title: heroRow.content?.title || heroRow.title, statement: heroRow.content?.statement || "Worn once, remembered forever.", description: heroRow.content?.description || "Timeless Indian couture, tailored for your most cherished moments." } : undefined;
  return (
    <>
      <SiteHeader />
      <main className={styles.page}>
        <HeroSection heroStory={heroStory} />
        <CoutureProcess />
        <EditorialTicker />
        <CollectionsSection items={collectionRows?.map((item) => ({ ...item, image: item.image_url }))} />
        <FeaturedPieces items={featured} />
        <SpotlightSection looks={spotlightRows || []} />
        <CraftsmanshipSection />
        <CategoriesSection items={categoryRows?.map((item) => ({ ...item, image: item.image_url }))} />
        <FounderSection />
        <TestimonialSection />
        <PressSection entries={journalRows} />
        <FinalStatement />
      </main>
    </>
  );
}
