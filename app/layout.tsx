import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Computer Science student at Northeastern University Honors College building well-crafted, genuinely useful software.";

export const viewport: Viewport = { themeColor: "#07090b" };

export const metadata: Metadata = {
  metadataBase: new URL("https://raphaelbessin.com"),
  title: "Raphaël Bessin - Software Engineer",
  description,
  openGraph: {
    title: "Raphaël Bessin - Software Engineer",
    description,
    siteName: "Raphaël Bessin",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Raphaël Bessin - Software Engineer",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
