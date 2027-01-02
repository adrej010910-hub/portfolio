import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://adrej010910-hub.github.io"),
  title: {
    default: `${siteConfig.name} — разработка сайтов и карточки для маркетплейсов`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Андрей — веб-разработка и дизайн. Сайты для бизнеса, интернет-магазины и карточки товаров для Wildberries и Ozon. Портфолио и контакты.",
  keywords: [
    "разработка сайтов",
    "сайт для бизнеса",
    "интернет-магазин",
    "карточки Wildberries",
    "карточки Ozon",
    "фрилансер портфолио",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "ru_RU",
    title: `${siteConfig.name} — портфолио разработчика`,
    description: siteConfig.subheading,
    images: [{ url: "/portfolio/snezhny-bars-live.jpg", width: 1280, height: 630, alt: "Сайт зоомагазина «Снежный Барс»" }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${manrope.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
