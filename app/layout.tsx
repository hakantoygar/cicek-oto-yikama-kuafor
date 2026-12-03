import type { Metadata } from "next";
import { site } from "../lib/site";
import "./globals.css";

const description = "Çiçek Oto Yıkama Kuaför, Borlu Sanayi Sitesi, Köprübaşı / Manisa. Oto yıkama ve araç temizliği için Ramazan Çiçek ile iletişime geçin.";

export const metadata: Metadata = {
  title: site.name + " | Köprübaşı, Manisa",
  description,
  icons: { icon: { url: "/images/cicek-kartvizit-favicon.png", type: "image/png", sizes: "64x64" } },
  openGraph: { title: site.name, description, locale: "tr_TR", type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="tr"><body>{children}</body></html>;
}
