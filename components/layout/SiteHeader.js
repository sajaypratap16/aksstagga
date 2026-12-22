"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, ShoppingBag, Trash2, X } from "lucide-react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useMotionValueEvent, useScroll } from "motion/react";
import styles from "./SiteHeader.module.css";
import { useAtelierSelection } from "../site/AtelierSelection";

const links = [
  ["Our Collections", "/collections"],
  ["Couture Categories", "/categories"],
  ["The House Journal", "/journal"],
  ["The Couture Process", "/#process"],
  ["Our Craft", "/#craftsmanship"],
  ["Our Story", "/atelier"],
  ["Consultation", "/contact"],
];

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectionOpen, setSelectionOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { items, remove } = useAtelierSelection();
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => setIsScrolled(latest > 40));

  useEffect(() => {
    if (!isOpen && !selectionOpen) return undefined;
    const closeOnEscape = (event) => { if (event.key === "Escape") { setIsOpen(false); setSelectionOpen(false); } };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen, selectionOpen]);

  useEffect(() => {
    if (!isOpen && !selectionOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isOpen, selectionOpen]);

  return (
    <header className={`${styles.header} ${isHome ? "" : styles.interior} ${isScrolled ? styles.scrolled : ""} ${isOpen ? styles.menuOpen : ""}`}>
      <a className={styles.wordmark} href="/" aria-label="AKSSTAGGA home">
        <Image className={styles.emblem} src="/images/aksstagga-emblem.png" alt="" width={58} height={43} priority/><span>AKSSTAGGA</span>
      </a>
      <a className={styles.appointment} href="/contact">Private appointment <ArrowUpRight size={14}/></a>
      <button className={styles.selectionButton} type="button" aria-label={`Open atelier selection, ${items.length} pieces`} onClick={() => setSelectionOpen(true)}><ShoppingBag size={17}/><span>Selection</span><b>{items.length}</b></button>
      <button
        className={styles.menuButton}
        type="button"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls="site-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="site-navigation"
            className={styles.navigation}
            aria-label="Main navigation"
            onClick={(event) => { if (event.target === event.currentTarget) setIsOpen(false); }}
            initial={{ y: -10 }}
            animate={{ y: 0 }}
            exit={{ y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.navigationInner}>
              <div className={styles.menuEditorial}><Image src="/images/collection-somanjali-ref.webp" alt="Somanjali couture collection" fill sizes="40vw"/><span>THE HOUSE COLLECTIONS</span><b>Made slowly.<br/><em>Remembered forever.</em></b></div>
              <div className={styles.menuLinks}><span className={styles.eyebrow}>AKSSTAGGA · INDIAN COUTURE</span>{links.map(([label, href], index) => <a key={href} href={href} onClick={() => setIsOpen(false)}><span className={styles.linkIndex}>0{index + 1}</span>{label}<ArrowUpRight className={styles.linkArrow} aria-hidden="true"/></a>)}<a className={styles.menuConsult} href="/contact" onClick={() => setIsOpen(false)}>Begin a private consultation <ArrowUpRight size={15}/></a></div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {selectionOpen && <motion.div className={styles.drawerBackdrop} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSelectionOpen(false)}><motion.aside className={styles.selectionDrawer} role="dialog" aria-modal="true" aria-labelledby="selection-title" initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}} transition={{duration:.4,ease:[.22,1,.36,1]}} onClick={(event)=>event.stopPropagation()}><header><div><small>YOUR PRIVATE EDIT</small><h2 id="selection-title">Atelier selection <span>{items.length.toString().padStart(2,"0")}</span></h2></div><button type="button" onClick={()=>setSelectionOpen(false)} aria-label="Close selection"><X size={19}/></button></header>{items.length?<><div className={styles.selectedPieces}>{items.map((item)=><article key={item.slug}><a href={`/pieces/${item.slug}`} onClick={()=>setSelectionOpen(false)}><Image src={item.image} alt={item.name} fill sizes="90px"/></a><div><small>{item.collection} · {item.code}</small><b>{item.name}</b><span>Made to order</span></div><button type="button" onClick={()=>remove(item.slug)} aria-label={`Remove ${item.name}`}><Trash2 size={15}/></button></article>)}</div><div className={styles.selectionFooter}><p>Your saved pieces will be shared with the atelier when you begin a consultation.</p><a href={`/contact?pieces=${items.map((item)=>item.slug).join(",")}`} onClick={()=>setSelectionOpen(false)}>Continue to consultation <ArrowUpRight size={15}/></a></div></>:<div className={styles.emptySelection}><span><ShoppingBag size={22}/></span><h3>Your edit begins here.</h3><p>Save the pieces you love and bring them with you to a private consultation.</p><a href="/collections" onClick={()=>setSelectionOpen(false)}>Explore the collections <ArrowUpRight size={14}/></a></div>}</motion.aside></motion.div>}
      </AnimatePresence>
    </header>
  );
}
