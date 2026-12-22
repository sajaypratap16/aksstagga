import styles from "./SiteFooter.module.css";
import Image from "next/image";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <a href="/" className={styles.wordmark}><Image src="/images/aksstagga-emblem.png" alt="" width={58} height={43}/>AKSSTAGGA</a>
      <a href="/collections">Our Collections</a>
      <a href="/categories">Couture Categories</a>
      <a href="/journal">House Journal</a>
      <a href="/atelier">Our Story</a>
      <a href="/contact">Consultation</a>
      <a href="https://www.instagram.com/aksstagga/" target="_blank" rel="noreferrer">Instagram</a>
    </footer>
  );
}
