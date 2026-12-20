import type { Metadata } from "next";
import "@fontsource-variable/vazirmatn";
import "./globals.css";
import { site } from "@/lib/site";
import { asset } from "@/lib/asset";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | وکالت و مشاوره تخصصی حقوقی`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: ["وکیل کرمان", "موسسه حقوقی آوای عدالت کریمان", "دعاوی ملکی", "مشاوره حقوقی", "علیرضا مجاز"],
  authors: [{ name: site.name }],
  icons: { icon: asset("/assets/favicon.svg") },
  openGraph: { type: "website", locale: "fa_IR", title: site.name, description: site.description, siteName: site.name },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
