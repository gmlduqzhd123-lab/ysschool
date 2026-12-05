'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Sparkles, Gamepad2, Sunrise, Search, Code2, X } from 'lucide-react';
import { SITE_COUNTS } from '@/data/siteMeta';
import ModalPortal from './ModalPortal';

interface Step {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const steps: Step[] = [
  {
    title: '환영합니다! 🎉',
    description: `엽쌤스쿨은 ${SITE_COUNTS.yscodeApps}종 바이브코딩 웹앱, ${SITE_COUNTS.learningGames}종 배움게임, 수업·연수 자료를 한곳에 모은 교육 플랫폼입니다.`,
    icon: <Sparkles className="w-6 h-6 text-amber-500" />,
  },
  {
    title: `엽쌤 개발 웹앱 ${SITE_COUNTS.yscodeApps}종`,
    description: '수업용·업무용·여가용 웹앱을 설치 없이 바로 실행하고, ⭐ 즐겨찾기로 나만의 교실 도구를 모아두세요.',
    icon: <Code2 className="w-6 h-6 text-indigo-500" />,
  },
  {
    title: `${SITE_COUNTS.learningGames}종 배움게임 (PIN 입장)`,
    description: '학생이 3자리 PIN만 입력하거나 QR을 스캔하면 즉시 교과 단원 연계 게임에 입장할 수 있어요.',
    icon: <Gamepad2 className="w-6 h-6 text-emerald-500" />,
  },
  {
    title: '아침 맞이 교실 데스크',
    description: '출근 후 전자칠판에 풀스크린으로 띄우면 시계·타이머·BGM·알림판이 무광고 한 화면에 열립니다.',
    icon: <Sunrise className="w-6 h-6 text-orange-500" />,
  },
  {
    title: 'Ctrl+K 통합 검색 & 수업 HUD',
    description: '어디서든 Ctrl+K로 자료·웹앱·영상을 즉시 검색하고, Alt+C로 수업 타이머·뽑기·판서를 열 수 있어요.',
    icon: <Search className="w-6 h-6 text-blue-500" />,
  },
];

export default function OnboardingTour() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // 자동 팝업으로 진입을 방해하지 않고, 사용자가 '이용 가이드'를 눌렀을 때 온디맨드로 실행합니다.
  useEffect(() => {
    const handleOpen = () => {
      setCurrentStep(0);
      setIsVisible(true);
    };
    window.addEventListener('open-onboarding-tour', handleOpen);
    return () => window.removeEventListener('open-onboarding-tour', handleOpen);
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsVisible(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isVisible]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((p) => p + 1);
    } else {
      setIsVisible(false);
    }
  };

  if (!isVisible) return null;

  const step = steps[currentStep];

  return (
    <ModalPortal lockScroll>
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setIsVisible(false)}
        className="fixed inset-0 z-[120] bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label="엽쌤스쿨 이용 가이드"
      >
        <motion.div
          key={currentStep}
          initial={{ scale: 0.94, opacity: 0, y: 16 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.94, opacity: 0, y: -16 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
        >
          <button
            type="button"
            onClick={() => setIsVisible(false)}
            aria-label="이용 가이드 닫기"
            className="absolute top-3.5 right-3.5 p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Progress */}
          <div className="flex gap-1 px-6 pt-5 pr-12">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                  i <= currentStep ? 'bg-blue-500' : 'bg-slate-200 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>

          {/* Content */}
          <div className="px-6 pt-6 pb-4 text-center">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              {step.icon}
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mb-2">
              {step.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed break-keep">
              {step.description}
            </p>
          </div>

          {/* Actions */}
          <div className="px-6 pb-6 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setIsVisible(false)}
              className="text-xs font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors cursor-pointer"
            >
              닫기
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition-colors active:scale-95 cursor-pointer"
            >
              {currentStep < steps.length - 1 ? (
                <>
                  다음 <ChevronRight className="w-4 h-4" />
                </>
              ) : (
                '시작하기 🚀'
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
    </ModalPortal>
  );
}
