'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Search,
  X,
  LayoutGrid,
  Cloud,
  Wrench,
  Star,
  QrCode,
  Sparkles,
  Layers,
  ChevronDown,
  ChevronUp,
  Check,
  Copy,
  UserCheck,
  Coins,
  Users,
  ArrowRight,
} from 'lucide-react';
import {
  eduToolsList,
  eduToolCombos,
  categoryLabels,
  categoryColors,
  categoryBadgeStyles,
  pricingLabels,
  studentLoginLabels,
  EduToolCategory,
  EduToolItem,
} from '@/data/eduToolsData';
import EduToolLogo from './EduToolLogo';
import ModalPortal from './ModalPortal';

const FAVORITE_TOOLS_KEY = 'ysschool-favorite-edutools';

interface EduToolsSectionProps {
  initialCategory?: EduToolCategory;
  searchQuery?: string;
  onSearchQueryChange?: (q: string) => void;
  highlightedToolId?: string | null;
  onClearHighlightedTool?: () => void;
  onOpenKnowhow?: (knowhowId: number) => void;
}

export default function EduToolsSection({
  initialCategory = 'all',
  searchQuery: controlledQuery,
  onSearchQueryChange,
  highlightedToolId,
  onClearHighlightedTool,
  onOpenKnowhow,
}: EduToolsSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<EduToolCategory>(initialCategory);
  const [internalQuery, setInternalQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'cloud'>('grid');
  const [selectedCloudId, setSelectedCloudId] = useState<string>(
    eduToolsList[0]?.id || '',
  );
  const [freeOnly, setFreeOnly] = useState(false);
  const [noLoginOnly, setNoLoginOnly] = useState(false);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [showCombos, setShowCombos] = useState(true);
  const [localHighlightId, setLocalHighlightId] = useState<string | null>(null);

  // QR 공유 모달 상태
  const [qrTargetTool, setQrTargetTool] = useState<EduToolItem | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedQrUrl, setCopiedQrUrl] = useState(false);

  const searchQuery =
    controlledQuery !== undefined ? controlledQuery : internalQuery;
  const setSearchQuery = (val: string) => {
    if (onSearchQueryChange) {
      onSearchQueryChange(val);
    } else {
      setInternalQuery(val);
    }
  };

  // localStorage 즐겨찾기 초기 복원 (React 19 set-state-in-effect 회피)
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem(FAVORITE_TOOLS_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setFavoriteIds(parsed.filter((v): v is string => typeof v === 'string'));
          }
        }
      } catch {
        // 무시
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  // 외부에서 highlightedToolId가 지정되면 해당 카드로 스크롤
  const activeHighlightId = highlightedToolId || localHighlightId;
  useEffect(() => {
    if (!activeHighlightId) return;
    const timer = setTimeout(() => {
      const el = document.getElementById(`edutool-${activeHighlightId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [activeHighlightId]);

  // QR 코드 동적 생성
  useEffect(() => {
    if (!qrTargetTool) return;
    let cancelled = false;
    import('qrcode')
      .then((QRCode) =>
        QRCode.toDataURL(qrTargetTool.url, {
          width: 300,
          margin: 2,
          color: { dark: '#0f172a', light: '#ffffff' },
        }),
      )
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQrTargetTool(null);
        setQrDataUrl('');
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      cancelled = true;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [qrTargetTool]);

  const toggleFavorite = (id: string) => {
    setFavoriteIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem(FAVORITE_TOOLS_KEY, JSON.stringify(next));
      } catch {
        // 무시
      }
      return next;
    });
  };

  const handleJumpToTool = (toolId: string) => {
    setActiveCategory('all');
    setSearchQuery('');
    setFreeOnly(false);
    setNoLoginOnly(false);
    setFavoritesOnly(false);
    setViewMode('grid');
    setLocalHighlightId(toolId);
    onClearHighlightedTool?.();
    setTimeout(() => {
      setLocalHighlightId((cur) => (cur === toolId ? null : cur));
    }, 2800);
  };

  const handleCopyQrUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedQrUrl(true);
      setTimeout(() => setCopiedQrUrl(false), 1800);
    } catch {
      // 무시
    }
  };

  const categories: EduToolCategory[] = [
    'all',
    'writing',
    'publishing',
    'creative',
    'ai',
    'collab',
    'quiz',
    'game',
  ];

  // 도구 빠른 조회 맵 (콤보 표시용)
  const toolMap = useMemo(() => {
    const map = new Map<string, EduToolItem>();
    eduToolsList.forEach((t) => map.set(t.id, t));
    return map;
  }, []);

  // 필터링된 도구 목록
  const filteredTools = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return eduToolsList.filter((tool) => {
      if (activeCategory !== 'all' && tool.category !== activeCategory) {
        return false;
      }
      if (freeOnly && tool.pricing !== 'free' && tool.pricing !== 'edu-free') {
        return false;
      }
      if (noLoginOnly && tool.studentLogin !== 'no-login') {
        return false;
      }
      if (favoritesOnly && !favoriteIds.includes(tool.id)) {
        return false;
      }
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.desc.toLowerCase().includes(q) ||
        tool.highlight.toLowerCase().includes(q) ||
        tool.badge.toLowerCase().includes(q) ||
        tool.targetAudience.toLowerCase().includes(q) ||
        categoryLabels[tool.category].toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery, freeOnly, noLoginOnly, favoritesOnly, favoriteIds]);

  // 카테고리별 도구 개수 계산 (조건 토글 반영)
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: 0 };
    eduToolsList.forEach((tool) => {
      if (freeOnly && tool.pricing !== 'free' && tool.pricing !== 'edu-free') return;
      if (noLoginOnly && tool.studentLogin !== 'no-login') return;
      if (favoritesOnly && !favoriteIds.includes(tool.id)) return;
      counts.all = (counts.all || 0) + 1;
      counts[tool.category] = (counts[tool.category] || 0) + 1;
    });
    return counts;
  }, [freeOnly, noLoginOnly, favoritesOnly, favoriteIds]);

  const hasActiveFilter =
    Boolean(searchQuery.trim()) ||
    activeCategory !== 'all' ||
    freeOnly ||
    noLoginOnly ||
    favoritesOnly;

  const resetAllFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setFreeOnly(false);
    setNoLoginOnly(false);
    setFavoritesOnly(false);
    onClearHighlightedTool?.();
  };

  // 클라우드 뷰에서 현재 미리보기 대상 도구
  const activeCloudTool = useMemo(() => {
    if (filteredTools.length === 0) return null;
    return (
      filteredTools.find((t) => t.id === selectedCloudId) || filteredTools[0]
    );
  }, [filteredTools, selectedCloudId]);

  const sizeClasses: Record<string, string> = {
    lg: 'text-sm sm:text-base px-4 py-2.5',
    md: 'text-xs sm:text-sm px-3.5 py-2',
    sm: 'text-xs px-3 py-1.5',
  };

  const pricingPillClass = (pricing: EduToolItem['pricing']) => {
    if (pricing === 'free') {
      return 'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60';
    }
    if (pricing === 'edu-free') {
      return 'bg-sky-50 text-sky-700 border-sky-200/80 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-800/60';
    }
    return 'bg-slate-100 text-slate-600 border-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';
  };

  const loginPillClass = (login: EduToolItem['studentLogin']) => {
    if (login === 'no-login') {
      return 'bg-violet-50 text-violet-700 border-violet-200/80 dark:bg-violet-950/40 dark:text-violet-300 dark:border-violet-800/60';
    }
    if (login === 'account') {
      return 'bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60';
    }
    return 'bg-slate-100 text-slate-600 border-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';
  };

  return (
    <div className="w-full">
      {/* 상단 안내 & 뷰 모드 토글 */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200/80 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="p-1.5 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <Wrench className="w-4 h-4" />
            </span>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              교실 추천 에듀테크 도구함
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 text-xs font-extrabold">
              {eduToolsList.length}종
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            무료 여부·학생 로그인 조건을 한눈에 비교하고, 교실 전자칠판 QR로 즉시 공유하세요.
          </p>
        </div>

        {/* 뷰 모드 토글 (카드 보기 / 클라우드 보기) */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <div
            role="group"
            aria-label="도구함 보기 방식 선택"
            className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>카드 보기</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('cloud')}
              aria-pressed={viewMode === 'cloud'}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                viewMode === 'cloud'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Cloud className="w-3.5 h-3.5" />
              <span>클라우드 보기</span>
            </button>
          </div>
        </div>
      </div>

      {/* 수업 흐름별 에듀테크 조합 레시피 (접이식) */}
      <div className="mb-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <button
          type="button"
          onClick={() => setShowCombos((prev) => !prev)}
          aria-expanded={showCombos}
          className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shrink-0">
              <Layers className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <span className="text-sm font-black text-slate-900 dark:text-white">
                수업 흐름별 에듀테크 조합 레시피 (추천 콤보 {eduToolCombos.length}종)
              </span>
              <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400 ml-2">
                도구 이름을 누르면 아래 해당 카드로 바로 이동합니다
              </span>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400 shrink-0">
            <span>{showCombos ? '접기' : '펼치기'}</span>
            {showCombos ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {showCombos && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="px-4 sm:px-5 pb-4 pt-1 grid grid-cols-1 md:grid-cols-2 gap-3 border-t border-slate-100 dark:border-slate-800">
                {eduToolCombos.map((combo) => (
                  <div
                    key={combo.id}
                    className={`rounded-2xl p-4 bg-gradient-to-br border ${combo.accentClass}`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="text-sm font-black text-slate-900 dark:text-white break-keep">
                        {combo.title}
                      </h3>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-white/80 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 shrink-0">
                        {combo.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed break-keep mb-3">
                      {combo.summary}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {combo.steps.map((step, sIdx) => {
                        const targetTool = toolMap.get(step.toolId);
                        if (!targetTool) return null;
                        return (
                          <div key={step.toolId} className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleJumpToTool(targetTool.id)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/95 dark:bg-slate-800/95 border border-slate-200/80 dark:border-slate-700 hover:border-amber-400 dark:hover:border-amber-500 shadow-2xs text-left transition-all cursor-pointer"
                            >
                              <span className="text-[10px] font-black text-amber-600 dark:text-amber-400">
                                {sIdx + 1}
                              </span>
                              <span className="text-xs font-extrabold text-slate-800 dark:text-white">
                                {targetTool.name}
                              </span>
                              <span className="text-[10px] text-slate-500 dark:text-slate-400 hidden sm:inline">
                                · {step.role}
                              </span>
                            </button>
                            {sIdx < combo.steps.length - 1 && (
                              <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 검색 + 실무 빠른 조건 필터 + 카테고리 필터 */}
      <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4 mb-7">
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          {/* 검색 입력창 */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="도구 이름, 기능, 학년, 키워드 검색 (예: 자작자작, NotebookLM, 퀴즈, 로그인 불필요)..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 cursor-pointer"
                aria-label="검색어 지우기"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* 실무 조건 빠른 토글 3종 */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFreeOnly((prev) => !prev)}
              aria-pressed={freeOnly}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                freeOnly
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
              }`}
            >
              <Coins className="w-3.5 h-3.5" />
              <span>완전·교육용 무료만</span>
            </button>

            <button
              type="button"
              onClick={() => setNoLoginOnly((prev) => !prev)}
              aria-pressed={noLoginOnly}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                noLoginOnly
                  ? 'bg-violet-600 text-white border-violet-600 shadow-xs'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-violet-400'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>학생 로그인 불필요</span>
            </button>

            <button
              type="button"
              onClick={() => setFavoritesOnly((prev) => !prev)}
              aria-pressed={favoritesOnly}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                favoritesOnly
                  ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400'
              }`}
            >
              <Star
                className={`w-3.5 h-3.5 ${
                  favoritesOnly ? 'fill-white text-white' : 'text-amber-500'
                }`}
              />
              <span>즐겨찾기 ({favoriteIds.length})</span>
            </button>
          </div>
        </div>

        {/* 카테고리 칩 필터 */}
        <div
          role="toolbar"
          aria-label="에듀테크 카테고리 필터"
          className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/80"
        >
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            const count = categoryCounts[cat] || 0;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={isSelected}
                disabled={cat !== 'all' && count === 0}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm cursor-pointer'
                    : count === 0 && cat !== 'all'
                    ? 'bg-slate-50 dark:bg-slate-800/40 text-slate-300 dark:text-slate-600 border border-slate-100 dark:border-slate-800 cursor-not-allowed'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer'
                }`}
              >
                <span>{categoryLabels[cat]}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-semibold ${
                    isSelected
                      ? 'bg-white/20 dark:bg-slate-900/20 text-white dark:text-slate-900'
                      : 'bg-white/80 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 결과 개수 표시 */}
        {hasActiveFilter && (
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1">
            <p>
              총 {eduToolsList.length}종 중{' '}
              <strong className="text-slate-900 dark:text-white font-extrabold">
                {filteredTools.length}종
              </strong>
              의 도구가 표시됩니다.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-amber-600 dark:text-amber-400 font-bold hover:underline cursor-pointer"
            >
              필터 초기화
            </button>
          </div>
        )}
      </div>

      {/* 도구 목록 렌더링 */}
      {filteredTools.length === 0 ? (
        <div className="py-16 text-center rounded-2xl bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-800 p-8">
          <Wrench className="w-10 h-10 mx-auto text-slate-400 mb-3 opacity-60" />
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
            조건에 맞는 에듀테크 도구가 없습니다
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            검색어나 조건 필터(무료·로그인 불필요·즐겨찾기)를 완화해 보세요.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold hover:opacity-90 cursor-pointer"
          >
            전체 도구 보기
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        /* 1) 카드 그리드 모드 */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTools.map((tool, idx) => {
            const badgeStyle = categoryBadgeStyles[tool.category];
            const isFav = favoriteIds.includes(tool.id);
            const isHighlighted = activeHighlightId === tool.id;
            return (
              <motion.div
                key={tool.id}
                id={`edutool-${tool.id}`}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(idx * 0.025, 0.25), duration: 0.25 }}
                className={`scroll-mt-28 group relative flex flex-col justify-between p-5 rounded-3xl bg-white dark:bg-slate-900 border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                  isHighlighted
                    ? 'border-amber-500 ring-2 ring-amber-400/50 shadow-lg'
                    : `border-slate-200 dark:border-slate-800 hover:border-amber-500/50 dark:hover:border-amber-500/50 ${
                        tool.brandBg || ''
                      }`
                }`}
              >
                <div>
                  {/* 카드 상단: 로고 + 뱃지 + 제목 + 즐겨찾기 */}
                  <div className="flex items-start gap-3 mb-3">
                    <EduToolLogo tool={tool} size="md" />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1.5 mb-1">
                        <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-extrabold border ${badgeStyle.bg} ${badgeStyle.text} ${badgeStyle.border}`}
                          >
                            {categoryLabels[tool.category]}
                          </span>
                          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 truncate">
                            {tool.badge}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleFavorite(tool.id)}
                          aria-label={isFav ? `${tool.name} 즐겨찾기 해제` : `${tool.name} 즐겨찾기`}
                          aria-pressed={isFav}
                          className="p-1 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-950/40 transition-colors cursor-pointer shrink-0"
                        >
                          <Star
                            className={`w-4 h-4 ${
                              isFav
                                ? 'fill-amber-400 text-amber-500'
                                : 'text-slate-300 dark:text-slate-600 hover:text-amber-400'
                            }`}
                          />
                        </button>
                      </div>

                      <h3 className="text-base sm:text-[17px] font-black text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors leading-snug break-keep">
                        {tool.name}
                      </h3>
                    </div>
                  </div>

                  {/* 실무 판단 뱃지 3종 (비용 · 로그인 · 대상) */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-3">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-extrabold border ${pricingPillClass(
                        tool.pricing,
                      )}`}
                    >
                      {pricingLabels[tool.pricing]}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-extrabold border ${loginPillClass(
                        tool.studentLogin,
                      )}`}
                    >
                      {studentLoginLabels[tool.studentLogin]}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 border border-slate-200/70 dark:border-slate-700/80">
                      <Users className="w-2.5 h-2.5" />
                      {tool.targetAudience}
                    </span>
                  </div>

                  {/* 한 줄 설명 */}
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 leading-relaxed break-keep">
                    {tool.desc}
                  </p>

                  {/* 교실 실전 활용 포인트 */}
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed break-keep bg-slate-50/80 dark:bg-slate-800/60 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800/80">
                    💡 {tool.highlight}
                  </p>
                </div>

                {/* 하단 액션 바: QR + 연관 노하우 + 공식 사이트 */}
                <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setQrDataUrl('');
                        setQrTargetTool(tool);
                      }}
                      title={`${tool.name} 교실 공유 QR 띄우기`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-[11px] font-bold transition-colors cursor-pointer"
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span>QR</span>
                    </button>

                    {tool.relatedKnowhowId && onOpenKnowhow && (
                      <button
                        type="button"
                        onClick={() => onOpenKnowhow(tool.relatedKnowhowId!)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-violet-50 dark:bg-violet-950/40 hover:bg-violet-100 dark:hover:bg-violet-950/70 text-violet-700 dark:text-violet-300 border border-violet-200/70 dark:border-violet-800/60 text-[11px] font-extrabold transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>노하우</span>
                      </button>
                    )}
                  </div>

                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${tool.name} 사이트로 이동 (새 창)`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-white hover:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-900 text-xs font-extrabold transition-all shadow-xs cursor-pointer"
                  >
                    <span>바로가기</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* 2) 터치·전자칠판 친화 인터랙티브 태그 클라우드 + 하단 프리뷰 독 */
        <div className="space-y-4">
          <div className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-inner">
            <p className="text-center text-xs font-bold text-slate-400 dark:text-slate-500 mb-6">
              원하는 도구 태그를 선택하면 아래 미리보기 패널에서 상세 정보·QR 공유·공식 사이트 이동을 할 수 있습니다.
            </p>
            <motion.div
              layout
              className="flex flex-wrap justify-center items-center gap-2.5 sm:gap-3 max-w-4xl mx-auto"
            >
              {filteredTools.map((tool) => {
                const isSelected = activeCloudTool?.id === tool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => setSelectedCloudId(tool.id)}
                    onMouseEnter={() => setSelectedCloudId(tool.id)}
                    onFocus={() => setSelectedCloudId(tool.id)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-2 rounded-2xl font-black text-white bg-gradient-to-r ${
                      categoryColors[tool.category]
                    } shadow-md transition-all duration-200 cursor-pointer ${
                      sizeClasses[tool.size]
                    } ${
                      isSelected
                        ? 'scale-105 ring-4 ring-amber-400/60 shadow-xl'
                        : 'opacity-90 hover:opacity-100 hover:scale-105'
                    }`}
                  >
                    <EduToolLogo
                      tool={tool}
                      size="sm"
                      className="bg-white/95 border-white/40 shadow-xs"
                    />
                    <span>{tool.name}</span>
                  </button>
                );
              })}
            </motion.div>
          </div>

          {/* 클라우드 선택 도구 하단 프리뷰 독 (모바일·전자칠판 잘림 없음) */}
          {activeCloudTool && (
            <motion.div
              key={activeCloudTool.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border-2 border-amber-300/80 dark:border-amber-700/60 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-5"
            >
              <div className="flex items-start gap-4 min-w-0">
                <EduToolLogo tool={activeCloudTool} size="lg" />
                <div className="min-w-0 space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-lg font-black text-slate-900 dark:text-white">
                      {activeCloudTool.name}
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold border ${pricingPillClass(
                        activeCloudTool.pricing,
                      )}`}
                    >
                      {pricingLabels[activeCloudTool.pricing]}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold border ${loginPillClass(
                        activeCloudTool.studentLogin,
                      )}`}
                    >
                      {studentLoginLabels[activeCloudTool.studentLogin]}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      {activeCloudTool.targetAudience}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-200 break-keep">
                    {activeCloudTool.desc}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 break-keep">
                    💡 {activeCloudTool.highlight}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                <button
                  type="button"
                  onClick={() => {
                    setQrDataUrl('');
                    setQrTargetTool(activeCloudTool);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-extrabold transition-colors cursor-pointer"
                >
                  <QrCode className="w-4 h-4" />
                  <span>교실 QR</span>
                </button>

                {activeCloudTool.relatedKnowhowId && onOpenKnowhow && (
                  <button
                    type="button"
                    onClick={() => onOpenKnowhow(activeCloudTool.relatedKnowhowId!)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-violet-100 dark:bg-violet-950/60 hover:bg-violet-200 dark:hover:bg-violet-900/70 text-violet-700 dark:text-violet-300 text-xs font-extrabold transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>실전 노하우</span>
                  </button>
                )}

                <a
                  href={activeCloudTool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold shadow-sm transition-colors"
                >
                  <span>공식 사이트 열기</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          )}
        </div>
      )}

      {/* 교실 전자칠판 공유용 QR 모달 */}
      <ModalPortal lockScroll={Boolean(qrTargetTool)}>
        <AnimatePresence>
          {qrTargetTool && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setQrTargetTool(null);
                setQrDataUrl('');
              }}
              className="fixed inset-0 z-[240] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
            >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="edutool-qr-title"
              className="relative w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={() => {
                  setQrTargetTool(null);
                  setQrDataUrl('');
                }}
                aria-label="QR 모달 닫기"
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2.5 mb-2">
                <EduToolLogo tool={qrTargetTool} size="sm" />
                <div className="text-left">
                  <p className="text-[11px] font-bold text-amber-600 dark:text-amber-400">
                    학생 태블릿·크롬북 즉시 접속 QR
                  </p>
                  <h3
                    id="edutool-qr-title"
                    className="text-lg font-black text-slate-900 dark:text-white leading-tight"
                  >
                    {qrTargetTool.name}
                  </h3>
                </div>
              </div>

              <div className="my-4 p-4 rounded-2xl bg-white border border-slate-200 inline-flex items-center justify-center min-w-[232px] min-h-[232px]">
                {qrDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={qrDataUrl}
                    alt={`${qrTargetTool.name} 접속 QR 코드`}
                    className="w-52 h-52 object-contain"
                  />
                ) : (
                  <div className="w-52 h-52 flex items-center justify-center text-xs text-slate-400">
                    QR 생성 중...
                  </div>
                )}
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 break-all mb-4 font-mono bg-slate-50 dark:bg-slate-800/80 px-3 py-1.5 rounded-xl">
                {qrTargetTool.url}
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyQrUrl(qrTargetTool.url)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-extrabold transition-colors cursor-pointer"
                >
                  {copiedQrUrl ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>주소 복사됨</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>주소 복사</span>
                    </>
                  )}
                </button>
                <a
                  href={qrTargetTool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold transition-colors"
                >
                  <span>새 창 열기</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </ModalPortal>
    </div>
  );
}
