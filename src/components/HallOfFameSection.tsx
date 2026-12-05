'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { awardsData, type AwardItem } from '../data/dummyData';
import Image from 'next/image';
import { X } from 'lucide-react';
import ClickDiscoverWrapper from './wrappers/ClickDiscoverWrapper';
import ModalPortal from './ModalPortal';

export default function HallOfFameSection() {
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);

  useEffect(() => {
    if (!selectedAward) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedAward(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [selectedAward]);

  return (
    <section id="hall-of-fame" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold text-brand-orange uppercase tracking-wider mb-2">Hall of Fame</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            수상 내역
          </h3>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-300 break-keep">
            아이들의 성장이 곧 저의 성장이었습니다. 치열하게 도전하며 맺은 결실들을 기록합니다.
          </p>
        </motion.div>

        {/* Masonry-like Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {awardsData.map((award, index) => {
            const isSquare = award.aspect === 'square';
            const card = (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: Math.min(index, 7) * 0.04 }}
                className="break-inside-avoid relative group shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer mb-8"
                onClick={() => setSelectedAward(award)}
              >
                {/* Premium Certificate Frame Design */}
                <div
                  className={`relative p-2 sm:p-3 rounded-md border overflow-hidden flex flex-col justify-center items-center ${
                    isSquare
                      ? 'aspect-square bg-slate-950 border-amber-500/40'
                      : 'aspect-[1/1.414] bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {/* Inner Gold Line Accent */}
                  <div
                    className={`absolute inset-2 sm:inset-3 border z-10 pointer-events-none rounded-sm ${
                      isSquare
                        ? 'border-amber-400/50'
                        : 'border-amber-200/60 dark:border-amber-500/30'
                    }`}
                  />

                  {/* The Certificate / Award Image */}
                  <div
                    className={`relative w-full h-full ${
                      isSquare
                        ? 'p-1.5 sm:p-2 bg-slate-950'
                        : 'p-3 sm:p-4 bg-slate-50/50 dark:bg-slate-900/50'
                    }`}
                  >
                    <Image
                      src={award.image}
                      alt={award.title}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                      className={`${
                        isSquare ? 'object-contain p-1.5 sm:p-2' : 'object-cover p-3 sm:p-4'
                      } group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
                    />
                  </div>
                </div>

                {/* Overlay Text Information (모바일/터치 환경 상시 표시, 데스크톱 호버 시 강조) */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/35 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 sm:p-6 rounded-md">
                  <span className="text-amber-400 font-semibold text-xs sm:text-sm mb-1 tracking-wider">{award.date}</span>
                  <h4 className="text-white font-bold text-base sm:text-lg leading-snug drop-shadow-md break-keep">{award.title}</h4>
                  {award.subtitle && (
                    <p className="text-slate-200 text-xs sm:text-sm mt-1 leading-snug break-keep">
                      {award.subtitle}
                    </p>
                  )}
                </div>
              </motion.div>
            );

            // 첫 번째 상장에 이스터에그 적용
            if (index === 0) {
              return (
                <ClickDiscoverWrapper key={award.id}>
                  {card}
                </ClickDiscoverWrapper>
              );
            }
            return card;
          })}
        </div>
      </div>

      {/* Image Modal */}
      <ModalPortal lockScroll={Boolean(selectedAward)}>
        <AnimatePresence>
          {selectedAward && (
            <motion.div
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
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-auto h-auto max-w-5xl max-h-[92vh] flex flex-col justify-center items-center gap-3"
            >
              <Image
                src={selectedAward.image}
                alt={selectedAward.title}
                width={1200}
                height={selectedAward.aspect === 'square' ? 1200 : 1600}
                sizes="(max-width: 1024px) 95vw, 900px"
                className="max-w-full max-h-[82vh] w-auto h-auto object-contain rounded-xl shadow-2xl"
              />
              <div className="text-center px-4 py-2 rounded-xl bg-slate-900/80 border border-white/10 backdrop-blur-md">
                <p className="text-amber-400 text-xs font-semibold tracking-wider">{selectedAward.date}</p>
                <p className="text-white text-sm sm:text-base font-bold break-keep">{selectedAward.title}</p>
                {selectedAward.subtitle && (
                  <p className="text-slate-300 text-xs sm:text-sm mt-0.5 break-keep">{selectedAward.subtitle}</p>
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
