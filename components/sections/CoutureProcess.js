import { MessageCircle, DraftingCompass, Scissors, Ruler, Shirt, Gem } from "lucide-react";
import Reveal from "../ui/Reveal";
import styles from "./CoutureProcess.module.css";

const steps = [
  { icon: MessageCircle, title: "Consultation", detail: "Share your vision" },
  { icon: DraftingCompass, title: "Design Direction", detail: "Explore possibilities" },
  { icon: Scissors, title: "Fabric & Embroidery", detail: "Choose the finest" },
  { icon: Ruler, title: "Measurements & Fitting", detail: "Perfect the fit" },
  { icon: Shirt, title: "Creation", detail: "Bring it to life" },
  { icon: Gem, title: "Final Delivery", detail: "A masterpiece, yours" },
];

export default function CoutureProcess() {
  return (
    <section id="process" className={styles.process} aria-labelledby="process-title">
      <Reveal className={styles.intro}>
        <h2 id="process-title">Indian couture should feel personal again.</h2>
        <div className={styles.divider} aria-hidden="true"><span /></div>
      </Reveal>
      <ol className={styles.steps}>
        {steps.map(({ icon: Icon, title, detail }, index) => (
          <li key={title}>
            <Reveal delay={index * 0.05} className={styles.step}>
              <span className={styles.icon}><Icon aria-hidden="true" strokeWidth={1.45} /></span>
              <span className={styles.stepTitle}>{index + 1}. {title}</span>
              <span className={styles.detail}>{detail}</span>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
