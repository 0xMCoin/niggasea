import type { Metadata } from "next";
import "./globals.css";
import { Sora, Be_Vietnam_Pro } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "react-hot-toast";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NIGGASEA",
  description:
    "The next big thing in crypto - NIGGASEA is here to rule the meme world!",
  keywords: ["meme coin", "crypto", "solana"],
  authors: [{ name: "NIGGASEA Team" }],
  creator: "NIGGASEA",
  publisher: "NIGGASEA",
  robots: "index, follow",
  openGraph: {
    title: "NIGGASEA - Boxes",
    description: "The next big thing in crypto!",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "NIGGASEA - Boxes",
    description: "The next big thing in crypto!",
  },
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`scroll-smooth dark antialiased ${sora.variable} ${beVietnamPro.variable}`}
    >
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/images/logo.png" />
      </head>
      <body>
        <Toaster position="bottom-right" />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
