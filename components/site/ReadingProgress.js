"use client";

import { motion, useScroll } from "motion/react";
import { usePathname } from "next/navigation";
import styles from "./ReadingProgress.module.css";

export default function ReadingProgress() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  if (pathname.startsWith("/admin")) return null;
  return <motion.div className={styles.progress} style={{ scaleX: scrollYProgress }} aria-hidden="true" />;
}
