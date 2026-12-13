import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "ChampionEffect — Independent Frontend Study",
  description:
    "Private educational reconstruction of ChampionEffect’s public marketing website. Not affiliated with ChampionEffect. No credentials or personal information are collected.",
  robots: { index: false, follow: false },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="ce-skip">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
