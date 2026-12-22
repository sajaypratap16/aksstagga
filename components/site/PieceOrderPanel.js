"use client";

import Link from "next/link";
import { ArrowRight, BookmarkCheck, BookmarkPlus } from "lucide-react";
import { useAtelierSelection } from "./AtelierSelection";
import styles from "./PieceOrderPanel.module.css";

export default function PieceOrderPanel({ item }) {
  const { add, remove, has } = useAtelierSelection();
  const saved = has(item.slug);
  const selectionItem = { slug:item.slug, name:item.name, image:item.image, collection:item.collection, code:item.code, kind:item.kind };
  return <div className={styles.panel}>
    <div className={styles.availability}><span>THE ATELIER</span><b>Made to order · Price shared in consultation</b></div>
    <p>Each piece is made around you. Share your occasion, preferred details and timeline with our atelier to receive a personal quote.</p>
    <Link className={styles.enquire} href={`/contact?piece=${item.slug}`}>Enquire to order <ArrowRight size={15}/></Link>
    <button className={`${styles.save} ${saved?styles.saved:""}`} type="button" onClick={()=>saved?remove(item.slug):add(selectionItem)}>{saved?<BookmarkCheck size={16}/>:<BookmarkPlus size={16}/>} {saved?"Saved to your atelier selection":"Add to your atelier selection"}</button>
    <div className={styles.promise}><span>01 · Made for you</span><span>02 · Finished by hand</span><span>03 · A piece to keep</span></div>
  </div>;
}
