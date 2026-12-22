"use client";

import { MantineProvider, createTheme } from "@mantine/core";
import { MotionConfig } from "motion/react";
import { AtelierSelectionProvider } from "../site/AtelierSelection";

const theme = createTheme({
  primaryColor: "wine",
  colors: {
    wine: ["#fff4f5", "#f7e4e8", "#ecc6d0", "#dba1b2", "#c9768e", "#ad4e69", "#8c334f", "#702638", "#511629", "#360215"],
  },
  defaultRadius: 0,
  fontFamily: "var(--font-family-sans)",
  headings: { fontFamily: "var(--font-family-display)", fontWeight: "400" },
  focusRing: "auto",
});

export default function MotionProvider({ children }) {
  return <MantineProvider theme={theme} defaultColorScheme="light"><MotionConfig reducedMotion="user"><AtelierSelectionProvider>{children}</AtelierSelectionProvider></MotionConfig></MantineProvider>;
}
