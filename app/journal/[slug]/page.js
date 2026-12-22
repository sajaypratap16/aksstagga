import { pageSeo } from "../../../lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import InteriorShell from "../../../components/site/InteriorShell";
import { journalEntries } from "../../../lib/site-content";
import { getPublishedContent } from "../../../lib/supabase/content";
import styles from "./story.module.css";
export const dynamic="force-dynamic";
export function generateStaticParams(){return journalEntries.map(({slug})=>({slug}))}
async function loadEntry(slug){const rows=await getPublishedContent("journal",{slug});if(rows===null)return journalEntries.find((item)=>item.slug===slug)||null;const item=rows[0];return item?{...item,image:item.image_url,date:item.published_at?new Date(item.published_at).toLocaleDateString("en-IN",{day:"2-digit",month:"long",year:"numeric"}):"FROM THE HOUSE"}:null}
export async function generateMetadata({ params }) { const { slug } = await params; const entry = await loadEntry(slug); return pageSeo(entry ? entry.title + " | AKSSTAGGA Journal" : "House Journal | AKSSTAGGA", entry?.summary, "/journal/" + encodeURIComponent(slug), entry?.image); }

export default async function JournalStory({params}){const{slug}=await params;const entry=await loadEntry(slug);if(!entry)notFound();const isMughalStory=entry.slug==="mughal-e-azam-the-greatest-love-story";const blocks=Array.isArray(entry.content)&&entry.content.length?entry.content:[{type:"paragraph",text:entry.summary},{type:"heading",text:"Made for the moment, kept for the story."},{type:"paragraph",text:"At AKSSTAGGA, each piece begins with a conversation and takes shape through the considered work of many hands. We create to order so every garment can be shaped with intention."}];let paragraphIndex=0;return <InteriorShell><article className={styles.article}><Link className={styles.back} href="/journal"><ArrowLeft size={14}/> House Journal</Link><header><small>{entry.category} · {entry.date}</small><h1>{entry.title}</h1><p>{entry.summary}</p></header><div className={styles.hero}><Image src={entry.image} alt={entry.title} fill priority sizes="100vw" unoptimized={entry.image?.startsWith("/api/")}/></div><div className={styles.body}>{blocks.map((block,index)=>{if(block.type==="heading")return <h2 key={index}>{block.text}</h2>;if(block.type==="quote")return <blockquote key={index}>{block.text}</blockquote>;if(block.type==="paragraph"){const className=paragraphIndex++===0?styles.drop:undefined;return <p className={className} key={index}>{block.text}</p>}return null})}<Link className={styles.contact} href={isMughalStory?"/collections":"/contact"}>{isMughalStory?"Explore the collections":"Begin your story with the atelier"} <ArrowRight size={14}/></Link></div></article></InteriorShell>}
