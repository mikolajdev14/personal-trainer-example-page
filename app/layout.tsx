import type { Metadata, Viewport } from "next";
import { Anton, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const display = Anton({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const sans = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-mono",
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

// Applies the stored or system theme before first paint so the ground never flashes.
const themeBootstrap = `(function(){try{var s=localStorage.getItem("coachmate-theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d){document.documentElement.classList.add("dark")}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body className="font-sans">
        {children}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[60] grain-layer opacity-[0.035] mix-blend-overlay dark:opacity-[0.05]"
        />
      </body>
    </html>
  );
}
