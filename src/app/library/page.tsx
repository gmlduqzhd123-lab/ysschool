'use client';

/**
 * EdutechLibrary - 에듀테크 나눔 서재 페이지
 * 1. AI 도구 실전 활용 노하우 (프롬프트 복사 워크북 · 상황별 프리셋 · 북마크 · 공유)
 * 2. 교실 추천 에듀테크 도구함 (실무 필터 · 수업 조합 레시피 · 교실 QR · 클라우드 프리뷰)
 */

import { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Library,
  Sparkles,
  Wrench,
  ArrowRight,
  Bot,
  Search,
  X,
  ChevronsUpDown,
  Filter,
  Star,
  GraduationCap,
  FolderOpen,
  Compass,
} from 'lucide-react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AccordionItem from '@/components/AccordionItem';
import EduToolsSection from '@/components/EduToolsSection';
import {
  libraryData,
  KNOWHOW_SCENARIOS,
  type KnowhowScenario,
} from '@/data/libraryData';
import { eduToolsList } from '@/data/eduToolsData';
import { SITE_COUNTS } from '@/data/siteMeta';

type LibraryTab = 'knowhow' | 'tools';

const BOOKMARK_KNOWHOW_KEY = 'ysschool-bookmark-knowhow';

const KNOWHOW_CATEGORIES = [
  '전체',
  '수업자료',
  '학급경영·평가',
  '코딩·체험',
  '영상·음성',
  '연구·검색',
] as const;

export default function EdutechLibraryPage() {
  const [activeTab, setActiveTab] = useState<LibraryTab>('knowhow');
  const [searchQuery, setSearchQuery] = useState('');
  const [toolsSearchQuery, setToolsSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const [selectedScenario, setSelectedScenario] = useState<
    KnowhowScenario | 'all'
  >('all');
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  const [bookmarkIds, setBookmarkIds] = useState<number[]>([]);
  const [openedIds, setOpenedIds] = useState<number[]>([]);
  const [highlightedToolId, setHighlightedToolId] = useState<string | null>(null);
  const contentRef = useRef<HTMLElement>(null);

  // 북마크 localStorage 복원 + URL 해시/쿼리(?tab=&q=, #tools, #knowhow-N, #edutool-ID) 딥링크 동기화
  useEffect(() => {
    const applyRouteLocation = () => {
      const hash = window.location.hash.toLowerCase().replace('#', '');
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get('tab')?.toLowerCase();
      const qParam = params.get('q')?.trim() || '';

      if (hash.startsWith('edutool-')) {
        const toolId = hash.replace('edutool-', '');
        setActiveTab('tools');
        setHighlightedToolId(toolId);
        return;
      }

      if (hash.startsWith('knowhow-')) {
        const parsedId = Number(hash.replace('knowhow-', ''));
        setActiveTab('knowhow');
        if (!Number.isNaN(parsedId) && parsedId > 0) {
          setSelectedCategory('전체');
          setSelectedScenario('all');
          setBookmarksOnly(false);
          setSearchQuery('');
          setOpenedIds((prev) =>
            prev.includes(parsedId) ? prev : [...prev, parsedId],
          );
          setTimeout(() => {
            const el = document.getElementById(`knowhow-${parsedId}`);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 220);
        }
        return;
      }

      if (
        tabParam === 'tools' ||
        hash === 'tools' ||
        hash === 'toolkit' ||
        hash === 'edutools' ||
        hash === 'edutech-tools'
      ) {
        setActiveTab('tools');
        if (qParam) setToolsSearchQuery(qParam);
      } else if (
        tabParam === 'knowhow' ||
        hash === 'knowhow' ||
        hash === 'ai' ||
        hash === 'guide' ||
        hash === 'library'
      ) {
        setActiveTab('knowhow');
        if (qParam) setSearchQuery(qParam);
      } else if (qParam) {
        setSearchQuery(qParam);
      }
    };

    const raf = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem(BOOKMARK_KNOWHOW_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setBookmarkIds(
              parsed.filter((v): v is number => typeof v === 'number'),
            );
          }
        }
      } catch {
        // 무시
      }
      applyRouteLocation();
    });

    window.addEventListener('hashchange', applyRouteLocation);
    window.addEventListener('popstate', applyRouteLocation);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('hashchange', applyRouteLocation);
      window.removeEventListener('popstate', applyRouteLocation);
    };
  }, []);

  const handleTabChange = (tab: LibraryTab, scrollToTop = false) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      window.history.replaceState(
        null,
        '',
        tab === 'tools' ? '#tools' : '#knowhow',
      );
      if (scrollToTop && contentRef.current) {
        contentRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleToggle = (id: number) => {
    setOpenedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleBookmark = (id: number) => {
    setBookmarkIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem(BOOKMARK_KNOWHOW_KEY, JSON.stringify(next));
      } catch {
        // 무시
      }
      return next;
    });
  };

  // 노하우 → 도구함 교차 점프
  const handleOpenRelatedTool = (toolId: string) => {
    setActiveTab('tools');
    setToolsSearchQuery('');
    setHighlightedToolId(toolId);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#edutool-${toolId}`);
    }
    setTimeout(() => {
      setHighlightedToolId((cur) => (cur === toolId ? null : cur));
    }, 3200);
  };

  // 도구함 → 노하우 교차 점프
  const handleOpenKnowhow = (knowhowId: number) => {
    setActiveTab('knowhow');
    setSelectedCategory('전체');
    setSelectedScenario('all');
    setBookmarksOnly(false);
    setSearchQuery('');
    setOpenedIds((prev) =>
      prev.includes(knowhowId) ? prev : [...prev, knowhowId],
    );
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#knowhow-${knowhowId}`);
    }
    setTimeout(() => {
      const el = document.getElementById(`knowhow-${knowhowId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 220);
  };

  // 필터링된 노하우 목록 (프롬프트 내용 포함 검색)
  const filteredLibrary = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return libraryData.filter((item) => {
      if (selectedCategory !== '전체' && item.category !== selectedCategory) {
        return false;
      }
      if (selectedScenario !== 'all' && item.scenario !== selectedScenario) {
        return false;
      }
      if (bookmarksOnly && !bookmarkIds.includes(item.id)) {
        return false;
      }
      if (!query) return true;
      const promptsText = item.prompts
        .map((p) => `${p.label} ${p.prompt}`)
        .join(' ')
        .toLowerCase();
      return (
        item.title.toLowerCase().includes(query) ||
        item.tool.toLowerCase().includes(query) ||
        item.content.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.costTag.toLowerCase().includes(query) ||
        promptsText.includes(query)
      );
    });
  }, [searchQuery, selectedCategory, selectedScenario, bookmarksOnly, bookmarkIds]);

  const allFilteredOpen =
    filteredLibrary.length > 0 &&
    filteredLibrary.every((item) => openedIds.includes(item.id));

  const toggleAllFiltered = () => {
    if (allFilteredOpen) {
      const filteredSet = new Set(filteredLibrary.map((item) => item.id));
      setOpenedIds((prev) => prev.filter((id) => !filteredSet.has(id)));
    } else {
      const currentFilteredIds = filteredLibrary.map((item) => item.id);
      setOpenedIds((prev) => Array.from(new Set([...prev, ...currentFilteredIds])));
    }
  };

  // 카테고리별 개수 (상황/북마크 필터 반영)
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { 전체: 0 };
    libraryData.forEach((item) => {
      if (selectedScenario !== 'all' && item.scenario !== selectedScenario) return;
      if (bookmarksOnly && !bookmarkIds.includes(item.id)) return;
      counts['전체'] = (counts['전체'] || 0) + 1;
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }, [selectedScenario, bookmarksOnly, bookmarkIds]);

  // 상황별 프리셋 개수
  const scenarioCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    libraryData.forEach((item) => {
      counts[item.scenario] = (counts[item.scenario] || 0) + 1;
    });
    return counts;
  }, []);

  const hasKnowhowFilter =
    Boolean(searchQuery.trim()) ||
    selectedCategory !== '전체' ||
    selectedScenario !== 'all' ||
    bookmarksOnly;

  const resetKnowhowFilters = () => {
    setSearchQuery('');
    setSelectedCategory('전체');
    setSelectedScenario('all');
    setBookmarksOnly(false);
  };

  const totalPromptCount = useMemo(
    () => libraryData.reduce((sum, item) => sum + item.prompts.length, 0),
    [],
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
      {/* Header */}
      <Header />

      {/* Hero Banner */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, #0f1d3d 0%, #1a2f5e 50%, #0c1a38 100%)',
        }}
      >
        <div className="absolute top-10 left-1/3 w-80 h-80 bg-violet-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-5 py-2 mb-6 backdrop-blur-sm"
          >
            <Library className="h-4 w-4 text-violet-300" />
            <span className="text-sm font-semibold text-violet-200">
              Edutech Library &amp; Toolkit
            </span>
          </motion.div>

          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight tracking-tight"
          >
            에듀테크 나눔 서재
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed break-keep"
          >
            바쁜 선생님들을 위한{' '}
            <strong className="text-violet-300 font-extrabold">
              AI 실전 노하우 {libraryData.length}종 (복사 프롬프트 {totalPromptCount}개)
            </strong>
            과{' '}
            <strong className="text-amber-300 font-extrabold">
              교실 검증 추천 에듀테크 도구함 {eduToolsList.length}종
            </strong>
            을 한곳에 모았습니다.
          </motion.p>

          {/* 서재 내부 탭 전환 스위처 (ARIA Tablist) */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="mt-8 sm:mt-10 flex justify-center w-full px-2 sm:px-0"
          >
            <div
              role="tablist"
              aria-label="에듀테크 나눔 서재 탭"
              className="flex flex-col sm:flex-row w-full sm:w-auto max-w-md sm:max-w-none p-1.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl gap-1.5 sm:gap-1"
            >
              <button
                type="button"
                role="tab"
                id="library-tab-knowhow"
                aria-selected={activeTab === 'knowhow'}
                aria-controls="library-panel-knowhow"
                onClick={() => handleTabChange('knowhow')}
                className={`flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-extrabold text-sm transition-all duration-200 cursor-pointer w-full sm:w-auto ${
                  activeTab === 'knowhow'
                    ? 'bg-white text-slate-900 shadow-lg scale-[1.01] sm:scale-[1.02]'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <Sparkles
                  className={`w-4 h-4 shrink-0 ${
                    activeTab === 'knowhow' ? 'text-violet-600' : 'text-slate-300'
                  }`}
                />
                <span>AI 도구 활용 노하우</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-bold shrink-0 ${
                    activeTab === 'knowhow'
                      ? 'bg-violet-100 text-violet-700'
                      : 'bg-white/20 text-white'
                  }`}
                >
                  {libraryData.length}종
                </span>
              </button>

              <button
                type="button"
                role="tab"
                id="library-tab-tools"
                aria-selected={activeTab === 'tools'}
                aria-controls="library-panel-tools"
                onClick={() => handleTabChange('tools')}
                className={`flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-extrabold text-sm transition-all duration-200 cursor-pointer w-full sm:w-auto ${
                  activeTab === 'tools'
                    ? 'bg-white text-slate-900 shadow-lg scale-[1.01] sm:scale-[1.02]'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                <Wrench
                  className={`w-4 h-4 shrink-0 ${
                    activeTab === 'tools' ? 'text-amber-600' : 'text-slate-300'
                  }`}
                />
                <span>추천 에듀테크 도구함</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-bold shrink-0 ${
                    activeTab === 'tools'
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-white/20 text-white'
                  }`}
                >
                  {eduToolsList.length}종
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Main Content Area */}
      <main
        id="main-content"
        ref={contentRef}
        className="scroll-mt-24 flex-grow max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 w-full"
      >
        <AnimatePresence mode="wait">
          {activeTab === 'knowhow' ? (
            /* 탭 1: AI 도구 실전 활용 노하우 워크북 */
            <motion.div
              key="knowhow-tab"
              id="library-panel-knowhow"
              role="tabpanel"
              aria-labelledby="library-tab-knowhow"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 max-w-4xl mx-auto"
            >
              {/* 소개 헤더 */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="p-1.5 rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <h2 className="text-xl font-black text-slate-900 dark:text-white">
                    AI 도구 실전 활용 노하우
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-violet-100 dark:bg-violet-950/50 text-violet-700 dark:text-violet-300 text-xs font-extrabold">
                    총 {libraryData.length}종
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  카드를 열면 실전 프롬프트 원클릭 복사·ChatGPT/Gemini 바로 실행이 가능합니다.
                </p>
              </div>

              {/* 상황(업무 목적)별 빠른 처방전 프리셋 */}
              <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 text-xs font-black text-slate-700 dark:text-slate-200">
                    <Compass className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                    <span>지금 필요한 교실 상황별 빠른 처방전</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBookmarksOnly((prev) => !prev)}
                    aria-pressed={bookmarksOnly}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold border transition-all cursor-pointer ${
                      bookmarksOnly
                        ? 'bg-amber-500 text-white border-amber-500'
                        : 'bg-amber-50/70 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-800/60 hover:bg-amber-100 dark:hover:bg-amber-950/60'
                    }`}
                  >
                    <Star
                      className={`w-3.5 h-3.5 ${
                        bookmarksOnly ? 'fill-white text-white' : 'fill-amber-400 text-amber-500'
                      }`}
                    />
                    <span>내 서재 북마크 ({bookmarkIds.length})</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                  {KNOWHOW_SCENARIOS.map((sc) => {
                    const isSelected = selectedScenario === sc.id;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() =>
                          setSelectedScenario((cur) =>
                            cur === sc.id ? 'all' : sc.id,
                          )
                        }
                        aria-pressed={isSelected}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-violet-600 text-white border-violet-600 shadow-md'
                            : 'bg-slate-50/80 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 border-slate-200/80 dark:border-slate-700 hover:border-violet-400 dark:hover:border-violet-500'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="text-xs font-black leading-snug break-keep">
                            {sc.label}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${
                              isSelected
                                ? 'bg-white/20 text-white'
                                : 'bg-white dark:bg-slate-700 text-slate-500 dark:text-slate-300'
                            }`}
                          >
                            {scenarioCounts[sc.id] || 0}
                          </span>
                        </div>
                        <p
                          className={`text-[11px] leading-snug break-keep line-clamp-2 ${
                            isSelected
                              ? 'text-violet-100'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {sc.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 검색 및 카테고리 필터 컨트롤 바 */}
              <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                {/* 실시간 검색창 */}
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="도구 이름, 수업 키워드, 프롬프트 검색 (예: 루브릭, 세특, PDF, 퀴즈, 학급송)"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 cursor-pointer"
                      aria-label="검색어 지우기"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* 카테고리 필터 칩 */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 mr-1 inline-flex items-center gap-1">
                    <Filter className="w-3 h-3" /> 분류:
                  </span>
                  {KNOWHOW_CATEGORIES.map((cat) => {
                    const count = categoryCounts[cat] || 0;
                    const isSelected = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        disabled={cat !== '전체' && count === 0}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                          isSelected
                            ? 'bg-violet-600 text-white shadow-sm cursor-pointer'
                            : count === 0 && cat !== '전체'
                            ? 'bg-slate-50 text-slate-300 dark:bg-slate-800/40 dark:text-slate-600 cursor-not-allowed'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer'
                        }`}
                      >
                        <span>{cat}</span>
                        <span
                          className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                            isSelected
                              ? 'bg-violet-700 text-violet-100'
                              : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* 컨트롤 하단 상태 및 전체 펼치기/접기 */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400">
                  <div>
                    표시 노하우:{' '}
                    <strong className="text-violet-600 dark:text-violet-400 font-extrabold">
                      {filteredLibrary.length}
                    </strong>
                    건
                    {hasKnowhowFilter && (
                      <button
                        type="button"
                        onClick={resetKnowhowFilters}
                        className="ml-3 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline cursor-pointer"
                      >
                        필터 초기화
                      </button>
                    )}
                  </div>

                  {filteredLibrary.length > 0 && (
                    <button
                      type="button"
                      onClick={toggleAllFiltered}
                      className="inline-flex items-center gap-1 font-bold text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 transition-colors cursor-pointer"
                    >
                      <ChevronsUpDown className="w-3.5 h-3.5" />
                      <span>{allFilteredOpen ? '모두 접기' : '모두 펼치기'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* 아코디언 목록 */}
              {filteredLibrary.length > 0 ? (
                <div className="flex flex-col gap-3.5">
                  {filteredLibrary.map((item, i) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(i * 0.025, 0.25), duration: 0.25 }}
                    >
                      <AccordionItem
                        item={item}
                        isOpen={openedIds.includes(item.id)}
                        onToggle={() => handleToggle(item.id)}
                        isBookmarked={bookmarkIds.includes(item.id)}
                        onToggleBookmark={handleToggleBookmark}
                        onOpenRelatedTool={handleOpenRelatedTool}
                      />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
                  <p className="text-3xl mb-2">🔍</p>
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
                    조건에 맞는 노하우가 없습니다.
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    다른 검색어를 입력하시거나 상황·북마크 필터를 해제해 보세요.
                  </p>
                  <button
                    type="button"
                    onClick={resetKnowhowFilters}
                    className="mt-4 px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold hover:bg-violet-700 transition-all cursor-pointer"
                  >
                    전체 노하우 보기
                  </button>
                </div>
              )}

              {/* 노하우 탭 하단 도구함 유도 배너 (전환 시 상단 스크롤) */}
              <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-slate-900 dark:to-slate-900/60 border border-amber-200/80 dark:border-amber-900/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                    <Wrench className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-slate-900 dark:text-white">
                      수업에 바로 쓰는 {eduToolsList.length}가지 추천 에듀테크 도구함
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 break-keep">
                      무료 여부·로그인 조건 필터, 수업 조합 레시피, 학생 공유용 QR까지 한눈에 확인하세요.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleTabChange('tools', true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs shadow-sm hover:shadow transition-all shrink-0 cursor-pointer"
                >
                  <span>도구함 탭 보기 ({eduToolsList.length}종)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ) : (
            /* 탭 2: 교실 추천 에듀테크 도구함 */
            <motion.div
              key="tools-tab"
              id="library-panel-tools"
              role="tabpanel"
              aria-labelledby="library-tab-tools"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <EduToolsSection
                searchQuery={toolsSearchQuery}
                onSearchQueryChange={setToolsSearchQuery}
                highlightedToolId={highlightedToolId}
                onClearHighlightedTool={() => setHighlightedToolId(null)}
                onOpenKnowhow={handleOpenKnowhow}
              />

              {/* 도구함 탭 하단 노하우 유도 배너 (전환 시 상단 스크롤) */}
              <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-violet-50 to-indigo-50 dark:from-slate-900 dark:to-slate-900/60 border border-violet-200/80 dark:border-violet-900/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-slate-900 dark:text-white">
                      AI 도구 200% 활용하는 {libraryData.length}가지 실전 프롬프트 &amp; 노하우
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 break-keep">
                      NotebookLM, Gemini, Gamma, Suno, Perplexity, 티처블 머신까지 원클릭 복사 프롬프트 모음
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleTabChange('knowhow', true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-extrabold text-xs shadow-sm hover:shadow transition-all shrink-0 cursor-pointer"
                >
                  <span>노하우 탭 보기 ({libraryData.length}종)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 하단 공통 CTA (연수·수업자료·배움게임·놀이터 확장 연결) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="mt-16 text-center bg-gradient-to-r from-slate-100 to-slate-200/60 dark:from-slate-900 dark:to-slate-800/60 rounded-3xl p-8 border border-slate-200 dark:border-slate-800"
        >
          <p className="text-2xl mb-2">💡</p>
          <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">
            수업 준비를 더 빠르게 도와드릴까요?
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 break-keep">
            연수 강의안·교실 수업 지도안부터 {SITE_COUNTS.learningGames}종 배움게임과 AI 프롬프트 놀이터까지 바로 이어서 활용해 보세요.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <Link
              href="/training"
              className="inline-flex items-center gap-2 bg-slate-900 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-900 font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all shadow-md"
            >
              <GraduationCap className="w-4 h-4" />
              연수 자료실 ({SITE_COUNTS.trainingMaterials}종)
            </Link>
            <Link
              href="/materials"
              className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 transition-all shadow-xs"
            >
              <FolderOpen className="w-4 h-4 text-emerald-500" />
              수업 자료실
            </Link>
            <Link
              href="/showcase"
              className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 transition-all shadow-xs"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              {SITE_COUNTS.learningGames}종 배움게임
            </Link>
            <Link
              href="/playground"
              className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 transition-all shadow-xs"
            >
              <Bot className="w-4 h-4 text-sky-500" />
              AI 프롬프트 놀이터
            </Link>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
