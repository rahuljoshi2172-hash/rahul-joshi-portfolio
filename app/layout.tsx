import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });
export const metadata: Metadata = {
  title: "Rahul Joshi Perikala | Ad Operations & Programmatic Advertising",
  description: "Portfolio of Rahul Joshi Perikala — Ad Operations Specialist focused on programmatic advertising, performance marketing and digital growth.",
  metadataBase: new URL("https://your-domain.vercel.app"),
  openGraph: {
    title: "Rahul Joshi Perikala | Digital Growth & Programmatic Advertising",
    description: "I turn ideas into digital growth.",
    type: "website",
    images: [{ url: "/images/rahul-portrait.png", width: 1254, height: 1254, alt: "Rahul Joshi Perikala, Ad Operations Specialist" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul Joshi Perikala | Portfolio",
    description: "I turn ideas into digital growth.",
    images: ["/images/rahul-portrait.png"]
  },
  robots: { index: true, follow: true }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body className={`${inter.variable} ${montserrat.variable}`}>{children}</body></html>;
}
