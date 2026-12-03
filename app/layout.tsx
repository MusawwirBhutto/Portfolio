import type { Metadata } from "next";
import { Inter, Playfair_Display, Sora } from "next/font/google";
import "./globals.css";
import SpaceBackground from "@/components/SpaceBackground";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-subtitle",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio | Flutter Engineer",
  description: "I don't just write code. I architect mobile experiences.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${sora.variable} antialiased`}
    >
      <body className="min-h-screen font-[family-name:var(--font-inter)] bg-[#02030a] text-white">
        <SpaceBackground />
        {children}
      </body>
    </html>
  );
}
