import localFont from "next/font/local";
import MotionProvider from "../components/ui/motion-provider";
import ReadingProgress from "../components/site/ReadingProgress";
import { mantineHtmlProps } from "@mantine/core";
import "@mantine/core/styles.layer.css";
import "../styles/globals.css";
import { pageSeo, siteUrl } from "../lib/seo";

const cormorant = localFont({
  src: [
    { path: "../public/fonts/cormorant-garamond-latin.woff2", weight: "300 700", style: "normal" },
    { path: "../public/fonts/cormorant-garamond-italic-latin.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const cinzel = localFont({
  src: "../public/fonts/cinzel-latin.woff2",
  weight: "400 500",
  variable: "--font-cinzel",
  display: "swap",
});

const montserrat = localFont({
  src: "../public/fonts/montserrat-latin.woff2",
  weight: "400 500",
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata = {
  ...pageSeo("AKSSTAGGA | Bespoke Indian Couture", "Discover bespoke Indian couture by AKSSTAGGA, from bridal and occasion wear to handcrafted pieces made to order.", "/"),
  alternates: undefined,
  ...(siteUrl() ? { metadataBase: new URL(siteUrl()) } : {}),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" {...mantineHtmlProps} className={`${cormorant.variable} ${cinzel.variable} ${montserrat.variable}`}>
      <body>
        <MotionProvider><ReadingProgress />{children}</MotionProvider>
      </body>
    </html>
  );
}
