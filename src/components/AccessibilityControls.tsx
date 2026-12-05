'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Accessibility, Plus, Minus, Eye, RotateCcw } from 'lucide-react';

const FONT_SIZE_KEY = 'ysschool-font-size';
const CONTRAST_KEY = 'ysschool-high-contrast';

interface AccessibilityControlsProps {
  compact?: boolean;
}

export default function AccessibilityControls({ compact = false }: AccessibilityControlsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [fontScale, setFontScale] = useState(100);
  const [highContrast, setHighContrast] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedSize = localStorage.getItem(FONT_SIZE_KEY);
    const savedContrast = localStorage.getItem(CONTRAST_KEY);
    if (savedSize) {
      const s = parseInt(savedSize, 10);
      if (!Number.isNaN(s) && s >= 80 && s <= 140) {
        requestAnimationFrame(() => setFontScale(s));
        document.documentElement.style.fontSize = `${s}%`;
      }
    }
    if (savedContrast === 'true') {
      requestAnimationFrame(() => setHighContrast(true));
      document.documentElement.classList.add('high-contrast');
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen]);

  const changeFontSize = (delta: number) => {
    setFontScale((prev) => {
      const next = Math.max(80, Math.min(140, prev + delta));
      document.documentElement.style.fontSize = `${next}%`;
      localStorage.setItem(FONT_SIZE_KEY, String(next));
      return next;
    });
  };

  const resetAccessibility = () => {
    setFontScale(100);
    setHighContrast(false);
    document.documentElement.style.fontSize = '100%';
    document.documentElement.classList.remove('high-contrast');
    localStorage.setItem(FONT_SIZE_KEY, '100');
    localStorage.setItem(CONTRAST_KEY, 'false');
  };

  const toggleContrast = () => {
    setHighContrast((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('high-contrast');
      } else {
        document.documentElement.classList.remove('high-contrast');
      }
      localStorage.setItem(CONTRAST_KEY, String(next));
      return next;
    });
  };

  const isModified = fontScale !== 100 || highContrast;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="접근성 설정"
        title="접근성 설정 (글꼴 크기·고대비)"
        className={`relative flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
          compact ? 'p-1.5' : 'p-2'
        } ${
          isOpen || isModified
            ? 'bg-brand-sky/15 text-brand-navy dark:text-brand-sky border border-brand-sky/40'
            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
      >
        <Accessibility className={compact ? 'w-4 h-4' : 'w-4 h-4 sm:w-5 sm:h-5'} />
        {isModified && (
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-500" />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 z-50 w-52 p-3 rounded-2xl bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl border border-slate-200 dark:border-slate-700 shadow-2xl space-y-2.5"
          >
            <div className="flex items-center justify-between px-0.5">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                화면 접근성
              </span>
              {isModified && (
                <button
                  type="button"
                  onClick={resetAccessibility}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-brand-navy dark:hover:text-brand-sky cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  초기화
                </button>
              )}
            </div>

            {/* 글꼴 크기 */}
            <div className="flex items-center justify-between gap-2 bg-slate-50 dark:bg-slate-900/60 p-1.5 rounded-xl">
              <button
                type="button"
                onClick={() => changeFontSize(-10)}
                className="w-8 h-8 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors cursor-pointer"
                aria-label="글꼴 축소"
              >
                <Minus className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />
              </button>
              <span className="text-xs font-extrabold text-slate-700 dark:text-slate-200 text-center">
                글자 {fontScale}%
              </span>
              <button
                type="button"
                onClick={() => changeFontSize(10)}
                className="w-8 h-8 rounded-lg bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors cursor-pointer"
                aria-label="글꼴 확대"
              >
                <Plus className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />
              </button>
            </div>

            {/* 고대비 */}
            <button
              type="button"
              onClick={toggleContrast}
              className={`w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                highContrast
                  ? 'bg-yellow-400 text-black'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>고대비 모드 {highContrast ? 'ON' : 'OFF'}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
