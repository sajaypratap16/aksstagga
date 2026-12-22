import BrandButton from "../ui/BrandButton";
import SiteFooter from "../layout/SiteFooter";
import styles from "./FinalStatement.module.css";

export default function FinalStatement() {
  return (
    <section id="consultation" className={styles.section} aria-labelledby="final-title">
      <div className={styles.ornament} aria-hidden="true" />
      <div className={styles.content}>
        <h2 id="final-title">Your story deserves its own design.</h2>
        <BrandButton href="/contact" variant="outline">Book a Consultation</BrandButton>
        <div className={styles.wordmark} aria-label="AKSSTAGGA">
          <span aria-hidden="true" />
          <p>AKSSTAGGA</p>
          <span aria-hidden="true" />
        </div>
      </div>
      <SiteFooter />
    </section>
  );
}
