import { pageSeo } from "../../../lib/seo";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import InteriorShell from "../../../components/site/InteriorShell";
import PieceAccordion from "../../../components/site/PieceAccordion";
import PieceOrderPanel from "../../../components/site/PieceOrderPanel";
import { categories as seedCategories, pieces as seedPieces } from "../../../lib/site-content";
import { getPublishedContent } from "../../../lib/supabase/content";
import styles from "./piece.module.css";

export const dynamic = "force-dynamic";
export function generateStaticParams() { return seedPieces.map(({ slug }) => ({ slug })); }

async function loadPiece(slug) {
  const [pieceRows, categoryRows, collectionRows] = await Promise.all([getPublishedContent("pieces", { slug }), getPublishedContent("categories"), getPublishedContent("collections")]);
  if (pieceRows === null || categoryRows === null || collectionRows === null) {
    const item = seedPieces.find((piece) => piece.slug === slug);
    return { item, category: seedCategories.find((entry) => entry.slug === item?.category), related: item ? seedPieces.filter((piece) => piece.category === item.category && piece.slug !== slug).slice(0, 3) : [], secondaryImage: "/images/craftsmanship-detail-ref.webp" };
  }
  const row = pieceRows[0];
  if (!row) return { item: null, category: null, related: [], secondaryImage: null };
  const category = categoryRows.find((entry) => entry.slug === row.category_slug);
  const collection = collectionRows.find((entry) => entry.slug === row.collection_slug);
  const item = { ...row, image: row.image_url, code: row.reference_code, collection: collection?.name || row.collection_slug, category: row.category_slug };
  const related = (await getPublishedContent("pieces") || []).filter((piece) => piece.category_slug === row.category_slug && piece.slug !== slug).slice(0, 3).map((piece) => ({ ...piece, image: piece.image_url, code: piece.reference_code, collection: collectionRows.find((entry) => entry.slug === piece.collection_slug)?.name || piece.collection_slug, category: piece.category_slug }));
  return { item, category: category && { ...category, image: category.image_url }, related, secondaryImage: row.gallery_urls?.[0] || category?.image_url };
}

export async function generateMetadata({ params }) { const { slug } = await params; const { item } = await loadPiece(slug); return pageSeo(item ? item.name + " | AKSSTAGGA" : "Couture Piece | AKSSTAGGA", item?.description || (item ? item.name + ", made to order by AKSSTAGGA." : undefined), "/pieces/" + encodeURIComponent(slug), item?.image); }

export default async function PiecePage({ params }) {
  const { slug } = await params;
  const { item, category, related, secondaryImage } = await loadPiece(slug);
  if (!item) notFound();
  return <InteriorShell>
    <div className={styles.breadcrumb}><Link href={`/categories/${item.category}`}><ArrowLeft size={14}/>{category?.name}</Link><span>{item.collection} / {item.code}</span></div>
    <section className={styles.product}>
      <div className={styles.gallery}>
        <div className={styles.mainImage}><Image src={item.image} alt={item.name} fill priority sizes="(max-width:800px) 100vw, 55vw" unoptimized={item.image?.startsWith("/api/")}/></div>
        <div className={styles.detailImage}><Image src={secondaryImage || item.image} alt="Handcrafted couture detail" fill sizes="(max-width:800px) 100vw, 27vw" unoptimized={secondaryImage?.startsWith("/api/")}/></div>
      </div>
      <div className={styles.info}>
        <small>{item.collection.toUpperCase()} · {item.code}</small><h1>{item.name}</h1>
        <p className={styles.lead}>{item.description || `A considered ${item.kind.toLowerCase()}, made slowly by hand and finished with details that hold their meaning.`}</p>
        <div className={styles.rule}/><PieceAccordion />
        <PieceOrderPanel item={item}/>
        <p className={styles.assurance}>A personal consultation · Made to your measurements · Finished by hand</p>
      </div>
    </section>
    <section className={styles.related}><header><small>FROM THE SAME EDIT</small><h2>Continue exploring.</h2></header><div>{related.map((piece)=><Link href={`/pieces/${piece.slug}`} key={piece.slug}><span><Image src={piece.image} alt={piece.name} fill sizes="(max-width:650px) 45vw, 25vw" unoptimized={piece.image?.startsWith("/api/")}/></span><small>{piece.code} · {piece.kind}</small><h3>{piece.name}</h3></Link>)}</div></section>
  </InteriorShell>;
}
