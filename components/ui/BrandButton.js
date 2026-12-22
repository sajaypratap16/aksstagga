import Link from "next/link";
import styles from "./BrandButton.module.css";

export default function BrandButton({ href, children, variant = "burgundy", className = "" }) {
  return (
    <Link href={href} className={`${styles.button} ${styles[variant]} ${className}`}>
      {children}
    </Link>
  );
}
