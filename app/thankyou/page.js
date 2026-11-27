"use client";

import ModernLayout from "@/components/layout/ModernLayout";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Check, Home } from "lucide-react";

export default function ThankYouPage() {
  const router = useRouter();

  // Sparkle effect on mousemove
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (Math.random() > 0.95) createSparkle(e.clientX, e.clientY);
    };

    const createSparkle = (x, y) => {
      const sparkle = document.createElement("div");
      sparkle.style.cssText = `
        position: fixed;
        width: 4px;
        height: 4px;
        background: #ff5c00;
        border-radius: 50%;
        pointer-events: none;
        z-index: 1000;
        left: ${x}px;
        top: ${y}px;
        animation: tempSparkle 1s ease-out forwards;
      `;
      document.body.appendChild(sparkle);
      setTimeout(() => sparkle.remove(), 1000);
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <ModernLayout>
      <div className="relative min-h-[calc(100vh-90px)] flex items-center justify-center px-4 py-16 overflow-hidden bg-gradient-to-br from-[#0a1c4c] via-[#1a2b5c] to-[#0a1c4c]">
        {/* Background Shapes */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute w-20 h-20 rounded-full bg-[#ff5c00]/10 top-[20%] left-[10%] animate-bounce" style={{ animationDuration: "6s" }} />
          <div className="absolute w-32 h-32 rounded-full bg-[#ff5c00]/10 top-[60%] right-[15%] animate-bounce" style={{ animationDuration: "7s", animationDelay: "1s" }} />
          <div className="absolute w-16 h-16 rounded-full bg-[#ff5c00]/10 bottom-[20%] left-[20%] animate-bounce" style={{ animationDuration: "5s", animationDelay: "2s" }} />
          <div className="absolute w-24 h-24 rounded-full bg-[#ff5c00]/10 top-[10%] right-[30%] animate-bounce" style={{ animationDuration: "6.5s", animationDelay: "0.5s" }} />
        </div>

        {/* Main Card */}
        <div className="relative z-10 w-full max-w-lg rounded-2xl bg-white/95 backdrop-blur-md border border-white/20 px-6 py-12 sm:px-10 sm:py-14 text-center shadow-2xl">
          <div className="w-20 h-20 rounded-full bg-[#ff5c00] mx-auto mb-7 flex items-center justify-center shadow-lg shadow-[#ff5c00]/30 animate-pulse">
            <Check className="w-10 h-10 text-white stroke-[3]" />
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0a1c4c] mb-4 tracking-tight">
            Thank You!
          </h1>
          <p className="text-base sm:text-lg text-[#0a1c4c]/80 leading-relaxed mb-9">
            We appreciate your time and effort. Your submission has been
            received successfully and we'll get back to you soon.
          </p>

          <button
            type="button"
            onClick={() => {
              setTimeout(() => router.push("/"), 300);
            }}
            className="inline-flex items-center justify-center gap-2.5 px-9 py-3.5 rounded-full bg-gradient-to-r from-[#ff5c00] to-[#ff7a33] text-white text-base sm:text-lg font-semibold shadow-lg shadow-[#ff5c00]/30 hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <Home className="w-5 h-5" />
            <span>Back to Home</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes tempSparkle {
          0% {
            opacity: 1;
            transform: scale(0) rotate(0deg);
          }
          50% {
            opacity: 1;
            transform: scale(1) rotate(180deg);
          }
          100% {
            opacity: 0;
            transform: scale(0) rotate(360deg);
          }
        }
      `}</style>
    </ModernLayout>
  );
}
