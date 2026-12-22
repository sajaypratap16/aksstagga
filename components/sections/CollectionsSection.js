import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import styles from "./CollectionsSection.module.css";
import Link from "next/link";

const collections = [
  { name: "Somanjali", src: "/images/collection-somanjali-ref.webp", alt: "Burgundy embroidered Indian couture" },
  { name: "Signature", src: "/images/collection-signature-ref.webp", alt: "Ivory couture with delicate embroidery" },
  { name: "Nitya", src: "/images/collection-nitya-ref.webp", alt: "Burgundy couture in a heritage interior" },
  { name: "Traditional", src: "/images/collection-traditional-ref.webp", alt: "Ivory embroidered menswear" },
];

export default function CollectionsSection({ items }) {
  const visibleCollections = items || collections.map((item) => ({ ...item, slug: item.name.toLowerCase(), image: item.src }));
  return (
    <section id="collections" className={styles.section} aria-labelledby="collections-title">
      <div className={styles.inner}>
        <Reveal><SectionHeading><span id="collections-title">Our Collections</span></SectionHeading></Reveal>
        <div className={styles.grid}>
          {visibleCollections.map((item, index) => (
          <Reveal key={item.name} delay={index * 0.06} className={styles.card}>
            <Link href={`/collections/${item.slug}`} className={styles.cardLink} aria-label={`Explore ${item.name}`}>
              <Image src={item.image || item.src} alt={item.alt || `${item.name} couture collection`} fill sizes="(max-width: 680px) 78vw, (max-width: 1000px) 45vw, 23vw" unoptimized={(item.image || item.src)?.startsWith("/api/")} />
              <span className={styles.shade} aria-hidden="true" />
              <span className={styles.caption}>
                <span>{item.name}</span>
                <ArrowRight aria-hidden="true" />
              </span>
            </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
