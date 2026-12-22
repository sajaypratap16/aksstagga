import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import styles from "./TestimonialSection.module.css";

export default function TestimonialSection() {
  return (
    <section className={styles.section} aria-labelledby="testimonial-title">
      <Reveal>
        <SectionHeading><span id="testimonial-title">What Our Clients Say</span></SectionHeading>
      </Reveal>
      <Reveal className={styles.quote} delay={0.08}>
        <span aria-hidden="true">“</span>
        <blockquote>An unforgettable experience. The craftsmanship is beyond words.</blockquote>
        <p>— Priya Sharma</p>
      </Reveal>
      <div className={styles.pagination} aria-label="One client testimonial">
        <span aria-current="true" />
      </div>
    </section>
  );
}
