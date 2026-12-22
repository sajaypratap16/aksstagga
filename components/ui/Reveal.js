"use client";

import { motion } from "motion/react";
import { motionTransition, revealVariants } from "../../lib/motion";

export default function Reveal({ children, className, delay = 0, as = "div" }) {
  const Component = motion[as] ?? motion.div;

  return (
    <Component
      className={className}
      variants={revealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      transition={{ ...motionTransition.standard, delay }}
    >
      {children}
    </Component>
  );
}
