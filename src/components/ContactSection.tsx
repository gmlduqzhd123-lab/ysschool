"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, Sparkles, Copy, Check, MessageCircle, FileText } from "lucide-react";

type CopyKey = "email" | "kakao" | "template";

const INQUIRY_TEMPLATE = `[연수/강연/공연 의뢰]
- 기관/학교명: 
- 희망 일시: 
- 대상 및 인원: 
- 요청 주제: 
- 담당자 연락처: `;

export default function ContactSection() {
  const [copiedKey, setCopiedKey] = useState<CopyKey | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async (key: CopyKey, text: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopiedKey(key);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0f1d3d 0%, #1a2f5e 40%, #162a52 100%)" }}
    >
      {/* Decorative gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8"
        >
          <Sparkles className="h-4 w-4 text-sky-300" />
          <span className="text-sm font-medium text-sky-200">
            Collaboration
          </span>
        </motion.div>

        {/* Main copy */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6"
        >
          미래 교육을 향한 끝없는 도전,
          <br />
          <span className="bg-gradient-to-r from-sky-300 via-blue-300 to-indigo-300 bg-clip-text text-transparent">
            엽쌤과 함께 하실래요?
          </span>
        </motion.h2>

        {/* Sub copy */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          강의, 교사 연수, 에듀테크 컨설팅 및 다양한 협업 제안을 환영합니다.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <a
            href="mailto:gmlduqzhd@naver.com"
            className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-300 hover:to-blue-400 text-white font-bold text-lg px-10 py-5 rounded-2xl shadow-lg shadow-sky-500/25 hover:shadow-sky-400/40 transition-all duration-300 hover:-translate-y-0.5"
          >
            {/* Glow effect behind button */}
            <span className="absolute inset-0 rounded-2xl bg-gradient-to-r from-sky-400 to-blue-500 opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300" />
            <Mail className="h-6 w-6 relative z-10" />
            <span className="relative z-10">✉️ 엽쌤에게 메일 보내기</span>
          </a>
        </motion.div>

        {/* 원클릭 복사 액션 버튼 (웹메일 사용자 및 빠른 의뢰용) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.42 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2.5"
        >
          <button
            type="button"
            onClick={() => handleCopy("email", "gmlduqzhd@naver.com")}
            aria-label="이메일 주소 복사"
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
              copiedKey === "email"
                ? "bg-emerald-500/20 border-emerald-400/60 text-emerald-200"
                : "bg-white/10 hover:bg-white/15 border-white/20 text-slate-100"
            }`}
          >
            {copiedKey === "email" ? (
              <Check className="w-4 h-4 text-emerald-300" />
            ) : (
              <Copy className="w-4 h-4 text-sky-300" />
            )}
            <span>{copiedKey === "email" ? "이메일 복사 완료!" : "이메일 복사"}</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopy("kakao", "yeop24")}
            aria-label="카카오톡 ID 복사"
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
              copiedKey === "kakao"
                ? "bg-emerald-500/20 border-emerald-400/60 text-emerald-200"
                : "bg-white/10 hover:bg-white/15 border-white/20 text-slate-100"
            }`}
          >
            {copiedKey === "kakao" ? (
              <Check className="w-4 h-4 text-emerald-300" />
            ) : (
              <MessageCircle className="w-4 h-4 text-amber-300" />
            )}
            <span>{copiedKey === "kakao" ? "카카오톡 ID 복사 완료!" : "카카오톡 ID 복사"}</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopy("template", INQUIRY_TEMPLATE)}
            aria-label="연수·강연 의뢰 양식 복사"
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
              copiedKey === "template"
                ? "bg-emerald-500/20 border-emerald-400/60 text-emerald-200"
                : "bg-white/10 hover:bg-white/15 border-white/20 text-slate-100"
            }`}
          >
            {copiedKey === "template" ? (
              <Check className="w-4 h-4 text-emerald-300" />
            ) : (
              <FileText className="w-4 h-4 text-indigo-300" />
            )}
            <span>{copiedKey === "template" ? "의뢰 양식 복사 완료!" : "연수·강연 의뢰 양식 복사"}</span>
          </button>
        </motion.div>

        {/* Subtle bottom decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 flex items-center justify-center gap-3 text-slate-300 text-sm"
        >
          <span className="w-12 h-px bg-slate-500/50" />
          <span>gmlduqzhd@naver.com · KakaoTalk: yeop24</span>
          <span className="w-12 h-px bg-slate-500/50" />
        </motion.div>
      </div>
    </section>
  );
}
