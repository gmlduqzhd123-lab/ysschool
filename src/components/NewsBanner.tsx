'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_COUNTS } from '@/data/siteMeta';

interface NewsItem {
  id: string;
  text: string;
  href: string;
  date: string;
  badge?: string;
}

const NEWS_ITEMS: NewsItem[] = [
  { id: 'news-awards', text: '2026 INAI 국제 AI 어워즈 은상 · 동북아역사재단 독후감 공모전 장려상 수상', href: '/portfolio#hall-of-fame', date: '2026-12', badge: 'AWARD' },
  { id: 'news-library', text: `에듀테크 나눔 서재 업그레이드 · 프롬프트 복사 ${SITE_COUNTS.libraryKnowhow}종 & 도구함 ${SITE_COUNTS.eduTools}종`, href: '/library', date: '2026-12', badge: 'NEW' },
  { id: 'news-swim', text: '2026 여수한려초 수영부 전국대회 계영 신기록 · STEP 지도 연구 & 언론 보도', href: '/portfolio#cv-swimming', date: '2026-12', badge: 'PRESS' },
  { id: 'news-yscode', text: `엽쌤 개발 웹앱 ${SITE_COUNTS.yscodeApps}종 & ${SITE_COUNTS.learningGames}종 배움게임 · AI 프롬프트 놀이터 6단계`, href: '/showcase', date: '2026-12', badge: 'UPDATE' },
];

const DISMISS_KEY = 'ysschool-news-dismissed';

export default function NewsBanner() {
  const pathname = usePathname();
  const isMorningDesk = pathname?.startsWith('/morning');
  const [visible, setVisible] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dismissed = localStorage.getItem(DISMISS_KEY);
    const today = new Date().toISOString().slice(0, 10);
    if (dismissed !== today) {
      requestAnimationFrame(() => setVisible(true));
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 배너 실제 높이를 CSS 변수(--news-banner-h)로 노출해 고정 Header와 겹치지 않도록 연동
  useEffect(() => {
    const root = document.documentElement;
    if (!visible || isMorningDesk) {
      root.style.setProperty('--news-banner-h', '0px');
      return;
    }

    const updateHeight = () => {
      const h = bannerRef.current?.offsetHeight ?? 0;
      root.style.setProperty('--news-banner-h', `${h}px`);
    };

    const frame = requestAnimationFrame(updateHeight);
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && bannerRef.current) {
      observer = new ResizeObserver(updateHeight);
      observer.observe(bannerRef.current);
    }
    window.addEventListener('resize', updateHeight);

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('resize', updateHeight);
      root.style.setProperty('--news-banner-h', '0px');
    };
  }, [visible, isMorningDesk]);

  useEffect(() => {
    if (!visible) return;
    const timer = setInterval(() => {
      setCurrentIdx((p) => (p + 1) % NEWS_ITEMS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [visible]);

  const dismiss = () => {
    setVisible(false);
    document.documentElement.style.setProperty('--news-banner-h', '0px');
    localStorage.setItem(DISMISS_KEY, new Date().toISOString().slice(0, 10));
  };

  if (!visible || isMorningDesk) return null;

  const item = NEWS_ITEMS[currentIdx];

  return (
    <div
      ref={bannerRef}
      data-print-hide
      className={`fixed top-0 left-0 right-0 z-[55] bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white overflow-hidden transition-all duration-300 ${
        isScrolled ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="max-w-7xl mx-auto pl-3 pr-9 sm:px-10 py-2 flex items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm">
        <Sparkles className="w-3.5 h-3.5 shrink-0 animate-pulse" aria-hidden="true" />
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-1.5 sm:gap-2 min-w-0"
          >
            {item.badge && (
              <span className="px-1.5 py-0.5 rounded bg-white/20 text-[10px] font-black uppercase shrink-0">
                {item.badge}
              </span>
            )}
            <Link href={item.href} className="font-semibold hover:underline underline-offset-2 truncate">
              {item.text}
            </Link>
            <ArrowRight className="w-3 h-3 shrink-0" aria-hidden="true" />
          </motion.div>
        </AnimatePresence>
        <button
          type="button"
          onClick={dismiss}
          className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-white/20 transition-colors cursor-pointer"
          aria-label="오늘 공지 배너 닫기"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
