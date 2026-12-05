'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import ModalPortal from '@/components/ModalPortal';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Play,
  ExternalLink,
  Sparkles,
  QrCode,
  RotateCcw,
  X,
  Shuffle,
  ChevronDown,
  ChevronUp,
  Star,
  Clock,
  SlidersHorizontal,
  Maximize2,
  Minimize2,
  Hash,
} from 'lucide-react';
import { learningGamesData, LearningGame, CurriculumTopic } from '@/data/learningGamesData';

const StudentPinModal = dynamic(() => import('@/components/StudentPinModal'), { ssr: false });

const CURRICULUM_TOPICS: { key: 'all' | CurriculumTopic; label: string; icon: string }[] = [
  { key: 'all', label: '전체 단원', icon: '🎯' },
  { key: '사칙연산', label: '사칙연산·수연산', icon: '➕' },
  { key: '구구단', label: '구구단·곱셈', icon: '✖️' },
  { key: '분수·소수', label: '분수·소수·비율', icon: '🍕' },
  { key: '도형·측정', label: '도형·측정·시각', icon: '📐' },
  { key: '맞춤법·어휘', label: '맞춤법·어휘·독해', icon: '📖' },
  { key: '과학·우주', label: '과학·우주·생태', icon: '🔬' },
  { key: '역사·사회', label: '사회·역사·시민', icon: '🏛️' },
  { key: '기초영어', label: '기초영어', icon: '🔤' },
  { key: '창체·안전', label: '창체·안전·코딩', icon: '🛡️' },
];

const FAVORITES_KEY = 'ysschool-favorite-games';
const PLAYED_KEY = 'ysschool-played-games';

export default function LearningGamesHub() {
  const [selectedGrade, setSelectedGrade] = useState<'all' | 'lower' | 'middle' | 'upper'>('all');
  const [selectedTopic, setSelectedTopic] = useState<'all' | CurriculumTopic>('all');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedPack, setSelectedPack] = useState<number | 'all'>('all');
  const [quickFilter, setQuickFilter] = useState<'all' | 'favorites' | 'recent'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [displayLimit, setDisplayLimit] = useState(16);

  // 3자리 PIN 빠른 입장
  const [pinQuickInput, setPinQuickInput] = useState('');
  const [pinError, setPinError] = useState('');

  // 모달 & 전체화면 상태
  const [activePlayGame, setActivePlayGame] = useState<LearningGame | null>(null);
  const [pinTargetGame, setPinTargetGame] = useState<LearningGame | null>(null);
  const [isPlayerFullscreen, setIsPlayerFullscreen] = useState(false);
  const playerModalRef = useRef<HTMLDivElement>(null);

  // 즐겨찾기 & 최근 실행 기록
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [playedIds, setPlayedIds] = useState<string[]>([]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const savedPlayed = JSON.parse(localStorage.getItem(PLAYED_KEY) || '[]');
        if (Array.isArray(savedPlayed)) setPlayedIds(savedPlayed);
        const savedFavs = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
        if (Array.isArray(savedFavs)) setFavoriteIds(savedFavs);
      } catch {
        // ignore storage errors
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // 플레이어 모달: ESC 키 닫기 + 스크롤 잠금 + 전체화면 동기화
  useEffect(() => {
    if (!activePlayGame) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      // PIN 모달이 위에 열려있으면 PIN 모달이 자체 ESC 처리하도록 양보
      if (pinTargetGame) return;
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      } else {
        setActivePlayGame(null);
      }
    };

    const handleFsChange = () => {
      setIsPlayerFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFsChange);
    };
  }, [activePlayGame, pinTargetGame]);

  const toggleFavorite = (gameId: string) => {
    setFavoriteIds((prev) => {
      const next = prev.includes(gameId)
        ? prev.filter((id) => id !== gameId)
        : [gameId, ...prev];
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const recordGamePlay = (game: LearningGame) => {
    try {
      const savedPlayed = JSON.parse(localStorage.getItem(PLAYED_KEY) || '[]');
      const nextPlayed = [
        game.id,
        ...(Array.isArray(savedPlayed) ? savedPlayed : []).filter((id: string) => id !== game.id),
      ].slice(0, 20);
      localStorage.setItem(PLAYED_KEY, JSON.stringify(nextPlayed));
      setPlayedIds(nextPlayed);

      const savedRecent = JSON.parse(localStorage.getItem('ys_recent_games') || '[]');
      const nextRecent = [
        game.pin,
        ...(Array.isArray(savedRecent) ? savedRecent : []).filter((p: string) => p !== game.pin),
      ].slice(0, 5);
      localStorage.setItem('ys_recent_games', JSON.stringify(nextRecent));
    } catch {
      // ignore
    }
  };

  const launchGame = (game: LearningGame) => {
    recordGamePlay(game);
    setActivePlayGame(game);
  };

  const togglePlayerFullscreen = () => {
    if (!playerModalRef.current) return;
    if (!document.fullscreenElement) {
      playerModalRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  // 3자리 PIN 빠른 입장 핸들러
  const handleQuickPinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pinQuickInput.trim().replace(/[^0-9]/g, '');
    if (!cleaned) return;
    const padded = cleaned.padStart(3, '0');
    const found = learningGamesData.find(
      (g) => g.pin === padded || g.packPin === cleaned || String(g.no) === cleaned
    );
    if (found) {
      setPinError('');
      setPinQuickInput('');
      launchGame(found);
    } else {
      setPinError(`PIN ${cleaned}에 해당하는 게임이 없습니다. (001~100)`);
    }
  };

  // 학년·과목·묶음·퀵필터 기준 1차 후보 (단원 칩의 실시간 교차 카운트 계산용)
  const baseFilteredForTopics = useMemo(() => {
    return learningGamesData.filter((game) => {
      if (quickFilter === 'favorites' && !favoriteIds.includes(game.id)) return false;
      if (quickFilter === 'recent' && !playedIds.includes(game.id)) return false;
      if (selectedGrade !== 'all' && game.grade !== selectedGrade) return false;
      if (selectedSubject !== 'all' && game.subject !== selectedSubject) return false;
      if (selectedPack !== 'all' && game.pack !== selectedPack) return false;
      return true;
    });
  }, [quickFilter, favoriteIds, playedIds, selectedGrade, selectedSubject, selectedPack]);

  // 최종 필터링 계산
  const filteredGames = useMemo(() => {
    const list = baseFilteredForTopics.filter((game) => {
      if (selectedTopic !== 'all' && game.curriculumTopic !== selectedTopic) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const matchTitle = game.title.toLowerCase().includes(q);
        const matchDesc = game.description.toLowerCase().includes(q);
        const matchSubject = game.rawSubject.toLowerCase().includes(q);
        const matchUnit = game.curriculumUnit?.toLowerCase().includes(q);
        const matchTopic = game.curriculumTopic?.toLowerCase().includes(q);
        const matchPin = game.pin.includes(q) || game.packPin.includes(q) || String(game.no) === q;
        if (!matchTitle && !matchDesc && !matchSubject && !matchPin && !matchUnit && !matchTopic) {
          return false;
        }
      }
      return true;
    });

    // 최근 실행 필터일 때는 최근 플레이 순서 유지
    if (quickFilter === 'recent') {
      return [...list].sort((a, b) => playedIds.indexOf(a.id) - playedIds.indexOf(b.id));
    }
    return list;
  }, [baseFilteredForTopics, selectedTopic, searchQuery, quickFilter, playedIds]);

  // 개인화 추천 (최근 실행 과목 기반)
  const recommendedGames = useMemo(() => {
    const playedGames = learningGamesData.filter((g) => playedIds.includes(g.id));
    if (playedGames.length === 0) return { topSubject: null as string | null, games: [] as LearningGame[] };
    const subjectCount: Record<string, number> = {};
    playedGames.forEach((g) => {
      subjectCount[g.subject] = (subjectCount[g.subject] || 0) + 1;
    });
    const topSubject = Object.entries(subjectCount).sort((a, b) => b[1] - a[1])[0]?.[0] || null;
    if (!topSubject) return { topSubject: null, games: [] };
    const games = learningGamesData
      .filter((g) => g.subject === topSubject && !playedIds.includes(g.id))
      .slice(0, 3);
    return { topSubject, games };
  }, [playedIds]);

  const resetFilters = () => {
    setSelectedGrade('all');
    setSelectedTopic('all');
    setSelectedSubject('all');
    setSelectedPack('all');
    setQuickFilter('all');
    setSearchQuery('');
    setPinError('');
    setDisplayLimit(16);
  };

  const pickRandomGame = (excludeId?: string) => {
    const pool = filteredGames.length > 1 && excludeId
      ? filteredGames.filter((g) => g.id !== excludeId)
      : filteredGames.length > 0
        ? filteredGames
        : learningGamesData;
    if (pool.length === 0) return;
    const rand = pool[Math.floor(Math.random() * pool.length)];
    launchGame(rand);
  };

  const hasActiveFilter =
    selectedGrade !== 'all' ||
    selectedTopic !== 'all' ||
    selectedSubject !== 'all' ||
    selectedPack !== 'all' ||
    quickFilter !== 'all' ||
    Boolean(searchQuery.trim());

  const activeAdvancedCount = (selectedTopic !== 'all' ? 1 : 0) + (selectedPack !== 'all' ? 1 : 0);
  const visibleGames = filteredGames.slice(0, displayLimit);

  return (
    <div id="learning-games" className="w-full">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 mb-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-sky/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-sky/20 text-brand-sky text-xs font-bold mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>전국 초등 교실 활용 100종 · 2022 개정 교육과정 매핑</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-1.5">
              배움게임월드 교육과정 허브
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed break-keep">
              설치 없이 브라우저에서 즉시 실행하고, 3자리 PIN 코드·QR로 반 전체가 5초 만에 함께 입장하세요.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => pickRandomGame()}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-orange-500/25 active:scale-95 transition-all cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              <span>랜덤 게임 뽑기</span>
            </button>
            <a
              href="/learning-games-all/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 transition-colors"
            >
              <span>전체 대시보드 뷰</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* 슬림화된 컴팩트 필터 컨트롤 카드 */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 shadow-md border border-slate-200/80 dark:border-slate-800 mb-6 space-y-3.5">
        {/* Row 1: 통합 검색 + 3자리 PIN 바로 입장 */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setDisplayLimit(16);
              }}
              placeholder="단원명(분수, 구구단, 맞춤법), 게임명, PIN 검색..."
              aria-label="100종 배움게임 검색"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-brand-sky text-slate-900 dark:text-white"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="검색어 지우기"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* 3자리 PIN 바로 입장 폼 */}
          <form onSubmit={handleQuickPinSubmit} className="flex items-center gap-1.5 shrink-0">
            <div className="relative">
              <Hash className="w-3.5 h-3.5 text-emerald-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                inputMode="numeric"
                maxLength={3}
                value={pinQuickInput}
                onChange={(e) => {
                  setPinQuickInput(e.target.value.replace(/[^0-9]/g, ''));
                  if (pinError) setPinError('');
                }}
                placeholder="PIN 001"
                aria-label="3자리 게임 PIN 번호 입력"
                className="w-28 pl-8 pr-2.5 py-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-sm font-mono font-bold text-emerald-800 dark:text-emerald-200 placeholder:text-emerald-500/60 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <button
              type="submit"
              className="px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm transition-colors cursor-pointer shrink-0"
            >
              PIN 입장
            </button>
          </form>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>초기화</span>
            </button>
          )}
        </div>

        {pinError && (
          <p className="text-xs font-bold text-rose-500 px-1">{pinError}</p>
        )}

        {/* Row 2: 학년 + 과목 + ★수업 찜/최근 실행 + 세부 단원 토글 */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          {/* 학년 */}
          {[
            { key: 'all' as const, label: '전체 학년' },
            { key: 'lower' as const, label: '1~2학년' },
            { key: 'middle' as const, label: '3~4학년' },
            { key: 'upper' as const, label: '5~6학년' },
          ].map((grade) => (
            <button
              key={grade.key}
              type="button"
              onClick={() => {
                setSelectedGrade(grade.key);
                setDisplayLimit(16);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedGrade === grade.key
                  ? 'bg-brand-navy dark:bg-brand-sky text-white dark:text-slate-900 shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {grade.label}
            </button>
          ))}

          <span className="w-px h-4 bg-slate-200 dark:bg-slate-700 mx-1 hidden sm:inline-block" />

          {/* 교과 */}
          {['all', '수학', '국어', '과학', '사회', '영어', '창체/안전/기타'].map((subj) => (
            <button
              key={subj}
              type="button"
              onClick={() => {
                setSelectedSubject(subj);
                setDisplayLimit(16);
              }}
              className={`px-2.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedSubject === subj
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {subj === 'all' ? '전체 교과' : subj === '창체/안전/기타' ? '창체·안전' : subj}
            </button>
          ))}

          <span className="w-px h-4 bg-slate-200 dark:bg-slate-700 mx-1 hidden sm:inline-block" />

          {/* ★ 내 수업 찜 & 최근 실행 */}
          <button
            type="button"
            onClick={() => {
              setQuickFilter((prev) => (prev === 'favorites' ? 'all' : 'favorites'));
              setDisplayLimit(16);
            }}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              quickFilter === 'favorites'
                ? 'bg-amber-500 text-white shadow-xs'
                : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/60 hover:bg-amber-100 dark:hover:bg-amber-900/40'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${quickFilter === 'favorites' ? 'fill-white' : 'fill-amber-400 text-amber-500'}`} />
            <span>수업 찜 ({favoriteIds.length})</span>
          </button>

          {playedIds.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setQuickFilter((prev) => (prev === 'recent' ? 'all' : 'recent'));
                setDisplayLimit(16);
              }}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                quickFilter === 'recent'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border border-sky-200/80 dark:border-sky-800/60 hover:bg-sky-100 dark:hover:bg-sky-900/40'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>최근 실행 ({playedIds.length})</span>
            </button>
          )}

          {/* 세부 단원·묶음 필터 접기/펼치기 버튼 */}
          <button
            type="button"
            onClick={() => setShowAdvancedFilters((v) => !v)}
            aria-expanded={showAdvancedFilters}
            className={`ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
              showAdvancedFilters || activeAdvancedCount > 0
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>단원·묶음 필터</span>
            {activeAdvancedCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-emerald-600 text-white text-[10px]">
                {activeAdvancedCount}
              </span>
            )}
            {showAdvancedFilters ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* 접기/펼치기 세부 패널: 실시간 교차 카운트 단원 매핑 + 1~10집 묶음 */}
        <AnimatePresence>
          {showAdvancedFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-3 mt-1 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-extrabold text-slate-600 dark:text-slate-300 mr-1 shrink-0">
                    2022 개정 단원:
                  </span>
                  {CURRICULUM_TOPICS.map((topic) => {
                    const count =
                      topic.key === 'all'
                        ? baseFilteredForTopics.length
                        : baseFilteredForTopics.filter((g) => g.curriculumTopic === topic.key).length;
                    const isSelected = selectedTopic === topic.key;
                    const isEmpty = topic.key !== 'all' && count === 0;
                    return (
                      <button
                        key={topic.key}
                        type="button"
                        disabled={isEmpty && !isSelected}
                        onClick={() => {
                          setSelectedTopic(topic.key);
                          setDisplayLimit(16);
                        }}
                        className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                          isSelected
                            ? 'bg-emerald-600 text-white shadow-xs ring-2 ring-emerald-500/30 cursor-pointer'
                            : isEmpty
                              ? 'bg-slate-100/60 dark:bg-slate-800/40 text-slate-400 dark:text-slate-600 opacity-50 cursor-not-allowed'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer'
                        }`}
                      >
                        <span>{topic.icon}</span>
                        <span>{topic.label}</span>
                        <span
                          className={`text-[10px] px-1.5 rounded-full font-mono ${
                            isSelected
                              ? 'bg-emerald-700 text-emerald-100'
                              : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <label htmlFor="pack-select" className="text-xs font-extrabold text-slate-600 dark:text-slate-300">
                    묶음별 보기:
                  </label>
                  <select
                    id="pack-select"
                    value={selectedPack}
                    onChange={(e) => {
                      setSelectedPack(e.target.value === 'all' ? 'all' : parseInt(e.target.value, 10));
                      setDisplayLimit(16);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-sky"
                  >
                    <option value="all">전체 묶음 (1~10집)</option>
                    {Array.from({ length: 10 }, (_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1}집 (게임 {i * 10 + 1}~{(i + 1) * 10}번)
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 개인화 추천 스트립 (최근 실행 기반) */}
      {recommendedGames.games.length > 0 && !hasActiveFilter && (
        <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 border border-amber-200/60 dark:border-amber-800/40">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-extrabold text-amber-700 dark:text-amber-400">
              이 게임은 어때요?
            </span>
            <span className="text-xs text-amber-600/80 dark:text-amber-400/80">
              ({recommendedGames.topSubject} 교과 추천)
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {recommendedGames.games.map((game) => (
              <button
                key={game.id}
                type="button"
                onClick={() => launchGame(game)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-amber-200 dark:border-amber-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:border-amber-400 hover:shadow-xs transition-all cursor-pointer"
              >
                <span>{game.icon}</span>
                <span>{game.title}</span>
                <Play className="w-3 h-3 text-amber-500" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Result Counter */}
      <div className="flex items-center justify-between gap-2 flex-wrap mb-5 px-1">
        <span className="text-sm font-bold text-slate-600 dark:text-slate-300">
          검색 결과 <span className="text-emerald-500 font-extrabold">{filteredGames.length}</span>개 게임
        </span>
        <span className="text-xs text-slate-400">
          ★ 버튼으로 자주 쓰는 수업 게임을 찜해두고 1초 만에 꺼내 쓰세요
        </span>
      </div>

      {/* Games Grid */}
      {filteredGames.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleGames.map((game, idx) => {
              const isFav = favoriteIds.includes(game.id);
              return (
                <motion.div
                  key={game.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.025, 0.25) }}
                  className="group flex flex-col justify-between bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="min-w-0">
                    {/* Top Bar with Icon, Favorite Star & PIN */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="text-3xl p-2.5 bg-slate-100 dark:bg-slate-800 rounded-2xl group-hover:scale-105 transition-transform">
                        {game.icon}
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => toggleFavorite(game.id)}
                            aria-label={isFav ? `${game.title} 수업 찜 해제` : `${game.title} 수업 찜 추가`}
                            title={isFav ? '수업 찜 해제' : '수업 찜 추가'}
                            className={`p-1 rounded-md transition-colors cursor-pointer ${
                              isFav
                                ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/50'
                                : 'text-slate-300 dark:text-slate-600 hover:text-amber-400'
                            }`}
                          >
                            <Star className={`w-4 h-4 ${isFav ? 'fill-amber-400' : ''}`} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setPinTargetGame(game)}
                            className="px-2 py-0.5 rounded-md bg-emerald-500/10 hover:bg-emerald-500 hover:text-white text-emerald-600 dark:text-emerald-400 font-mono font-black text-xs transition-colors cursor-pointer"
                            title="학생용 PIN 및 QR 안내 열기"
                          >
                            PIN {game.pin}
                          </button>
                        </div>
                        <span className="text-[10px] text-slate-400 font-semibold">
                          {game.pack}집 #{game.no}
                        </span>
                      </div>
                    </div>

                    {/* Title & Tags */}
                    <div className="flex items-center gap-1.5 flex-wrap mb-2">
                      <span className="px-2 py-0.5 rounded-md bg-brand-sky/15 text-brand-navy dark:text-brand-sky font-bold text-[11px]">
                        {game.subject}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px] font-medium">
                        {game.gradeLabel}
                      </span>
                      {game.curriculumTopic && (
                        <span className="px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-800 dark:text-amber-300 text-[10.5px] font-extrabold">
                          {game.curriculumTopic}
                        </span>
                      )}
                    </div>

                    {/* 2022 개정 교과서 단원 매핑 뱃지 */}
                    {game.curriculumUnit && (
                      <div className="mb-2 px-2.5 py-1 rounded-lg bg-emerald-500/10 dark:bg-emerald-950/40 border border-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-[11px] font-bold flex items-center gap-1.5 shadow-2xs">
                        <span className="shrink-0 text-xs">📖</span>
                        <span className="truncate" title={game.curriculumUnit}>
                          {game.curriculumUnit}
                        </span>
                      </div>
                    )}

                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white line-clamp-1 mb-1">
                      {game.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {game.description}
                    </p>
                  </div>

                  {/* Card Actions */}
                  <div className="flex items-center gap-2 pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => launchGame(game)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-brand-navy hover:bg-brand-sky text-white font-extrabold text-xs shadow-sm active:scale-95 transition-all cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>체험하기</span>
                    </button>

                    <a
                      href={game.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
                      title="새 창에서 전체화면 실행"
                      aria-label={`${game.title} 새 창에서 열기`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setPinTargetGame(game)}
                      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                      title="학생용 QR 코드 및 PIN 크게 보기"
                      aria-label={`${game.title} QR 코드 및 PIN 크게 보기`}
                    >
                      <QrCode className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Load More & Show All Buttons */}
          {displayLimit < filteredGames.length && (
            <div className="flex flex-wrap justify-center gap-3 mt-10">
              <button
                type="button"
                onClick={() => setDisplayLimit((prev) => prev + 16)}
                className="flex items-center gap-2 px-7 py-3 rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-extrabold text-sm border border-slate-200 dark:border-slate-700 shadow-sm transition-all cursor-pointer"
              >
                <span>게임 더보기 ({visibleGames.length} / {filteredGames.length})</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setDisplayLimit(filteredGames.length)}
                className="px-5 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold text-sm transition-colors cursor-pointer"
              >
                전체 {filteredGames.length}개 펼치기
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8">
          <div className="text-5xl mb-3">{quickFilter === 'favorites' ? '⭐' : '🔍'}</div>
          <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            {quickFilter === 'favorites'
              ? '아직 찜한 수업 게임이 없습니다'
              : '조건에 일치하는 게임이 없습니다'}
          </h4>
          <p className="text-sm text-slate-500 mb-6">
            {quickFilter === 'favorites'
              ? '자주 쓰는 게임 카드 오른쪽 위의 ★ 버튼을 눌러 수업 찜 목록에 담아두세요.'
              : '검색어 또는 학년·과목 필터를 조금 더 넓혀보세요.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-6 py-2.5 rounded-xl bg-brand-navy text-white text-xs font-bold cursor-pointer"
          >
            필터 전체 초기화
          </button>
        </div>
      )}

      {/* 전자칠판 최적화 인페이지 게임 플레이어 모달 (ESC/배경 닫기·전체화면·모달 내 QR·다음 게임) */}
      {activePlayGame && (
        <ModalPortal>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activePlayGame.title}
            onClick={() => setActivePlayGame(null)}
            className="fixed inset-0 z-[220] flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md"
          >
          <div
            ref={playerModalRef}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full bg-slate-900 overflow-hidden shadow-2xl border border-slate-700 flex flex-col ${
              isPlayerFullscreen ? 'h-screen max-w-none rounded-none' : 'max-w-5xl h-[92vh] rounded-3xl'
            }`}
          >
            {/* Modal Bar */}
            <div className="flex items-center justify-between gap-2 px-3 sm:px-5 py-2.5 sm:py-3 bg-slate-800 border-b border-slate-700 text-white shrink-0">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <span className="text-2xl shrink-0">{activePlayGame.icon}</span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-sm sm:text-base truncate">{activePlayGame.title}</h3>
                    <button
                      type="button"
                      onClick={() => setPinTargetGame(activePlayGame)}
                      className="px-2 py-0.5 bg-emerald-500 hover:bg-emerald-400 text-white font-mono font-bold text-xs rounded transition-colors cursor-pointer shrink-0"
                      title="학생용 QR · PIN 크게 띄우기"
                    >
                      PIN {activePlayGame.pin}
                    </button>
                  </div>
                  <p className="hidden sm:block text-xs text-slate-400 truncate">{activePlayGame.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setPinTargetGame(activePlayGame)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs font-bold transition-colors cursor-pointer"
                  title="학생용 QR 코드 띄우기"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">QR 안내</span>
                </button>
                <button
                  type="button"
                  onClick={() => pickRandomGame(activePlayGame.id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-bold transition-colors cursor-pointer"
                  title="다른 게임으로 바로 전환"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">다른 게임</span>
                </button>
                <button
                  type="button"
                  onClick={togglePlayerFullscreen}
                  className="p-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 transition-colors cursor-pointer"
                  title={isPlayerFullscreen ? '전체화면 종료' : '전자칠판 전체화면'}
                  aria-label={isPlayerFullscreen ? '전체화면 종료' : '전자칠판 전체화면'}
                >
                  {isPlayerFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <a
                  href={activePlayGame.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 transition-colors"
                  title="새 창에서 열기"
                  aria-label="새 창에서 열기"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setActivePlayGame(null)}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
                  aria-label="게임 닫기"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Game Frame */}
            <div className="flex-1 bg-black w-full h-full relative">
              <iframe
                key={activePlayGame.id}
                src={activePlayGame.url}
                title={activePlayGame.title}
                className="w-full h-full border-0"
                allow="autoplay; fullscreen; clipboard-write"
              />
            </div>
          </div>
          </div>
        </ModalPortal>
      )}

      {/* Student PIN Modal (동적 로딩) */}
      {pinTargetGame && (
        <StudentPinModal
          isOpen={Boolean(pinTargetGame)}
          onClose={() => setPinTargetGame(null)}
          initialGame={pinTargetGame}
          onPlayGame={(g) => launchGame(g)}
        />
      )}
    </div>
  );
}
