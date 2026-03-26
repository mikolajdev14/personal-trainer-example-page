import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}
