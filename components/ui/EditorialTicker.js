"use client";

import { motion } from "motion/react";
import styles from "./EditorialTicker.module.css";

const phrases = ["Made slowly", "Worn with feeling", "Kept for the story", "AKSSTAGGA couture"];

export default function EditorialTicker({ tone = "light" }) {
  return <div className={`${styles.ticker} ${tone === "dark" ? styles.dark : ""}`} aria-label="AKSSTAGGA: made slowly, worn with feeling, kept for the story">
    <motion.div className={styles.track} animate={{ x: ["0%", "-50%"] }} transition={{ duration: 34, ease: "linear", repeat: Infinity }}>
      {[0, 1].map((copy) => <div className={styles.group} aria-hidden="true" key={copy}>{phrases.map((phrase) => <span className={styles.phrase} key={`${copy}-${phrase}`}>{phrase}<i>✳</i></span>)}</div>)}
    </motion.div>
  </div>;
}
