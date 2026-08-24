"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { generateQRCodeDataURL } from "@/lib/qr";
import { Heart, Sparkles } from "lucide-react";

export default function QRCardPage() {
  const [qrUrl, setQrUrl] = useState<string | null>(null);
  const targetUrl = "https://only-for-you.vercel.app/for/for-you";

  useEffect(() => {
    generateQRCodeDataURL(targetUrl)
      .then(setQrUrl)
      .catch(console.error);
  }, [targetUrl]);

  return (
    <div className="min-h-screen bg-[#050509] flex items-center justify-center p-6 text-white font-sans">
      {/* Postcard Container */}
      <div className="w-full max-w-sm bg-[#0b0710] border border-[#ff4d8d]/30 rounded-3xl p-8 shadow-[0_0_50px_rgba(255,77,141,0.3)] text-center space-y-6 relative overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#ff4d8d] rounded-full blur-[90px] opacity-30" />

        <div className="space-y-2 relative z-10">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#ff9fc3] font-mono flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#ff4d8d]" /> ONLY FOR YOU
          </span>
          <h1 className="text-3xl font-serif-title font-bold text-gradient-pink">
            Có Một Điều Anh Muốn Nói Với Em...
          </h1>
        </div>

        {/* QR Display */}
        <div className="relative z-10 w-48 h-48 mx-auto p-3 bg-white rounded-2xl shadow-xl flex items-center justify-center">
          {qrUrl ? (
            <Image
              src={qrUrl}
              alt="Love Gift QR Code"
              width={180}
              height={180}
              className="w-full h-full object-contain"
            />
          ) : (
            <div className="text-xs text-black/50 font-mono">Loading QR...</div>
          )}
        </div>

        <div className="space-y-1 relative z-10">
          <p className="text-sm font-serif-title italic text-white/90">
            Quét mã nhé ♡
          </p>
          <p className="text-xs text-white/60 font-light">
            Có một món quà khác đang chờ em ở đây.
          </p>
        </div>

        <div className="pt-2 text-center relative z-10">
          <Heart className="w-5 h-5 text-[#ff4d8d] fill-[#ff4d8d] mx-auto animate-pulse" />
        </div>
      </div>
    </div>
  );
}
