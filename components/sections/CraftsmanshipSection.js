import Image from "next/image";
import BrandButton from "../ui/BrandButton";
import Reveal from "../ui/Reveal";
import styles from "./CraftsmanshipSection.module.css";

export default function CraftsmanshipSection() {
  return (
    <section id="craftsmanship" className={styles.section} aria-labelledby="craft-title">
      <Image
        src="/images/craftsmanship-detail-ref.webp"
        alt="An artisan stitching gold embroidery into burgundy silk"
        fill
        sizes="100vw"
        className={styles.image}
      />
      <div className={styles.shade} />
      <Reveal className={styles.copy}>
        <h2 id="craft-title">Made by hand.<br /><em>Made for you.</em></h2>
        <span className={styles.rule} aria-hidden="true" />
        <p>Every piece is a testament to our artisans’ skill, tradition and love.</p>
        <BrandButton href="#process" variant="outline">Discover Our Craft</BrandButton>
      </Reveal>
    </section>
  );
}
