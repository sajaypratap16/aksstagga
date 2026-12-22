"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookmarkCheck, BookmarkPlus } from "lucide-react";
import { pieces } from "../../lib/site-content";
import { useAtelierSelection } from "../site/AtelierSelection";
import Reveal from "../ui/Reveal";
import styles from "./FeaturedPieces.module.css";

export default function FeaturedPieces({ items }) {
  const featured = (items || pieces).slice(0, 4);
  const selection = useAtelierSelection();
  const [viewportRef, emblaApi] = useEmblaCarousel({ align: "start", loop: true });
  const [active, setActive] = useState(0);
  const syncActive = useCallback((api) => setActive(api.selectedScrollSnap()), []);

  useEffect(() => {
    if (!emblaApi) return undefined;
    syncActive(emblaApi);
    emblaApi.on("select", syncActive);
    return () => emblaApi.off("select", syncActive);
  }, [emblaApi, syncActive]);

  return <section className={styles.section} aria-labelledby="featured-title">
    <div className={styles.heading}><Reveal><small>THE ATELIER EDIT · MADE TO ORDER</small><h2 id="featured-title">Pieces made to<br/><em>become part of you.</em></h2></Reveal><Reveal delay={.1}><p>Meet the silhouettes our atelier returns to: each one a starting point, ready to be made personal.</p><Link href="/categories">Discover all couture <ArrowRight size={14}/></Link></Reveal></div>
    <div className={styles.carousel}>
      <div className={styles.viewport} ref={viewportRef} aria-roledescription="carousel" aria-label="Featured made-to-order pieces">
        <div className={styles.track}>
          {featured.map((item, index) => {
            const saved = selection.has(item.slug);
            const selectionItem = { slug: item.slug, name: item.name, image: item.image, collection: item.collection, code: item.code, kind: item.kind };
            return <article className={styles.slide} key={item.slug} aria-label={`${index + 1} of ${featured.length}`}>
              <div className={styles.visual}>
                <Link href={`/pieces/${item.slug}`} className={styles.image} aria-label={`View ${item.name}`}>
                  <Image src={item.image} alt={item.name} fill sizes="(max-width: 700px) 92vw, 48vw" priority={index === 0} unoptimized={item.image?.startsWith("/api/")}/>
                  <span className={styles.imageLabel}>0{index + 1} <i/> 0{featured.length}</span>
                  <b className={styles.imageLink}>VIEW THE PIECE <ArrowRight size={14}/></b>
                </Link>
                <button type="button" className={`${styles.save} ${saved ? styles.saved : ""}`} aria-label={saved ? `Remove ${item.name} from your atelier selection` : `Save ${item.name} to your atelier selection`} aria-pressed={saved} onClick={() => saved ? selection.remove(item.slug) : selection.add(selectionItem)}>{saved ? <BookmarkCheck size={17}/> : <BookmarkPlus size={17}/>}</button>
                <span className={styles.madeLabel}>MADE TO ORDER · MADE FOR YOU</span>
              </div>
              <div className={styles.copy}>
                <small className={styles.kicker}>{item.collection.toUpperCase()} · {item.kind.toUpperCase()}</small>
                <span className={styles.rule}/>
                <h3>{item.name}</h3>
                <p>A considered silhouette, shaped around your story. Choose this piece as a starting point and let the atelier make it your own.</p>
                <div className={styles.actions}><Link href={`/pieces/${item.slug}`}>Discover the piece <ArrowRight size={15}/></Link><button type="button" onClick={() => saved ? selection.remove(item.slug) : selection.add(selectionItem)}>{saved ? "Saved to your edit" : "Add to your edit"}</button></div>
                <span className={styles.slideNumber}>0{index + 1}<i/>0{featured.length}</span>
              </div>
            </article>;
          })}
        </div>
      </div>
      <div className={styles.controls}>
        <div className={styles.dots} aria-label="Choose a featured piece">{featured.map((item, index) => <button key={item.slug} type="button" aria-label={`Show ${item.name}`} aria-current={active === index ? "true" : undefined} className={active === index ? styles.activeDot : ""} onClick={() => emblaApi?.scrollTo(index)}/>)}</div>
        <span className={styles.counter}>0{active + 1} <i/> 0{featured.length}</span>
        <div className={styles.arrows}><button type="button" onClick={() => emblaApi?.scrollPrev()} aria-label="Previous piece"><ArrowLeft size={17}/></button><button type="button" onClick={() => emblaApi?.scrollNext()} aria-label="Next piece"><ArrowRight size={17}/></button></div>
      </div>
    </div>
    <Link className={styles.all} href="/collections">Explore the full collection <ArrowRight size={15}/></Link>
  </section>;
}
