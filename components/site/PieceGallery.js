"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, BookmarkCheck, BookmarkPlus, ChevronDown, SlidersHorizontal } from "lucide-react";
import styles from "./PieceGallery.module.css";
import { useAtelierSelection } from "./AtelierSelection";

export default function PieceGallery({ items, label = "THE COUTURE EDIT" }) {
  const selection = useAtelierSelection();
  const [filter, setFilter] = useState("All pieces");
  const [sort, setSort] = useState("Featured");
  const filters = ["All pieces", ...new Set(items.map((item) => item.kind))];
  const visible = useMemo(() => {
    const filtered = filter === "All pieces" ? [...items] : items.filter((item) => item.kind === filter);
    if (sort === "A to Z") filtered.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "Collection") filtered.sort((a, b) => a.collection.localeCompare(b.collection));
    return filtered;
  }, [items, filter, sort]);
  return <>
    <div className={styles.toolbar}>
      <div className={styles.filterLabel}><SlidersHorizontal size={14}/><span>Filter by</span></div>
      <div className={styles.filters} role="group" aria-label="Filter couture pieces">{filters.map((option) => <button type="button" key={option} className={filter === option ? styles.selected : ""} onClick={() => setFilter(option)}>{option}</button>)}</div>
      <label className={styles.sort}><span>Sort</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option>Featured</option><option>A to Z</option><option>Collection</option></select><ChevronDown size={13}/></label>
    </div>
    <div className={styles.resultCount}>{String(visible.length).padStart(2,"0")} PIECES <span>{label}</span></div>
    <section className={styles.grid}>
      {visible.map((item, index) => { const saved=selection.has(item.slug); const selectionItem={slug:item.slug,name:item.name,image:item.image,collection:item.collection,code:item.code,kind:item.kind}; return <article className={styles.card} key={item.slug || item.code}>
        <div className={styles.visual}><Link className={styles.image} href={`/pieces/${item.slug}`} aria-label={`View ${item.name}`}><Image src={item.image} alt={item.name} fill sizes="(max-width:650px) 50vw, 33vw" unoptimized={item.image?.startsWith("/api/")}/><span className={styles.index}>0{index + 1}</span><span className={styles.view}>VIEW PIECE <ArrowRight size={14}/></span></Link><button type="button" className={`${styles.save} ${saved?styles.saved:""}`} aria-label={saved?`Remove ${item.name} from your atelier selection`:`Save ${item.name} to your atelier selection`} aria-pressed={saved} onClick={()=>saved?selection.remove(item.slug):selection.add(selectionItem)}>{saved?<BookmarkCheck size={16}/>:<BookmarkPlus size={16}/>}</button></div>
        <div className={styles.details}><div><small>{item.code} · {item.kind}</small><h3>{item.name}</h3></div><Link href={`/pieces/${item.slug}`} aria-label={`Discover ${item.name}`}><ArrowRight size={16}/></Link></div>
        <p className={styles.collectionName}>{item.collection} collection</p>
      </article>})}
    </section>
    {visible.length === 0 && <p className={styles.empty}>More pieces are being prepared for this edit.</p>}
  </>;
}
