'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { awardsData, type AwardItem } from '../data/dummyData';
import Image from 'next/image';
import { Award, Sparkles, X, ZoomIn } from 'lucide-react';
import ClickDiscoverWrapper from './wrappers/ClickDiscoverWrapper';
import ModalPortal from './ModalPortal';

export default function HallOfFameSection() {
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);

  const spotlightAward = awardsData.find((a) => a.tier === 'spotlight' || a.aspect === 'square');
  const highlightAwards = awardsData.filter((a) => a.tier === 'highlight');
  const archiveAwards = awardsData.filter(
    (a) => a.id !== spotlightAward?.id && a.tier !== 'highlight',
  );

  useEffect(() => {
    if (!selectedAward) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedAward(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [selectedAward]);

  return (
    <section id="hall-of-fame" className="py-20 sm:py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-sm font-bold text-brand-orange uppercase tracking-wider mb-2">
            Hall of Fame
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            수상 내역
          </h3>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300 break-keep">
            아이들의 성장이 곧 저의 성장이었습니다. 치열하게 도전하며 맺은 결실들을 상장 원문과 함께 기록합니다.
          </p>
        </motion.div>

        <div className="space-y-8">
          {/* 1. International Spotlight (1:1 정사각형 대표 수상작 전용 와이드 카드) */}
          {spotlightAward && (
            <ClickDiscoverWrapper>
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedAward(spotlightAward)}
                aria-label={`${spotlightAward.title} 크게 보기`}
                className="w-full text-left group relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-amber-500/35 shadow-lg hover:shadow-2xl hover:border-amber-400/60 transition-all duration-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
              >
                <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-amber-400/10 blur-3xl group-hover:bg-amber-400/20 transition-colors duration-500" />
                <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr] items-center gap-6 sm:gap-8 p-5 sm:p-7 lg:p-8">
                  <div className="relative aspect-square w-full max-w-[280px] md:max-w-none mx-auto rounded-2xl overflow-hidden bg-slate-950 border border-amber-400/40 p-2 shadow-inner">
                    <div className="relative w-full h-full rounded-xl overflow-hidden">
                      <Image
                        src={spotlightAward.image}
                        alt={spotlightAward.title}
                        fill
                        sizes="(max-width: 768px) 280px, 300px"
                        className="object-contain group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-center min-w-0">
                    <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/35 text-amber-300 text-xs font-bold tracking-wider mb-4">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{spotlightAward.badge ?? 'FEATURED AWARD'} · {spotlightAward.date}</span>
                    </div>

                    <h4 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold text-white leading-snug break-keep">
                      {spotlightAward.title}
                    </h4>

                    {spotlightAward.subtitle && (
                      <p className="mt-2.5 text-sm sm:text-base text-amber-100/85 font-medium break-keep">
                        {spotlightAward.subtitle}
                      </p>
                    )}

                    <p className="mt-4 text-sm text-slate-300/90 leading-relaxed break-keep max-w-2xl">
                      교실의 일상과 경청의 미학을 AI 예술로 재해석해 국제 AI 어워즈 Best AI Art 부문 은상을 수상한 대표작입니다.
                    </p>

                    <div className="mt-6 inline-flex items-center gap-2 self-start px-4 py-2 rounded-xl bg-amber-400/15 group-hover:bg-amber-400 text-amber-300 group-hover:text-slate-950 border border-amber-400/35 font-bold text-sm transition-colors duration-300">
                      <ZoomIn className="w-4 h-4" />
                      <span>수상작 크게 보기</span>
                    </div>
                  </div>
                </div>
              </motion.button>
            </ClickDiscoverWrapper>
          )}

          {/* 2. Representative National & 2026 Highlights (대칭 2열 와이드 카드) */}
          {highlightAwards.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {highlightAwards.map((award, index) => (
                <motion.button
                  key={award.id}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.08 + index * 0.06 }}
                  onClick={() => setSelectedAward(award)}
                  aria-label={`${award.title} 상장 크게 보기`}
                  className="w-full h-full text-left group flex flex-col sm:flex-row items-stretch bg-gradient-to-br from-amber-50/60 via-white to-slate-50/80 dark:from-slate-800/95 dark:via-slate-800/80 dark:to-slate-900 rounded-2xl border border-amber-200/70 dark:border-amber-500/25 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                >
                  {/* Matted Certificate Frame (비율 보존 · 테두리/직인 잘림 없음) */}
                  <div className="relative sm:w-44 lg:w-48 shrink-0 bg-slate-100/90 dark:bg-slate-950/70 p-3.5 sm:p-4 flex items-center justify-center border-b sm:border-b-0 sm:border-r border-slate-200/70 dark:border-slate-700/70">
                    <div className="relative w-full max-w-[190px] sm:max-w-none aspect-[3/4] rounded-lg overflow-hidden bg-white dark:bg-slate-900 border border-amber-300/50 dark:border-amber-500/30 shadow-sm">
                      <Image
                        src={award.image}
                        alt={award.title}
                        fill
                        sizes="(max-width: 640px) 190px, 192px"
                        className="object-contain p-1.5 group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      />
                    </div>
                  </div>

                  {/* Metadata Column */}
                  <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 min-w-0">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        {award.badge && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 text-xs font-bold">
                            <Award className="w-3.5 h-3.5" />
                            {award.badge}
                          </span>
                        )}
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                          {award.date}
                        </span>
                      </div>

                      <h4 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug break-keep group-hover:text-brand-navy dark:group-hover:text-brand-sky transition-colors">
                        {award.title}
                      </h4>

                      {award.subtitle && (
                        <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed break-keep">
                          {award.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-700/60 inline-flex items-center gap-1.5 text-xs font-bold text-brand-navy dark:text-brand-sky">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>상장 원본 크게 보기</span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          )}

          {/* 3. Certificate Archive Grid (정확히 3×3 균일 그리드 · 모든 칸 높이 통일) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {archiveAwards.map((award, index) => (
              <motion.button
                key={award.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(index, 8) * 0.04 }}
                onClick={() => setSelectedAward(award)}
                aria-label={`${award.title} 상장 크게 보기`}
                className="w-full h-full text-left group flex flex-col bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/85 dark:border-slate-700/80 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
              >
                {/* Uniform Matted Certificate Showcase Frame */}
                <div className="relative aspect-[3/4] w-full bg-gradient-to-b from-slate-50 via-slate-100/70 to-slate-100 dark:from-slate-900 dark:to-slate-950 p-4 sm:p-5 overflow-hidden">
                  {/* Subtle museum-style gold frame mat */}
                  <div className="relative w-full h-full rounded-lg bg-white dark:bg-slate-900 border border-amber-300/45 dark:border-amber-500/25 shadow-sm overflow-hidden">
                    <Image
                      src={award.image}
                      alt={award.title}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 768px) 46vw, 30vw"
                      className="object-contain p-2 group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                  </div>

                  {/* Subtle Hover Zoom Indicator */}
                  <div className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/75 text-white text-[11px] font-semibold backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <ZoomIn className="w-3 h-3" />
                    <span>확대</span>
                  </div>
                </div>

                {/* Clean Structured Caption Footer (상장 하단 직인을 가리지 않음) */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between border-t border-slate-100 dark:border-slate-700/70">
                  <div>
                    <span className="inline-block text-xs font-bold text-amber-600 dark:text-amber-400 tracking-wide tabular-nums mb-1.5">
                      {award.date}
                    </span>
                    <h4 className="text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white leading-snug break-keep group-hover:text-brand-navy dark:group-hover:text-brand-sky transition-colors line-clamp-2">
                      {award.title}
                    </h4>
                  </div>

                  {award.subtitle && (
                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-snug break-keep line-clamp-1">
                      {award.subtitle}
                    </p>
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Image Modal */}
      <ModalPortal lockScroll={Boolean(selectedAward)}>
        <AnimatePresence>
          {selectedAward && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedAward.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAward(null)}
              className="fixed inset-0 z-[240] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            >
              <button
                type="button"
                onClick={() => setSelectedAward(null)}
                aria-label="상장 크게 보기 닫기"
                className="absolute top-6 right-6 p-3 bg-black/50 hover:bg-black/80 rounded-full text-white transition-all z-[110] cursor-pointer"
              >
                <X className="w-7 h-7" />
              </button>
              <motion.div
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-auto h-auto max-w-5xl max-h-[92vh] flex flex-col justify-center items-center gap-3"
              >
                <Image
                  src={selectedAward.image}
                  alt={selectedAward.title}
                  width={1200}
                  height={selectedAward.aspect === 'square' ? 1200 : 1600}
                  sizes="(max-width: 1024px) 95vw, 900px"
                  className="max-w-full max-h-[80vh] w-auto h-auto object-contain rounded-xl shadow-2xl"
                />
                <div className="text-center px-5 py-2.5 rounded-xl bg-slate-900/85 border border-white/10 backdrop-blur-md max-w-xl">
                  <p className="text-amber-400 text-xs font-semibold tracking-wider tabular-nums">
                    {selectedAward.date}
                  </p>
                  <p className="text-white text-sm sm:text-base font-bold break-keep mt-0.5">
                    {selectedAward.title}
                  </p>
                  {selectedAward.subtitle && (
                    <p className="text-slate-300 text-xs sm:text-sm mt-0.5 break-keep">
                      {selectedAward.subtitle}
                    </p>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </ModalPortal>
    </section>
  );
}
