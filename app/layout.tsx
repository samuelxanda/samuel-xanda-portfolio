import type { Metadata } from "next";
import { Allura, Bebas_Neue, Outfit } from "next/font/google";
import { IntroProvider } from "@/components/intro-gate";
import { CelebrationCursor } from "@/components/celebration-cursor";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Splash } from "@/components/splash";
import TargetCursor from "@/components/TargetCursor";
import "./globals.css";

const script = Allura({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
});

const display = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const sans = Outfit({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Samuel Xanda — Creative Portfolio",
  description: "Portfolio of Samuel Xanda, software engineer and product builder.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${script.variable} ${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#af1516] text-[#f6f1eb]">
        <IntroProvider>
          <TargetCursor spinDuration={2} hideDefaultCursor parallaxOn />
          <CelebrationCursor />
          <SmoothScroll />
          <Splash />
          {children}
        </IntroProvider>
      </body>
    </html>
  );
}
