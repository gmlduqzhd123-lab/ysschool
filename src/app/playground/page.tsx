'use client';

import { motion } from 'framer-motion';
import { Rocket } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PromptPlaygroundSection from '@/components/showcase/PromptPlaygroundSection';

export default function PlaygroundPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-sky-50 to-emerald-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Header />

      {/* Hero */}
      <section id="main-content" className="relative pt-32 pb-12 sm:pt-36 sm:pb-16 overflow-hidden">
        <div className="absolute top-0 left-1/3 w-60 h-60 bg-amber-300/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-sky-300/20 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="inline-flex items-center gap-2 bg-amber-100 dark:bg-amber-900/40 border border-amber-200 dark:border-amber-700 rounded-full px-5 py-2 mb-4"
          >
            <Rocket className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <span className="text-sm font-bold text-amber-700 dark:text-amber-300">바이브 코딩 동아리</span>
          </motion.div>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-800 dark:text-white mb-3"
          >
            🤖 AI 프롬프트 놀이터
          </motion.h1>
          <motion.p
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto"
          >
            AI에게 <strong className="text-amber-600 dark:text-amber-400">똑똑하게 질문하는 법</strong>을 빈칸 채우기 게임으로 배워보자!
          </motion.p>
        </div>
      </section>

      {/* 공통 AI 프롬프트 놀이터 컴포넌트 재사용 */}
      <div className="pb-16 sm:pb-24 px-4 sm:px-6">
        <PromptPlaygroundSection showHeroHeader={false} />
      </div>

      <Footer />
    </div>
  );
}
