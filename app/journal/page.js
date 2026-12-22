import { pageSeo } from "../../lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import InteriorShell from "../../components/site/InteriorShell";
import { journalEntries } from "../../lib/site-content";
import { getPublishedContent } from "../../lib/supabase/content";
import styles from "./journal.module.css";
export const metadata = pageSeo("House Journal | AKSSTAGGA", "Stories on couture, Indian craft and the people of the AKSSTAGGA atelier.", "/journal");
export const dynamic="force-dynamic";
export default async function JournalPage(){const rows=await getPublishedContent("journal");const entries=rows===null?journalEntries:rows.map((item)=>({...item,image:item.image_url,date:item.published_at?new Date(item.published_at).toLocaleDateString("en-IN",{day:"2-digit",month:"long",year:"numeric"}):"FROM THE HOUSE"}));return <InteriorShell><header className={styles.intro}><small>NOTES FROM THE HOUSE</small><h1>The House<br/><em>Journal.</em></h1><p>Stories on the people, handwork and moments that shape our world.</p></header>{entries[0]&&<section className={styles.feature}><Image src={entries[0].image} alt={entries[0].title} fill priority sizes="100vw" unoptimized={entries[0].image?.startsWith("/api/")}/><div><small>{entries[0].category} · {entries[0].date}</small><h2>{entries[0].title}</h2><p>{entries[0].summary}</p><Link href={`/journal/${entries[0].slug}`}>Read the story <ArrowRight size={14}/></Link></div></section>}<section className={styles.grid}>{entries.slice(1).map((entry,index)=><Link href={`/journal/${entry.slug}`} key={entry.slug} className={styles.card}><div><Image src={entry.image} alt={entry.title} fill sizes="(max-width:700px) 100vw, 33vw" unoptimized={entry.image?.startsWith("/api/")}/><span>0{index+2}</span></div><small>{entry.category} · {entry.date}</small><h2>{entry.title}</h2><p>{entry.summary}</p><b>READ THE STORY <ArrowRight size={13}/></b></Link>)}</section></InteriorShell>}
