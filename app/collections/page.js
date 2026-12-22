import { pageSeo } from "../../lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import InteriorShell from "../../components/site/InteriorShell";
import { collections } from "../../lib/site-content";
import { getPublishedContent } from "../../lib/supabase/content";
import styles from "./collections.module.css";

export const metadata = pageSeo("Collections | AKSSTAGGA", "Explore couture collections by AKSSTAGGA.", "/collections");

export const dynamic = "force-dynamic";

export default async function CollectionsPage() {
  const rows = await getPublishedContent("collections");
  const entries = rows === null ? collections : rows.map((item) => ({ ...item, image: item.image_url, pieces: item.pieces || 0 }));
  return <InteriorShell><header className={styles.intro}><span>THE HOUSE COLLECTIONS · 2025—26</span><h1>Made for the<br/><em>moments that remain.</em></h1><p>Each collection begins with a story, shaped by hand and made to become part of yours.</p></header><section className={styles.grid} aria-label="Collections">{entries.map((item, index) => <Link href={`/collections/${item.slug}`} className={styles.card} key={item.slug}><div className={styles.photo}><Image src={item.image} alt={`${item.name} couture collection`} fill sizes="(max-width: 700px) 100vw, 50vw" unoptimized={item.image?.startsWith("/api/")}/><span>0{index + 1}</span></div><div className={styles.meta}><div><small>{item.category} · {item.pieces} pieces</small><h2>{item.name}</h2><p>{item.note}</p></div><ArrowRight aria-hidden="true"/></div></Link>)}</section><div className={styles.note}>A considered wardrobe, created one conversation at a time. <Link href="/contact">Begin a consultation <ArrowRight size={14}/></Link></div></InteriorShell>;
}
