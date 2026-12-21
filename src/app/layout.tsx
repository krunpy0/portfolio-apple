import { LanguageProvider } from "@/components/language";
import type { Metadata, Viewport } from "next";
import { Header } from "@/components/header";
import { Contacts } from "@/components/contacts";
import "@fontsource-variable/geist";
import "@/motion/motion.css";
import "@/motion/moment.css";
import "./globals.css";

const title = "krunpy | Fullstack-разработчик";
const description = "Портфолио krunpy. Дневник настроения Moodila, поиск компаний ScanINN и Telegram-бот F1 Notify Bot.";
const share = { title, description, images: process.env.SITE_URL ? ["/images/krunpy.jpg"] : undefined };

export const metadata: Metadata = {
  metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
  title: { default: title, template: "%s | krunpy" },
  description,
  other: { "page-type": "software", "site-kind": "software" },
  openGraph: { ...share, type: "website", locale: "ru_RU" },
  twitter: { ...share, card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark", viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" data-type="software" data-motion="on" data-radius="soft" data-buttons="tonal" data-scroll-behavior="smooth">
      <body>
        <LanguageProvider>
          <Header />
          <main id="top">{children}</main>
          <Contacts />
        </LanguageProvider>
      </body>
    </html>
  );
}
