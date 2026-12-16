import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const description =
  "Computer Science student at Northeastern University Honors College building well-crafted, genuinely useful software.";

export const metadata: Metadata = {
  metadataBase: new URL("https://raphaelbessin.com"),
  title: "Raphaël Bessin - Software Engineer",
  description,
  openGraph: {
    title: "Raphaël Bessin - Software Engineer",
    description,
    siteName: "Raphaël Bessin",
    images: [
      {
        url: "/profile.jpg",
        width: 300,
        height: 300,
        alt: "Raphaël Bessin",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Raphaël Bessin - Software Engineer",
    description,
    images: ["/profile.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrument.variable}`}
    >
      <head>
        {/* Some browser extensions inject attributes into the first <script>
            in <head> before React hydrates; that's not a real mismatch. */}
        <script
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
          (function() {
            try {
              var theme = localStorage.getItem('theme');
              if (!theme) {
                theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
              }
              document.documentElement.setAttribute('data-theme', theme);
            } catch (e) {}
          })();
        `,
          }}
        />
      </head>
      <body className="antialiased">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
