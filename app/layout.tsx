import type { Metadata, Viewport } from "next";
import { Figtree, Fraunces } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "CoachMate | Trener personalny online i 1:1",
  description:
    "CoachMate pomaga osiągnąć sylwetkę i formę bez skrajnych diet. Trening personalny, plany online, diet coaching i stałe wsparcie.",
  openGraph: {
    title: "CoachMate | Trener personalny",
    description:
      "Nowoczesny trening personalny i opieka online: plan, monitoring i realne efekty.",
    type: "website",
    locale: "pl_PL",
    url: "https://coachmate.example.com",
  },
  metadataBase: new URL("https://coachmate.example.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className={`${figtree.variable} ${fraunces.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
