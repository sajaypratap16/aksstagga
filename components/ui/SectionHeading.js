import styles from "./SectionHeading.module.css";

export default function SectionHeading({ children, className = "", light = false }) {
  return (
    <div className={`${styles.heading} ${light ? styles.light : ""} ${className}`}>
      <span className={styles.ornament} aria-hidden="true" />
      <h2>{children}</h2>
      <span className={styles.ornament} aria-hidden="true" />
    </div>
  );
}
