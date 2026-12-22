import { pageSeo } from "../../../lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import InteriorShell from "../../../components/site/InteriorShell";
import { collections as seedCollections, pieces as seedPieces } from "../../../lib/site-content";
import { getPublishedContent } from "../../../lib/supabase/content";
import styles from "./collection.module.css";
import PieceGallery from "../../../components/site/PieceGallery";

export const dynamic = "force-dynamic";
export function generateStaticParams() { return seedCollections.map(({ slug }) => ({ slug })); }

async function loadCollection(slug) {
  const [collectionRows, pieceRows] = await Promise.all([getPublishedContent("collections"), getPublishedContent("pieces")]);
  if (collectionRows === null || pieceRows === null) {
    const collection = seedCollections.find((item) => item.slug === slug);
    return { collection, items: collection ? seedPieces.filter((item) => item.collection === collection.name) : [] };
  }
  const collection = collectionRows.find((item) => item.slug === slug);
  if (!collection) return { collection: null, items: [] };
  const items = pieceRows.filter((item) => item.collection_slug === slug).map((item) => ({ ...item, image: item.image_url, code: item.reference_code, collection: collection.name, category: item.category_slug }));
  return { collection: { ...collection, image: collection.image_url, pieces: items.length }, items };
}

export async function generateMetadata({ params }) { const { slug } = await params; const { collection } = await loadCollection(slug); return pageSeo(collection ? collection.name + " | AKSSTAGGA" : "Collection | AKSSTAGGA", collection?.note, "/collections/" + encodeURIComponent(slug), collection?.image); }

export default async function CollectionPage({ params }) {
  const { slug } = await params;
  const { collection, items } = await loadCollection(slug);
  if (!collection) notFound();
  return <InteriorShell><div className={styles.back}><Link href="/collections"><ArrowLeft size={15}/> All collections</Link><span>{collection.category}</span></div><section className={styles.hero}><Image src={collection.image} alt={`${collection.name} couture`} fill priority sizes="100vw" unoptimized={collection.image?.startsWith("/api/")}/><div className={styles.overlay}><small>THE AKSSTAGGA COLLECTION</small><h1>{collection.name}</h1><p>{collection.note}. A collection conceived in conversation with craft, memory and the woman who wears it.</p><Link href="/contact">Discover your piece <ArrowRight size={15}/></Link></div></section><section className={styles.heading}><small>THE EDIT · {String(items.length).padStart(2,"0")} PIECES</small><h2>Pieces with a point of view.</h2><p>Every garment is made to order and thoughtfully finished by our artisans.</p></section><section className={styles.productWrap}><PieceGallery items={items} label={`${collection.name.toUpperCase()} COLLECTION`}/></section><div className={styles.cta}><h2>Made around you.</h2><p>Our pieces are created to order. Tell us what you are celebrating.</p><Link href="/contact">Book a private consultation <ArrowRight size={14}/></Link></div></InteriorShell>;
}
