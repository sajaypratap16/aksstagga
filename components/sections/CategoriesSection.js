import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import styles from "./CategoriesSection.module.css";
import Link from "next/link";

const categories = [
  { name: "Womenswear", src: "/images/category-womenswear-ref.webp", alt: "Woman wearing burgundy couture" },
  { name: "Menswear", src: "/images/category-menswear-ref.webp", alt: "Man wearing an ivory embroidered sherwani" },
  { name: "Family", src: "/images/category-family-ref.webp", alt: "Family in coordinated Indian couture" },
  { name: "Weddings", src: "/images/category-weddings-ref.webp", alt: "Wedding couple in Indian couture" },
];

export default function CategoriesSection({ items }) {
  const visibleCategories = items || categories.map((item) => ({ ...item, slug: item.name.toLowerCase(), image: item.src }));
  return (
    <section className={styles.section} aria-labelledby="categories-title">
      <Reveal className={styles.heading}>
        <SectionHeading><span id="categories-title">Couture Categories</span></SectionHeading>
      </Reveal>
      <div className={styles.grid}>
        {visibleCategories.map((category, index) => (
          <Reveal key={category.name} delay={index * 0.05} className={styles.card}>
            <Link href={`/categories/${category.slug}`} className={styles.cardLink} aria-label={`Explore ${category.name}`}>
            <Image src={category.image || category.src} alt={category.alt || `${category.name} couture`} fill sizes="(max-width: 700px) 46vw, 24vw" unoptimized={(category.image || category.src)?.startsWith("/api/")} />
            <span className={styles.shade} aria-hidden="true" />
            <span className={styles.caption}>{category.name}<ArrowRight aria-hidden="true" /></span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
