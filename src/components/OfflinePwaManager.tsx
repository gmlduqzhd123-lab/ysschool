'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WifiOff, Wifi, X } from 'lucide-react';

export default function OfflinePwaManager() {
  const [isOffline, setIsOffline] = useState(false);
  const [showOnlineToast, setShowOnlineToast] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const onlineTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // 1. Service Worker 등록 (이미 로드가 끝난 뒤 마운트되어도 즉시 등록)
    const registerSw = () => {
      navigator.serviceWorker
        .register('/sw.js')
        .catch((err) => {
          console.warn('[SW Registration Failed]', err);
        });
    };

    let boundLoadListener = false;
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      if (document.readyState === 'complete') {
        registerSw();
      } else {
        window.addEventListener('load', registerSw);
        boundLoadListener = true;
      }
    }

    // 2. 온라인/오프라인 네트워크 이벤트 리스너
    const handleOnline = () => {
      setIsOffline(false);
      setShowOnlineToast(true);
      if (onlineTimerRef.current) clearTimeout(onlineTimerRef.current);
      onlineTimerRef.current = setTimeout(() => setShowOnlineToast(false), 3000);
    };

    const handleOffline = () => {
      setIsOffline(true);
      setDismissed(false);
    };

    // 초기 오프라인 상태 체크 (React 19 effect lint 준수)
    let frameId: number | null = null;
    if (typeof window !== 'undefined' && !navigator.onLine) {
      frameId = requestAnimationFrame(() => setIsOffline(true));
    }

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
      if (boundLoadListener) {
        window.removeEventListener('load', registerSw);
      }
      if (onlineTimerRef.current) {
        clearTimeout(onlineTimerRef.current);
      }
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <>
      {/* 1. 오프라인 모드 안내 배너 */}
      <AnimatePresence>
        {isOffline && !dismissed && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-0 inset-x-0 z-[300] bg-slate-900/95 border-b border-amber-500/40 text-white px-4 py-2.5 backdrop-blur-md shadow-lg"
          >
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-lg bg-amber-500/20 text-amber-400">
                  <WifiOff className="w-4 h-4" />
                </span>
                <span className="font-bold text-amber-300">오프라인 모드:</span>
                <span className="text-slate-300">
                  인터넷 연결이 끊어졌지만, 캐시된 수업 도구와 배움게임은 정상 동작합니다.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDismissed(true)}
                className="p-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
                aria-label="닫기"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. 온라인 재연결 토스트 알림 */}
      <AnimatePresence>
        {showOnlineToast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-[300] bg-emerald-600 text-white px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-bold"
          >
            <Wifi className="w-4 h-4" />
            <span>네트워크가 다시 연결되었습니다.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
