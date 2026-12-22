"use client";

import { useCallback } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import styles from "./PressSection.module.css";
import Link from "next/link";

const defaultItems = [
  ["press-craft-ref.webp", "Hand embroidery detail"],
  ["press-editorial-ref.webp", "Fashion week couture presentation"],
  ["press-runway-ref.webp", "Couture in a palace heritage courtyard"],
  ["press-hall-ref.webp", "Antique embroidered textile detail"],
  ["press-textile-ref.webp", "Intricate bridal blouse craftsmanship"],
];

export default function PressSection({ entries }) {
  const items = entries ? entries.map((entry) => [entry.image_url, entry.title, entry.slug]) : defaultItems.map(([image, alt]) => [`/images/${image}`, alt, null]);
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: true, containScroll: "trimSnaps" });
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className={styles.section} aria-labelledby="press-title">
      <div className={styles.headingRow}>
        <Reveal><SectionHeading><span id="press-title">In The Press</span></SectionHeading></Reveal>
        <div className={styles.controls}>
          <Link href="/journal" className={styles.journalLink}>Read the journal</Link>
          <button type="button" onClick={scrollPrev} aria-label="Previous press images"><ChevronLeft aria-hidden="true" /></button>
          <button type="button" onClick={scrollNext} aria-label="Next press images"><ChevronRight aria-hidden="true" /></button>
        </div>
      </div>
      <div className={styles.viewport} ref={emblaRef}>
        <div className={styles.track}>
          {items.map(([src, alt, slug]) => (
            <Link href={slug ? `/journal/${slug}` : "/journal"} className={styles.slide} key={src} aria-label={`Read the AKSSTAGGA journal: ${alt}`}>
              <Image src={src} alt={alt} fill sizes="(max-width: 680px) 42vw, 19vw" unoptimized={src?.startsWith("/api/")} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
