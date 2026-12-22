"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import styles from "./HeroSection.module.css";

const slides = [
  { image:"/images/hero-couture-ref.webp", alt:"Bride in ivory Indian couture in a historic palace setting", eyebrow:"Bespoke Indian Couture", title:<>Heritage,<br/>handcrafted.</>, statement:"Worn once, remembered forever.", description:"Timeless Indian couture, tailored for your most cherished moments." },
  { image:"/images/category-weddings-ref.webp", alt:"Bride and groom in richly embroidered Indian couture at a palace", eyebrow:"AKSSTAGGA BY ANJALI SINGH GOEL", title:<>The greatest<br/>love story.</>, statement:"Mughal-E-Azam · Reimagined in couture.", description:"Salim and Anarkali, told in Banarasi brocade, pure silk, zari and embroidered velvet." },
  { image:"/images/collection-signature-ref.webp", alt:"Ivory couture with considered hand embroidery", eyebrow:"THE SIGNATURE EDIT", title:<>Elegance,<br/>with feeling.</>, statement:"Quietly distinct. Entirely your own.", description:"Thoughtful silhouettes and artisan details, shaped around you." },
  { image:"/images/category-family-ref.webp", alt:"Family dressed in coordinated Indian couture", eyebrow:"DRESSING TOGETHER", title:<>A celebration<br/>of us.</>, statement:"For all the people who make it matter.", description:"Couture for the gathering, the ritual and the memory you keep." },
];

export default function HeroSection({ heroStory }) {
  const activeSlides = heroStory ? [{ ...slides[0], ...heroStory }, ...slides.slice(1)] : slides;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = activeSlides[active];
  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % activeSlides.length), 6800);
    return () => window.clearInterval(timer);
  }, [paused, activeSlides.length]);
  const step = (direction) => setActive((current) => (current + direction + activeSlides.length) % activeSlides.length);

  return (
    <section id="top" className={styles.hero} aria-label="AKSSTAGGA Indian couture" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <AnimatePresence initial={false}>
        <motion.div key={slide.image} className={styles.imageFrame} initial={{ opacity:0, scale:1.035 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0 }} transition={{ opacity:{duration:1.35,ease:"easeInOut"}, scale:{duration:7,ease:[.22,1,.36,1]} }}>
          <Image className={styles.image} src={slide.image} alt={slide.alt} fill priority={active===0} sizes="100vw" unoptimized={slide.image?.startsWith("/api/")} />
        </motion.div>
      </AnimatePresence>
      <div className={styles.overlay}/>
      <div className={styles.copy} aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active} initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{duration:.7,ease:[.22,1,.36,1]}}>
            <p className={styles.eyebrow}>{slide.eyebrow}<span aria-hidden="true"/></p>
            <h1>{slide.title}</h1>
            <p className={styles.statement}>{slide.statement}</p>
            <p className={styles.description}>{slide.description}</p>
          </motion.div>
        </AnimatePresence>
        <div className={styles.actions}>
          <Link href="/collections" className={styles.primary}>Explore collections <ArrowRight size={15}/></Link>
          <Link href="/contact" className={styles.secondary}>Book a private consultation</Link>
        </div>
      </div>
      <div className={styles.slideControls} aria-label="Hero slideshow controls">
        <span className={styles.count}>0{active+1}<i/>0{activeSlides.length}</span>
        <div className={styles.progress} role="tablist" aria-label="Choose a hero story">{activeSlides.map((item,index)=><button key={item.eyebrow} type="button" role="tab" aria-selected={active===index} aria-label={`Show story ${index+1}: ${item.eyebrow}`} className={active===index?styles.current:""} onClick={()=>setActive(index)}><span/></button>)}</div>
        <button className={styles.stepButton} type="button" onClick={()=>step(-1)} aria-label="Previous story"><ArrowLeft size={15}/></button>
        <button className={styles.stepButton} type="button" onClick={()=>step(1)} aria-label="Next story"><ArrowRight size={15}/></button>
        <button className={styles.pauseButton} type="button" onClick={()=>setPaused((value)=>!value)} aria-label={paused?"Play slideshow":"Pause slideshow"}>{paused?<Play size={13}/>:<Pause size={13}/>}</button>
      </div>
      <span className={styles.scrollNote}>SCROLL TO DISCOVER <i/></span>
    </section>
  );
}
