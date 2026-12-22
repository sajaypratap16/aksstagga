import { pageSeo } from "../../../lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import InteriorShell from "../../../components/site/InteriorShell";
import { categories as seedCategories, pieces as seedPieces } from "../../../lib/site-content";
import { getPublishedContent } from "../../../lib/supabase/content";
import styles from "./category.module.css";
import PieceGallery from "../../../components/site/PieceGallery";

export const dynamic = "force-dynamic";
export function generateStaticParams(){return seedCategories.map(({slug})=>({slug}))}

async function loadCategory(slug) {
  const [categoryRows, pieceRows] = await Promise.all([getPublishedContent("categories"), getPublishedContent("pieces")]);
  if (categoryRows === null || pieceRows === null) {
    const category = seedCategories.find((item) => item.slug === slug);
    return { category, items: category ? seedPieces.filter((item) => item.category === slug) : [] };
  }
  const category = categoryRows.find((item) => item.slug === slug);
  if (!category) return { category: null, items: [] };
  return { category: { ...category, image: category.image_url }, items: pieceRows.filter((item) => item.category_slug === slug).map((item) => ({ ...item, image: item.image_url, code: item.reference_code, collection: item.collection_slug, category: item.category_slug })) };
}

export async function generateMetadata({ params }) { const { slug } = await params; const { category } = await loadCategory(slug); return pageSeo(category ? category.name + " Couture | AKSSTAGGA" : "Couture | AKSSTAGGA", category?.intro, "/categories/" + encodeURIComponent(slug), category?.image); }

export default async function CategoryPage({params}){const{slug}=await params;const{category,items}=await loadCategory(slug);if(!category)notFound();return <InteriorShell><div className={styles.back}><Link href="/categories"><ArrowLeft size={14}/> All categories</Link><Link href="/collections">Collections <ArrowRight size={14}/></Link></div><header className={styles.hero}><Image src={category.image} alt={`${category.name} from AKSSTAGGA`} fill priority sizes="100vw" unoptimized={category.image?.startsWith("/api/")}/><div><small>AKSSTAGGA · MADE TO ORDER</small><h1>{category.name}</h1><p>{category.intro}</p><Link href="/contact">Create your look <ArrowRight size={14}/></Link></div></header><section className={styles.listing}><header><h2>Discover the edit.</h2><p>Each piece is created to order, with the details shaped around you.</p></header><PieceGallery items={items} label={`${category.name.toUpperCase()} · MADE TO ORDER`}/></section><div className={styles.cta}><h2>Made to feel like yours.</h2><Link href="/contact">Begin a private consultation <ArrowRight size={14}/></Link></div></InteriorShell>}
