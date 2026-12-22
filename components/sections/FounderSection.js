import Image from "next/image";
import Reveal from "../ui/Reveal";
import styles from "./FounderSection.module.css";

export default function FounderSection() {
  return (
    <section id="founder" className={styles.section} aria-labelledby="founder-title">
      <div className={styles.inner}>
        <Reveal className={styles.portrait}>
          <Image
            src="/images/founder-portrait-ref.webp"
            alt="The AKSSTAGGA founder in a black embroidered sherwani"
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
          />
        </Reveal>
        <Reveal className={styles.quote} delay={0.08}>
          <h2 id="founder-title" className={styles.eyebrow}>A note from the founder</h2>
          <span className={styles.quoteMark} aria-hidden="true">“</span>
          <blockquote>
            AKSSTAGGA is a celebration of heritage, craftsmanship and the stories we wear.
          </blockquote>
          <p>— Founder, AKSSTAGGA</p>
          <span className={styles.rule} aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  );
}
