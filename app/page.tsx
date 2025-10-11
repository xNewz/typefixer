"use client";

import React, { useState } from "react";
import { en2th, th2en } from "@/components/keymap";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Keyboard Type Fixer — ตัวแปลงพิมพ์ผิดแป้น (EN ↔ TH)",
  description:
    "เครื่องมือแปลงข้อความที่พิมพ์ผิดแป้นอัตโนมัติ เช่น l;ylfu → สวัสดี | รองรับ EN ↔ TH ด้วย Next.js + Tailwind",
  openGraph: {
    title: "Keyboard Type Fixer — ตัวแปลงพิมพ์ผิดแป้น (EN ↔ TH)",
    description:
      "แปลงข้อความพิมพ์ผิดแป้นอัตโนมัติ (EN ↔ TH) เช่น l;ylfu → สวัสดี โดย Next.js + Tailwind",
    url: "https://typefixer.pargorn.com",
    siteName: "Keyboard Type Fixer",
    // images: [
    //   {
    //     url: "https://typefixer.pargorn.com/og-image.png",
    //     width: 1200,
    //     height: 630,
    //     alt: "Keyboard Type Fixer Preview",
    //   },
    // ],
    locale: "th_TH",
    type: "website",
  },
};

export default function Page() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"auto" | "en2th" | "th2en">("auto");

  function detectDirection(text: string): "en2th" | "th2en" | "none" {
    let thCount = 0,
      enLike = 0;
    for (const ch of text) {
      if (/\p{Script=Thai}/u.test(ch)) thCount++;
      if (/[A-Za-z0-9\[\];',.\/\\=\-]/.test(ch)) enLike++;
    }
    if (thCount === 0 && enLike > 0) return "en2th";
    if (enLike === 0 && thCount > 0) return "th2en";
    return "none";
  }

  function convert(text: string, dir: "en2th" | "th2en") {
    const map = dir === "en2th" ? en2th : th2en;
    return [...text].map((ch) => map[ch] ?? ch).join("");
  }

  function handleConvert() {
    if (!input) return setOutput("");
    if (mode === "auto") {
      const d = detectDirection(input);
      setOutput(convert(input, d === "none" ? "en2th" : d));
    } else {
      setOutput(convert(input, mode));
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900 px-6 py-10 flex flex-col items-center">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-lg p-6 sm:p-10 transition-all duration-300 hover:shadow-xl">
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-3 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-violet-500">
          Keyboard Type Fixer
        </h1>
        <p className="text-gray-500 text-center text-sm sm:text-base mb-6">
          ตัวแปลงพิมพ์ผิดแป้นอัตโนมัติ (EN ↔ TH)
          <br />
          <span className="text-gray-700">เช่น</span> <code>l;ylfu → สวัสดี</code>
        </p>

        {/* ปุ่มเลือกโหมด */}
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {(["auto", "en2th", "th2en"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-4 py-2 rounded-full border transition-all text-sm sm:text-base font-medium shadow-sm ${
                mode === m
                  ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-700"
              }`}
            >
              {m === "auto" ? "Auto" : m === "en2th" ? "EN → TH" : "TH → EN"}
            </button>
          ))}
        </div>

        {/* Input */}
        <textarea
          className="w-full h-40 sm:h-48 border border-gray-300 rounded-2xl p-4 text-base resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
          placeholder="พิมพ์ข้อความที่ลืมเปลี่ยนภาษา เช่น l;ylfu หรือ สวัสดี"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        {/* ปุ่มแปลง */}
        <div className="flex justify-center mt-4">
          <button
            onClick={handleConvert}
            className="px-6 py-2 sm:px-8 sm:py-3 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-white font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all"
          >
            แปลงข้อความ
          </button>
        </div>

        {/* Output */}
        <div className="mt-6">
          <label className="font-semibold text-gray-700 block mb-2">
            ผลลัพธ์
          </label>
          <textarea
            className="w-full h-40 sm:h-48 border border-gray-300 bg-gray-50 rounded-2xl p-4 text-base resize-none focus:outline-none"
            readOnly
            value={output}
            placeholder="ผลลัพธ์จะปรากฏที่นี่..."
          />
        </div>

        <div className="text-center mt-6 text-xs text-gray-400">
          © 2025 <span className="font-semibold text-gray-500">TypeFixer</span> — built with ❤️ using Next.js + Tailwind
        </div>
      </div>
    </div>
  );
}