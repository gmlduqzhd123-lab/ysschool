'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Maximize2,
  Minimize2,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Sparkles,
  Music,
  Dices,
  BookOpen,
  CheckCircle2,
  Gamepad2,
  Home,
  Trash2,
  Share2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import Link from 'next/link';
import {
  startAmbientSound,
  stopAmbientSound,
  setAmbientVolume,
} from '@/lib/webAudioAmbient';
import MorningSchoolMealCard from './MorningSchoolMealCard';
import TeacherShareModal from './TeacherShareModal';
import { useBgm } from './BgmContext';
import { playChimeSound } from '@/lib/webAudioEffects';
import { SITE_COUNTS } from '@/data/siteMeta';

type DeskTheme = 'chalkboard' | 'slate' | 'whiteboard';

// 전자칠판 글씨 크기 6단계 프리셋
const FONT_SIZES = [
  'text-base sm:text-lg leading-relaxed',
  'text-lg sm:text-xl leading-relaxed',
  'text-xl sm:text-2xl leading-relaxed font-medium',
  'text-2xl sm:text-3xl leading-relaxed font-semibold',
  'text-3xl sm:text-4xl leading-relaxed font-bold',
  'text-4xl sm:text-5xl leading-snug font-extrabold',
];

const TEMPLATES = [
  {
    label: '📖 아침 독서의 날',
    content: `☀️ 1. 친구들과 눈 맞추며 다정하게 아침 인사 나누기\n📚 2. 좋아하는 책을 꺼내 15분간 조용히 몰입 독서하기\n📝 3. 독서 통장에 오늘 읽은 책 제목과 인상 깊은 한 줄 적기\n🎒 4. 1교시 수업 책과 필기구를 책상 위에 미리 올려두기`,
  },
  {
    label: '🎒 과제 제출 & 준비',
    content: `☀️ 1. 외투와 가방을 사물함에 바르게 정리하기\n📥 2. 어제 숙제와 안내장을 제출 바구니에 바르게 넣기\n✏️ 3. 연필 3자루 깎아두고 1교시 교과서 펼치기\n🌱 4. 교실 창문 열어 신선한 아침 공기 환기하기`,
  },
  {
    label: '🌈 활기찬 하루 시작',
    content: `☀️ 1. 짝꿍에게 "오늘 하루도 힘내자!" 밝게 인사하기\n🎯 2. 오늘 하루 내가 실천할 작은 친절 한 가지 정하기\n🥛 3. 물 한 잔 마시고 바른 자세로 자리에 앉기\n💡 4. 오늘의 질문: 오늘 학교에서 가장 기대되는 것은?`,
  },
  {
    label: '💡 1일 1생각 대화의 날',
    content: `☀️ 1. 바른 자세로 단정하게 앉아 심호흡 3번 하기\n💡 2. 오늘의 생각거리: 오늘 하루 친구에게 전하고 싶은 따뜻한 칭찬 나누기\n📖 3. 1교시 교과서와 필기도구 책상 위에 미리 꺼내기\n🤝 4. 짝꿍과 함께 오늘 하루 멋지게 보낼 응원 하이파이브!`,
  },
];

export default function ClassroomMorningDesk() {
  // 테마 상태
  const [theme, setTheme] = useState<DeskTheme>('chalkboard');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // 실시간 시계 & 날짜
  const [currentTime, setCurrentTime] = useState<Date | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setCurrentTime(new Date()), 0);
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  // 칠판 알림판 내용 (기본값 설정 후 마운트 시 localStorage 동기화하여 수화 불일치 방지)
  const [noticeText, setNoticeText] = useState(TEMPLATES[0].content);
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(1);
  const [isSavedRecently, setIsSavedRecently] = useState(false);
  const [isBoardMaximized, setIsBoardMaximized] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const savedNotice = localStorage.getItem('ysschool_morning_notice');
        if (savedNotice) setNoticeText(savedNotice);

        const savedSize = localStorage.getItem('ysschool_morning_notice_fontsize');
        if (savedSize) {
          const parsed = parseInt(savedSize, 10);
          if (!isNaN(parsed) && parsed >= 0 && parsed < FONT_SIZES.length) {
            setFontSizeLevel(parsed);
          }
        }

        const savedTheme = localStorage.getItem('ysschool_morning_theme');
        if (savedTheme === 'chalkboard' || savedTheme === 'slate' || savedTheme === 'whiteboard') {
          setTheme(savedTheme);
        }
      } catch {
        // ignore
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // ESC 키로 알림판 전체화면 닫기
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isBoardMaximized) {
        setIsBoardMaximized(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isBoardMaximized]);

  const updateFontSize = (level: number) => {
    const clamped = Math.max(0, Math.min(FONT_SIZES.length - 1, level));
    setFontSizeLevel(clamped);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('ysschool_morning_notice_fontsize', String(clamped));
      } catch {
        // ignore
      }
    }
  };

  const handleNoticeChange = (text: string) => {
    setNoticeText(text);
    if (typeof window !== 'undefined') {
      localStorage.setItem('ysschool_morning_notice', text);
      setIsSavedRecently(true);
      setTimeout(() => setIsSavedRecently(false), 2000);
    }
  };

  const applyTemplate = (content: string) => {
    handleNoticeChange(content);
  };

  // 타이머 상태 (기본 15분 아침 독서)
  const [timerDuration, setTimerDuration] = useState(900);
  const [timeRemaining, setTimeRemaining] = useState(900);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = useCallback(() => {
    setIsTimerRunning(true);
  }, []);

  const pauseTimer = useCallback(() => {
    setIsTimerRunning(false);
  }, []);

  const resetTimer = useCallback(() => {
    setIsTimerRunning(false);
    setTimeRemaining(timerDuration);
  }, [timerDuration]);

  const selectDuration = (seconds: number) => {
    setTimerDuration(seconds);
    setTimeRemaining(seconds);
    setIsTimerRunning(false);
  };

  useEffect(() => {
    if (!isTimerRunning) return;
    timerRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
          }
          setIsTimerRunning(false);
          playChimeSound(0.35);
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isTimerRunning]);

  // 앰비언트 BGM 상태 (전역 MP3 BGM과 동시 재생 방지)
  const { pauseBgm: pauseGlobalBgm } = useBgm();
  const [isBgmPlaying, setIsBgmPlaying] = useState(false);
  const [bgmMode, setBgmMode] = useState<'peaceful' | 'rain' | 'bell'>('peaceful');
  const [bgmVolume, setBgmVolume] = useState(0.6);

  const toggleBgm = () => {
    if (isBgmPlaying) {
      stopAmbientSound();
      setIsBgmPlaying(false);
    } else {
      pauseGlobalBgm();
      startAmbientSound(bgmMode, bgmVolume);
      setIsBgmPlaying(true);
    }
  };

  const changeBgmMode = (mode: 'peaceful' | 'rain' | 'bell') => {
    setBgmMode(mode);
    if (isBgmPlaying) {
      startAmbientSound(mode, bgmVolume);
    }
  };

  const handleVolumeChange = (vol: number) => {
    setBgmVolume(vol);
    setAmbientVolume(vol);
  };

  useEffect(() => {
    return () => {
      stopAmbientSound();
    };
  }, []);

  // 빠른 발표자 번호 뽑기 모달/상태
  const [maxStudentNum, setMaxStudentNum] = useState(25);
  const [pickedNumber, setPickedNumber] = useState<number | null>(null);
  const [isPicking, setIsPicking] = useState(false);
  const pickerIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (pickerIntervalRef.current) {
        clearInterval(pickerIntervalRef.current);
        pickerIntervalRef.current = null;
      }
    };
  }, []);

  const pickRandomStudent = () => {
    if (pickerIntervalRef.current) {
      clearInterval(pickerIntervalRef.current);
      pickerIntervalRef.current = null;
    }
    setIsPicking(true);
    let count = 0;
    pickerIntervalRef.current = setInterval(() => {
      setPickedNumber(Math.floor(Math.random() * maxStudentNum) + 1);
      count++;
      if (count > 15) {
        if (pickerIntervalRef.current) {
          clearInterval(pickerIntervalRef.current);
          pickerIntervalRef.current = null;
        }
        const finalNum = Math.floor(Math.random() * maxStudentNum) + 1;
        setPickedNumber(finalNum);
        setIsPicking(false);
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
        });
      }
    }, 70);
  };

  // 전체화면 토글
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // 분/초 계산
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;
  const progressRatio = timerDuration > 0 ? (timerDuration - timeRemaining) / timerDuration : 0;

  const handleThemeChange = (nextTheme: DeskTheme) => {
    setTheme(nextTheme);
    try {
      localStorage.setItem('ysschool_morning_theme', nextTheme);
    } catch {
      // ignore
    }
  };

  // 테마별 색상 스타일 (칠판 · 다크 · 화이트보드 모두 전자칠판 고대비 보장)
  const themeStyles = {
    chalkboard: {
      bg: 'bg-[#0f291e] text-emerald-50',
      boardBg: 'bg-[#16382a]/95 border-emerald-700/60 shadow-2xl',
      headerText: 'text-emerald-100',
      accentText: 'text-amber-300',
      accentBadge: 'bg-amber-400/20 text-amber-300 border-amber-400/30',
      subtleBtn: 'bg-white/10 hover:bg-white/20 text-emerald-50',
      controlWell: 'bg-black/25 border-white/10',
      divider: 'border-white/10',
      surfaceItem: 'bg-white/5 hover:bg-white/10 border-white/10',
      activePill: 'bg-white/25 text-white border-white/30 font-black',
      inactivePill: 'bg-black/20 opacity-75 hover:opacity-100 border-transparent',
      inputBg: 'bg-black/25 border-white/20 text-white',
      dangerBtn: 'bg-red-500/20 hover:bg-red-500/30 text-red-300',
      calorieText: 'text-orange-300',
      allergyBadge: 'bg-black/40 border-white/10 text-amber-300',
      trackBg: 'bg-black/30',
      shareBtn: 'bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 border-amber-400/30',
      buttonBg: 'bg-emerald-800/80 hover:bg-emerald-700 text-emerald-100 border border-emerald-600/50',
      activeBtn: 'bg-amber-400 text-slate-900 font-black shadow-md',
      chalkBorder: 'border-emerald-600/40',
      cardBg: 'bg-[#122e22]/90 border-emerald-800/80',
    },
    slate: {
      bg: 'bg-slate-950 text-slate-100',
      boardBg: 'bg-slate-900/95 border-slate-800 shadow-2xl',
      headerText: 'text-white',
      accentText: 'text-sky-400',
      accentBadge: 'bg-sky-400/20 text-sky-300 border-sky-400/30',
      subtleBtn: 'bg-white/10 hover:bg-white/20 text-slate-100',
      controlWell: 'bg-black/30 border-white/10',
      divider: 'border-white/10',
      surfaceItem: 'bg-white/5 hover:bg-white/10 border-white/10',
      activePill: 'bg-sky-500/25 text-sky-200 border-sky-400/40 font-black',
      inactivePill: 'bg-black/25 opacity-75 hover:opacity-100 border-transparent',
      inputBg: 'bg-black/30 border-white/20 text-white',
      dangerBtn: 'bg-red-500/20 hover:bg-red-500/30 text-red-300',
      calorieText: 'text-orange-300',
      allergyBadge: 'bg-black/40 border-white/10 text-amber-300',
      trackBg: 'bg-black/40',
      shareBtn: 'bg-sky-400/20 hover:bg-sky-400/30 text-sky-200 border-sky-400/30',
      buttonBg: 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700',
      activeBtn: 'bg-sky-500 text-white font-black shadow-md',
      chalkBorder: 'border-slate-800',
      cardBg: 'bg-slate-900/90 border-slate-800',
    },
    whiteboard: {
      bg: 'bg-slate-100 text-slate-900',
      boardBg: 'bg-white border-slate-200 shadow-xl',
      headerText: 'text-slate-900',
      accentText: 'text-blue-700',
      accentBadge: 'bg-blue-100 text-blue-800 border-blue-200',
      subtleBtn: 'bg-slate-200/80 hover:bg-slate-300/80 text-slate-800',
      controlWell: 'bg-slate-100 border-slate-200',
      divider: 'border-slate-200',
      surfaceItem: 'bg-slate-50 hover:bg-slate-100 border-slate-200',
      activePill: 'bg-blue-600 text-white border-blue-600 font-black shadow-xs',
      inactivePill: 'bg-slate-100 text-slate-600 hover:bg-slate-200 border-slate-200',
      inputBg: 'bg-slate-100 border-slate-300 text-slate-900',
      dangerBtn: 'bg-rose-100 hover:bg-rose-200 text-rose-700',
      calorieText: 'text-orange-600',
      allergyBadge: 'bg-amber-100 border-amber-300 text-amber-900',
      trackBg: 'bg-slate-200',
      shareBtn: 'bg-blue-100 hover:bg-blue-200 text-blue-800 border-blue-200',
      buttonBg: 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300',
      activeBtn: 'bg-slate-900 text-white font-black shadow-md',
      chalkBorder: 'border-slate-200',
      cardBg: 'bg-white border-slate-200',
    },
  }[theme];

  return (
    <div
      ref={containerRef}
      className={`min-h-screen w-full transition-colors duration-500 flex flex-col justify-between p-4 sm:p-6 lg:p-8 select-none ${themeStyles.bg}`}
    >
      {/* 1. 상단 바: 날짜 & 실시간 시계 & 컨트롤 */}
      <header className={`flex flex-wrap items-center justify-between gap-4 pb-4 border-b ${themeStyles.divider}`}>
        {/* 날짜 & 홈 바로가기 */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${themeStyles.subtleBtn}`}
            title="홈으로 돌아가기"
          >
            <Home className="w-4 h-4" />
            <span className="hidden sm:inline">엽쌤스쿨 홈</span>
          </Link>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`px-2 py-0.5 rounded-full text-[11px] font-extrabold border ${themeStyles.accentBadge}`}>
                전자칠판 전용 데스크
              </span>
              <span className="text-xs sm:text-sm font-semibold opacity-80">
                {currentTime
                  ? currentTime.toLocaleDateString('ko-KR', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      weekday: 'long',
                    })
                  : '로딩 중...'}
              </span>
            </div>
          </div>
        </div>

        {/* 대형 실시간 디지털 시계 */}
        <div className={`font-mono font-black text-2xl sm:text-4xl tracking-wider drop-shadow-xs flex items-center gap-2 ${themeStyles.accentText}`}>
          <span>
            {currentTime
              ? currentTime.toLocaleTimeString('ko-KR', {
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                  hour12: false,
                })
              : '00:00:00'}
          </span>
        </div>

        {/* 상단 컨트롤러: 테마 & 전체화면 */}
        <div className="flex items-center gap-2">
          {/* 테마 변경 */}
          <div className={`inline-flex p-1 rounded-xl backdrop-blur-sm border text-xs font-bold ${themeStyles.controlWell}`}>
            <button
              type="button"
              onClick={() => handleThemeChange('chalkboard')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                theme === 'chalkboard' ? 'bg-emerald-700 text-white shadow-sm' : 'opacity-70 hover:opacity-100'
              }`}
            >
              칠판
            </button>
            <button
              type="button"
              onClick={() => handleThemeChange('slate')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                theme === 'slate' ? 'bg-slate-700 text-white shadow-sm' : 'opacity-70 hover:opacity-100'
              }`}
            >
              다크
            </button>
            <button
              type="button"
              onClick={() => handleThemeChange('whiteboard')}
              className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                theme === 'whiteboard' ? 'bg-slate-900 text-white shadow-sm' : 'opacity-70 hover:opacity-100'
              }`}
            >
              화이트
            </button>
          </div>

          {/* 교사 공유 & 바로가기 버튼 */}
          <button
            type="button"
            onClick={() => setIsShareModalOpen(true)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${themeStyles.shareBtn}`}
            title="교사 메신저 공유 및 전자칠판 바로가기 안내"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">교사 공유</span>
          </button>

          {/* 전체화면 버튼 */}
          <button
            type="button"
            onClick={toggleFullscreen}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${themeStyles.subtleBtn}`}
            title="전체화면 (F11)"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">창 화면</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">전체화면</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* 2. 메인 컨텐츠 영역: [좌측 50%: 알림판(절반 세로) + 집중 타이머] + [우측 50%: BGM + 도우미 뽑기 + 대형 급식 식단] */}
      <main className="grid grid-cols-1 lg:grid-cols-2 gap-6 my-6 flex-grow items-stretch">
        {/* 좌측 50%: [오늘의 아침 알림판 (절반 높이)] + [아침 집중 타이머] */}
        <section className="w-full flex flex-col gap-6">
          {/* A. 전자칠판 오늘의 아침 알림판 (컴팩트 절반 세로 크기) */}
          <div
            className={`w-full rounded-3xl p-5 sm:p-6 flex flex-col justify-between border ${themeStyles.boardBg} shadow-xl flex-1`}
          >
            <div className="flex flex-col flex-grow">
              {/* 칠판 헤더 */}
              <div className={`flex flex-wrap items-center justify-between gap-3 pb-3 border-b ${themeStyles.divider} mb-3`}>
                <div className="flex items-center gap-2">
                  <span className={`p-2 rounded-xl border ${themeStyles.accentBadge}`}>
                    <Sparkles className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                      오늘의 아침 알림판
                    </h2>
                    <p className="text-xs opacity-75">
                      선생님이 자유롭게 수정할 수 있으며, 입력한 내용은 자동 저장됩니다.
                    </p>
                  </div>
                </div>

                {/* 폰트 크기 조절 & 저장 알림 & 알림판 전체화면 */}
                <div className="flex items-center gap-2">
                  {isSavedRecently && (
                    <span className={`flex items-center gap-1 text-xs font-bold animate-pulse ${themeStyles.accentText}`}>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      저장됨
                    </span>
                  )}
                  {/* 폰트 크기 조절기 */}
                  <div className={`flex items-center rounded-xl p-1 border text-xs ${themeStyles.controlWell}`}>
                    <button
                      type="button"
                      onClick={() => updateFontSize(fontSizeLevel - 1)}
                      disabled={fontSizeLevel === 0}
                      className={`px-2 py-1 rounded font-bold disabled:opacity-30 cursor-pointer ${themeStyles.subtleBtn}`}
                      title="글씨 축소"
                    >
                      가-
                    </button>
                    <span suppressHydrationWarning className="px-1.5 opacity-80 font-mono text-[11px] font-bold">
                      크기 {fontSizeLevel + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateFontSize(fontSizeLevel + 1)}
                      disabled={fontSizeLevel === FONT_SIZES.length - 1}
                      className={`px-2 py-1 rounded font-bold disabled:opacity-30 cursor-pointer ${themeStyles.subtleBtn}`}
                      title="글씨 확대"
                    >
                      가+
                    </button>
                  </div>

                  {/* 알림판 단독 전체화면 버튼 */}
                  <button
                    type="button"
                    onClick={() => setIsBoardMaximized(true)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${themeStyles.subtleBtn}`}
                    title="알림판 화면 전체로 확대하기"
                  >
                    <Maximize2 className={`w-3.5 h-3.5 ${themeStyles.accentText}`} />
                    <span className="hidden sm:inline">알림판 전체화면</span>
                  </button>
                </div>
              </div>

              {/* 템플릿 프리셋 버튼 */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-xs opacity-75 mr-1 font-bold">빠른 템플릿:</span>
                {TEMPLATES.map((tmpl) => (
                  <button
                    key={tmpl.label}
                    type="button"
                    onClick={() => applyTemplate(tmpl.content)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${themeStyles.subtleBtn}`}
                  >
                    {tmpl.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleNoticeChange('')}
                  className={`px-2 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ml-auto ${themeStyles.dangerBtn}`}
                  title="알림판 비우기"
                >
                  <Trash2 className="w-3.5 h-3.5 inline mr-1" />
                  비우기
                </button>
              </div>

              {/* 칠판 본문 에디터 (글씨 쓰는 공간 - 절반 세로 크기) */}
              <textarea
                value={noticeText}
                onChange={(e) => handleNoticeChange(e.target.value)}
                placeholder="여기를 클릭하여 학생들에게 전할 오늘의 아침 미션이나 알림장을 적어보세요..."
                className={`w-full min-h-[170px] sm:min-h-[200px] max-h-[360px] overflow-y-auto flex-grow bg-transparent focus:outline-none resize-none font-medium leading-relaxed ${FONT_SIZES[fontSizeLevel]}`}
                spellCheck={false}
              />
            </div>

            <div className={`pt-3 border-t ${themeStyles.divider} flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs opacity-70 gap-1`}>
              <span>💡 팁: 칠판 내용을 터치하거나 클릭하여 직접 입력하세요.</span>
              <span>창을 닫아도 브라우저에 안전하게 보관됩니다.</span>
            </div>
          </div>

          {/* B. 아침 자습·독서 집중 타이머 (좌측 하단으로 이동) */}
          <div className={`rounded-3xl p-5 sm:p-6 border ${themeStyles.cardBg} flex flex-col justify-between shadow-xl shrink-0`}>
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className={`p-1.5 rounded-lg border ${themeStyles.accentBadge}`}>
                    <BookOpen className="w-4 h-4" />
                  </span>
                  <h3 className="font-extrabold text-base">아침 집중 타이머</h3>
                </div>

                {/* 타이머 프리셋 버튼 */}
                <div className="flex items-center gap-1">
                  {[
                    { label: '5분', sec: 300 },
                    { label: '10분', sec: 600 },
                    { label: '15분', sec: 900 },
                    { label: '20분', sec: 1200 },
                  ].map((p) => (
                    <button
                      key={p.sec}
                      type="button"
                      onClick={() => selectDuration(p.sec)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        timerDuration === p.sec
                          ? themeStyles.activeBtn
                          : themeStyles.subtleBtn
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 대형 타이머 숫자 표시 */}
              <div className="py-3 text-center">
                <div className={`font-mono font-black text-5xl sm:text-6xl tracking-tighter drop-shadow-xs ${themeStyles.accentText}`}>
                  {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </div>
                {/* 진행률 바 */}
                <div className={`w-full h-2.5 rounded-full mt-3 overflow-hidden ${themeStyles.trackBg}`}>
                  <motion.div
                    className={`h-full rounded-full ${
                      theme === 'whiteboard'
                        ? 'bg-gradient-to-r from-blue-600 to-sky-500'
                        : 'bg-gradient-to-r from-amber-400 to-orange-400'
                    }`}
                    style={{ width: `${progressRatio * 100}%` }}
                    transition={{ ease: 'linear' }}
                  />
                </div>
              </div>
            </div>

            {/* 타이머 제어 버튼 */}
            <div className="flex items-center justify-center gap-3 pt-2">
              {isTimerRunning ? (
                <button
                  type="button"
                  onClick={pauseTimer}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-sm shadow-lg active:scale-95 transition-all cursor-pointer"
                >
                  <Pause className="w-4 h-4 fill-current" />
                  <span>일시정지</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={startTimer}
                  className="flex items-center gap-2 px-7 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-lg shadow-emerald-600/30 active:scale-95 transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>타이머 시작</span>
                </button>
              )}

              <button
                type="button"
                onClick={resetTimer}
                className={`p-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${themeStyles.subtleBtn}`}
                title="타이머 초기화"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* 우측 50%: [아침 앰비언트 BGM] + [도우미 뽑기] + [확장된 오늘의 급식 식단] */}
        <section className="w-full flex flex-col gap-6">
          {/* A. 광고 없는 무설치 아침 앰비언트 BGM 플레이어 (크기 유지, 상단 배치) */}
          <div className={`rounded-3xl p-5 border ${themeStyles.cardBg} shadow-xl shrink-0`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Music className={`w-4 h-4 ${themeStyles.accentText}`} />
                <h3 className="font-extrabold text-sm">광고 제로 아침 BGM (Web Audio)</h3>
              </div>

              {/* 재생/정지 버튼 */}
              <button
                type="button"
                onClick={toggleBgm}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                  isBgmPlaying
                    ? `${themeStyles.activeBtn} animate-pulse`
                    : themeStyles.subtleBtn
                }`}
              >
                {isBgmPlaying ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>재생 중</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span>음악 켜기</span>
                  </>
                )}
              </button>
            </div>

            {/* BGM 모드 선택 버튼 */}
            <div className="grid grid-cols-3 gap-2 mb-3">
              {[
                { key: 'peaceful' as const, label: '🎵 맑은 피아노' },
                { key: 'rain' as const, label: '🌧️ 집중 빗소리' },
                { key: 'bell' as const, label: '🔔 마음 챙김' },
              ].map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => changeBgmMode(m.key)}
                  className={`py-1.5 px-2 rounded-xl text-xs font-bold text-center border transition-all cursor-pointer truncate ${
                    bgmMode === m.key
                      ? themeStyles.activePill
                      : themeStyles.inactivePill
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* 볼륨 슬라이더 */}
            <div className="flex items-center gap-2 pt-1 text-xs opacity-75">
              <span>볼륨</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={bgmVolume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className={`w-full cursor-pointer ${theme === 'whiteboard' ? 'accent-blue-600' : 'accent-amber-400'}`}
              />
              <span className="font-mono text-[11px] w-8 text-right">
                {Math.round(bgmVolume * 100)}%
              </span>
            </div>
          </div>

          {/* B. 오늘 1번 발표자 / 아침 도우미 뽑기 (크기 유지, 상단 배치) */}
          <div className={`rounded-3xl p-5 border ${themeStyles.cardBg} shadow-xl flex items-center justify-between gap-4 shrink-0`}>
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${themeStyles.accentBadge}`}>
                <Dices className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm">오늘의 발표자·도우미 뽑기</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-xs opacity-70">학급 인원:</span>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={maxStudentNum}
                    onChange={(e) => setMaxStudentNum(parseInt(e.target.value) || 25)}
                    className={`w-12 px-1.5 py-0.5 rounded text-center font-bold text-xs border ${themeStyles.inputBg}`}
                  />
                  <span className="text-xs opacity-70">번까지</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {pickedNumber !== null && (
                <div className={`font-black text-3xl font-mono animate-bounce ${themeStyles.accentText}`}>
                  {pickedNumber}번!
                </div>
              )}
              <button
                type="button"
                onClick={pickRandomStudent}
                disabled={isPicking}
                className={`px-4 py-2.5 rounded-xl font-black text-xs shadow-md active:scale-95 transition-all cursor-pointer shrink-0 ${themeStyles.activeBtn}`}
              >
                {isPicking ? '추첨 중...' : '번호 뽑기'}
              </button>
            </div>
          </div>

          {/* C. 오늘의 급식 식단 (남은 넓은 공간을 차지하여 대형으로 확장된 뷰) */}
          <MorningSchoolMealCard themeStyles={themeStyles} />
        </section>
      </main>

      {/* 3. 하단 빠른 바로가기 바 (교실 도구 연계) */}
      <footer className={`pt-3 pb-28 lg:pb-16 border-t ${themeStyles.divider} flex flex-wrap items-center justify-between gap-3 text-xs opacity-85`}>
        <div className="flex flex-wrap items-center gap-2">
          <span>🎒 다음 수업 준비:</span>
          <Link
            href="/showcase#learning-games"
            className="font-bold underline hover:opacity-75 flex items-center gap-1"
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            {SITE_COUNTS.learningGames}종 배움게임 바로가기
          </Link>
          <span>·</span>
          <Link
            href="/playground"
            className="font-bold underline hover:opacity-75"
          >
            AI 프롬프트 놀이터
          </Link>
          <span>·</span>
          <Link
            href="/library#tools"
            className="font-bold underline hover:opacity-75"
          >
            에듀테크 도구함
          </Link>
        </div>

        <div className="text-[11px] opacity-65">
          엽쌤스쿨 · 교실 전자칠판 전용 모닝 데스크 (무설치/무광고)
        </div>
      </footer>

      {/* 4. 오늘의 아침 알림판 전용 전체화면 모드 (전자칠판 단독 칠판 뷰) */}
      <AnimatePresence>
        {isBoardMaximized && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className={`fixed inset-0 z-50 p-4 sm:p-8 flex flex-col justify-between overflow-hidden select-none ${themeStyles.bg}`}
          >
            <div
              className={`w-full h-full rounded-3xl p-6 sm:p-10 flex flex-col justify-between border ${themeStyles.boardBg} shadow-2xl`}
            >
              <div className="flex flex-col flex-grow">
                {/* 상단 컨트롤 바 */}
                <div className={`flex flex-wrap items-center justify-between gap-3 pb-4 border-b ${themeStyles.divider} mb-4`}>
                  <div className="flex items-center gap-3">
                    <span className={`p-2.5 rounded-2xl border ${themeStyles.accentBadge}`}>
                      <Sparkles className="w-6 h-6" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold border ${themeStyles.accentBadge}`}>
                          전자칠판 전체화면 모드
                        </span>
                        {isSavedRecently && (
                          <span className={`flex items-center gap-1 text-xs font-bold animate-pulse ${themeStyles.accentText}`}>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            실시간 저장됨
                          </span>
                        )}
                      </div>
                      <h2 className="text-xl sm:text-3xl font-black tracking-tight mt-0.5">
                        오늘의 아침 알림판
                      </h2>
                    </div>
                  </div>

                  {/* 컨트롤러: 시계 & 폰트 크기 & 축소 버튼 */}
                  <div className="flex items-center gap-2.5">
                    {/* 실시간 시계 */}
                    <div className={`hidden md:flex font-mono font-black text-xl mr-2 ${themeStyles.accentText}`}>
                      {currentTime
                        ? currentTime.toLocaleTimeString('ko-KR', {
                            hour: '2-digit',
                            minute: '2-digit',
                            second: '2-digit',
                            hour12: false,
                          })
                        : ''}
                    </div>

                    {/* 폰트 크기 조절기 */}
                    <div className={`flex items-center rounded-xl p-1 border text-xs ${themeStyles.controlWell}`}>
                      <button
                        type="button"
                        onClick={() => updateFontSize(fontSizeLevel - 1)}
                        disabled={fontSizeLevel === 0}
                        className={`px-2.5 py-1.5 rounded font-bold disabled:opacity-30 cursor-pointer ${themeStyles.subtleBtn}`}
                        title="글씨 축소"
                      >
                        가-
                      </button>
                      <span suppressHydrationWarning className={`px-2 font-mono text-xs font-bold ${themeStyles.accentText}`}>
                        크기 {fontSizeLevel + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateFontSize(fontSizeLevel + 1)}
                        disabled={fontSizeLevel === FONT_SIZES.length - 1}
                        className={`px-2.5 py-1.5 rounded font-bold disabled:opacity-30 cursor-pointer ${themeStyles.subtleBtn}`}
                        title="글씨 확대"
                      >
                        가+
                      </button>
                    </div>

                    {/* 원래 화면으로 축소 버튼 */}
                    <button
                      type="button"
                      onClick={() => setIsBoardMaximized(false)}
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer ${themeStyles.activeBtn}`}
                      title="원래 교실 데스크 화면으로 돌아가기 (ESC)"
                    >
                      <Minimize2 className="w-4 h-4" />
                      <span>원래 크기로 (ESC)</span>
                    </button>
                  </div>
                </div>

                {/* 템플릿 프리셋 */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="text-xs opacity-75 mr-1 font-bold">빠른 템플릿:</span>
                  {TEMPLATES.map((tmpl) => (
                    <button
                      key={tmpl.label}
                      type="button"
                      onClick={() => applyTemplate(tmpl.content)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${themeStyles.subtleBtn}`}
                    >
                      {tmpl.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => handleNoticeChange('')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ml-auto ${themeStyles.dangerBtn}`}
                    title="알림판 비우기"
                  >
                    <Trash2 className="w-3.5 h-3.5 inline mr-1" />
                    비우기
                  </button>
                </div>

                {/* 전체화면 대형 칠판 에디터 */}
                <textarea
                  value={noticeText}
                  onChange={(e) => handleNoticeChange(e.target.value)}
                  placeholder="여기를 클릭하여 학생들에게 전할 오늘의 아침 미션이나 알림장을 적어보세요..."
                  className={`w-full min-h-[50vh] flex-grow bg-transparent focus:outline-none resize-none font-medium leading-relaxed ${FONT_SIZES[fontSizeLevel]}`}
                  spellCheck={false}
                  autoFocus
                />
              </div>

              {/* 하단 바 */}
              <div className={`pt-4 border-t ${themeStyles.divider} flex items-center justify-between text-xs opacity-70`}>
                <span>💡 팁: 전체화면에서 작성한 내용도 실시간 자동 저장됩니다.</span>
                <span>키보드 ESC 키를 누르면 원래 교실 화면으로 돌아갑니다.</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Teacher Share & Desktop Shortcut Guide Modal */}
      <TeacherShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />
    </div>
  );
}
