const ease = [0.22, 1, 0.36, 1];

export const motionTransition = {
  fast: { duration: 0.2, ease },
  standard: { duration: 0.45, ease },
  slow: { duration: 0.75, ease },
};

export const revealVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { ...motionTransition.standard, duration: 0.65 } },
};

export const staggerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

export const textEntranceVariants = {
  hidden: { opacity: 0, y: "0.65em" },
  visible: { opacity: 1, y: 0, transition: motionTransition.standard },
};

export const imageRevealVariants = {
  hidden: { opacity: 0, scale: 1.04, clipPath: "inset(8% 0 8% 0)" },
  visible: {
    opacity: 1,
    scale: 1,
    clipPath: "inset(0% 0 0% 0)",
    transition: motionTransition.slow,
  },
};

export const cardHover = {
  y: -4,
  transition: motionTransition.fast,
};

export const navigationTransition = {
  initial: { opacity: 0, y: -8 },
  animate: { opacity: 1, y: 0, transition: motionTransition.fast },
  exit: { opacity: 0, y: -6, transition: { duration: 0.15, ease } },
};

export const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: motionTransition.standard },
  exit: { opacity: 0, transition: { duration: 0.2, ease } },
};

export const parallaxRange = (distance = 24) => ({
  input: [0, 1],
  output: [distance, -distance],
});
