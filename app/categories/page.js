import { pageSeo } from "../../lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import InteriorShell from "../../components/site/InteriorShell";
import { categories } from "../../lib/site-content";
import { getPublishedContent } from "../../lib/supabase/content";
import styles from "./categories.module.css";
export const metadata = pageSeo("Couture Categories | AKSSTAGGA", "Explore AKSSTAGGA couture for weddings, women, men and family.", "/categories");
export const dynamic="force-dynamic";
export default async function CategoriesPage(){const rows=await getPublishedContent("categories");const entries=rows===null?categories:rows.map((item)=>({...item,image:item.image_url}));return <InteriorShell><header className={styles.intro}><small>MADE FOR THE MOMENTS THAT MATTER</small><h1>Couture, in every<br/><em>expression.</em></h1><p>Discover a considered wardrobe for every person, gathering and celebration.</p></header><section className={styles.grid}>{entries.map((item,index)=><Link className={styles.card} href={`/categories/${item.slug}`} key={item.slug}><div><Image src={item.image} alt={`${item.name} couture`} fill sizes="(max-width:700px) 100vw, 50vw" unoptimized={item.image?.startsWith("/api/")}/><span>0{index+1}</span></div><section><small>AKSSTAGGA COUTURE</small><h2>{item.name}</h2><p>{item.descriptor}</p><b>EXPLORE THE EDIT <ArrowRight size={14}/></b></section></Link>)}</section><section className={styles.invitation}><small>MADE AROUND YOUR STORY</small><h2>What are you dressing for?</h2><p>Our atelier will help you find a silhouette, colour and craft that feel like yours.</p><Link href="/contact">Begin a private consultation <ArrowRight size={14}/></Link></section></InteriorShell>}
