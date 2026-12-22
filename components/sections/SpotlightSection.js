"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import styles from "./SpotlightSection.module.css";

const fallbackImage = "/images/category-weddings-ref.webp";

export default function SpotlightSection({ looks = [] }) {
  const [viewportRef, emblaApi] = useEmblaCarousel({ align: "start", loop: looks.length > 1 });
  const [active, setActive] = useState(0);
  const syncActive = useCallback((api) => setActive(api.selectedScrollSnap()), []);

  useEffect(() => {
    if (!emblaApi) return undefined;
    syncActive(emblaApi);
    emblaApi.on("select", syncActive);
    return () => emblaApi.off("select", syncActive);
  }, [emblaApi, syncActive]);

  return <section className={styles.section} aria-labelledby="spotlight-title">
    <div className={styles.inner}>
      <div className={styles.heading}>
        <small>CLIENT MOMENTS · AKSSTAGGA</small>
        <h2 id="spotlight-title">In the<br/><em>spotlight.</em></h2>
        <p>For the entrances, the celebrations and the moments that stay with you.</p>
        <Link href="/contact" className={styles.consult}>Make your moment <ArrowUpRight size={15}/></Link>
      </div>
      {looks.length ? <div className={styles.carousel}>
        <div className={styles.viewport} ref={viewportRef} aria-roledescription="carousel" aria-label="AKSSTAGGA client looks">
          <div className={styles.track}>{looks.map((look, index) => <article className={styles.slide} key={look.slug} aria-label={`${index + 1} of ${looks.length}`}>
            <div className={styles.photo}><Image src={look.image_url} alt={`${look.person_name} wearing ${look.title || "AKSSTAGGA couture"}`} fill sizes="(max-width: 760px) 90vw, 48vw" unoptimized={look.image_url?.startsWith("/api/")}/><span>0{index + 1} <i/> 0{looks.length}</span></div>
            <div className={styles.caption}><small>{look.title || "A LOOK BY AKSSTAGGA"}</small><h3>{look.person_name}</h3><p>{look.caption}</p>{look.source_url?.startsWith("https://")&&<a href={look.source_url} target="_blank" rel="noreferrer">See the moment <ArrowUpRight size={14}/></a>}</div>
          </article>)}</div>
        </div>
        {looks.length > 1&&<div className={styles.controls}><div className={styles.dots}>{looks.map((look,index)=><button key={look.slug} type="button" aria-label={`Show ${look.person_name}`} aria-current={active===index?"true":undefined} className={active===index?styles.activeDot:""} onClick={()=>emblaApi?.scrollTo(index)}/>)}</div><span>0{active+1} / 0{looks.length}</span><div className={styles.arrows}><button type="button" aria-label="Previous look" onClick={()=>emblaApi?.scrollPrev()}><ArrowLeft size={16}/></button><button type="button" aria-label="Next look" onClick={()=>emblaApi?.scrollNext()}><ArrowRight size={16}/></button></div></div>}
      </div> : <article className={styles.preview}>
        <div className={styles.photo}><Image src={fallbackImage} alt="Aksstagga couture for a wedding celebration" fill sizes="(max-width: 760px) 90vw, 48vw"/><span>MADE FOR YOUR MOMENT</span></div>
        <div className={styles.caption}><small>PRIVATE CLIENTELE · MADE TO ORDER</small><h3>Your moment,<br/>beautifully remembered.</h3><p>Every look begins with a conversation. Tell us where you’re going, and the atelier will shape a piece around you.</p><Link href="/collections">Explore the house collections <ArrowRight size={14}/></Link></div>
      </article>}
    </div>
  </section>;
}
