import type { Metadata } from "next";
import TypeFixerClient from "@/components/TypeFixerClient";

export const metadata: Metadata = {
  title: "Keyboard Type Fixer — ตัวแปลงพิมพ์ผิดแป้น (EN ↔ TH)",
  description:
    "เครื่องมือแปลงข้อความที่พิมพ์ผิดแป้นอัตโนมัติ เช่น l;ylfu → สวัสดี | รองรับ EN ↔ TH",
  openGraph: {
    title: "Keyboard Type Fixer — ตัวแปลงพิมพ์ผิดแป้น (EN ↔ TH)",
    description:
      "แปลงข้อความพิมพ์ผิดแป้นอัตโนมัติ (EN ↔ TH) เช่น l;ylfu → สวัสดี",
    url: "https://typefixer.pargorn.com",
    siteName: "Keyboard Type Fixer",
    images: [
      {
        url: "https://typefixer.pargorn.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Keyboard Type Fixer Preview",
      },
    ],
    locale: "th_TH",
    type: "website",
  },
};

export default async function Home() {
  return <TypeFixerClient />;
}