'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Search,
  Sparkles,
  Code2,
  GraduationCap,
  Briefcase,
  Gamepad2,
  Layers,
  ArrowUpRight,
  Maximize2,
  Star,
  Lightbulb,
  Hash,
  Flame,
  RotateCcw,
  LayoutGrid,
  Image as ImageIcon,
  QrCode,
  Clock,
  Copy,
  Check,
  X,
} from 'lucide-react';
import Image from 'next/image';
import confetti from 'canvas-confetti';
import QRCode from 'qrcode';
import ModalPortal from '@/components/ModalPortal';
import {
  yscodeApps,
  yscodeCategoryMeta,
  yscodeCategoryOrder,
  getYsCodeCoverUrl,
  YsCodeApp,
  YsCodeCategory,
} from '@/data/yscodeData';

interface YsCodeAppsGridProps {
  onPreview?: (app: { url: string; title: string }) => void;
}

type CategoryFilter = '전체' | '🆕 신규' | '⭐ 즐겨찾기' | YsCodeCategory;
type ViewMode = 'cover' | 'compact';

export default function YsCodeAppsGrid({ onPreview }: YsCodeAppsGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('전체');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [expandedTipId, setExpandedTipId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('cover');
  const [failedCovers, setFailedCovers] = useState<Record<string, boolean>>({});
  const [qrApp, setQrApp] = useState<YsCodeApp | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [copiedQrUrl, setCopiedQrUrl] = useState(false);

  // 로컬스토리지에서 즐겨찾기·최근 실행 앱 및 뷰 모드 복원
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem('ys_favorite_apps');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setFavorites(parsed);
          }
        }
        const savedRecent = localStorage.getItem('ys_recent_yscode_apps');
        if (savedRecent) {
          const parsed = JSON.parse(savedRecent);
          if (Array.isArray(parsed)) {
            setRecentIds(parsed.filter((v): v is string => typeof v === 'string').slice(0, 4));
          }
        }
        const savedView = localStorage.getItem('ys_apps_view_mode');
        if (savedView === 'cover' || savedView === 'compact') {
          setViewMode(savedView);
        }
      } catch {
        // ignore
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // QR 코드 생성 및 ESC 닫기
  useEffect(() => {
    if (!qrApp) return;
    let cancelled = false;
    QRCode.toDataURL(qrApp.url, {
      width: 280,
      margin: 2,
      color: { dark: '#0f172a', light: '#ffffff' },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQrApp(null);
        setQrDataUrl('');
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      cancelled = true;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [qrApp]);

  const recordRecentApp = (appId: string) => {
    setRecentIds((prev) => {
      const next = [appId, ...prev.filter((id) => id !== appId)].slice(0, 4);
      try {
        localStorage.setItem('ys_recent_yscode_apps', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const recentApps = useMemo(
    () =>
      recentIds
        .map((id) => yscodeApps.find((app) => app.id === id))
        .filter((app): app is YsCodeApp => Boolean(app)),
    [recentIds],
  );

  const handleCopyQrUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedQrUrl(true);
      setTimeout(() => setCopiedQrUrl(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleViewModeChange = (mode: ViewMode) => {
    setViewMode(mode);
    try {
      localStorage.setItem('ys_apps_view_mode', mode);
    } catch {
      // ignore
    }
  };

  // 즐겨찾기 토글 함수
  const toggleFavorite = (appId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    e?.preventDefault();
    setFavorites((prev) => {
      const isFav = prev.includes(appId);
      const next = isFav ? prev.filter((id) => id !== appId) : [...prev, appId];
      try {
        localStorage.setItem('ys_favorite_apps', JSON.stringify(next));
      } catch {
        // ignore
      }
      if (!isFav) {
        confetti({
          particleCount: 25,
          spread: 45,
          origin: { y: 0.8 },
          colors: ['#38bdf8', '#f59e0b', '#ec4899'],
        });
      }
      return next;
    });
  };

  // 주요 태그 목록 추출 (상위 10개)
  const popularTags = useMemo(() => {
    const tagCountMap: Record<string, number> = {};
    yscodeApps.forEach((app) => {
      app.tags?.forEach((tag) => {
        tagCountMap[tag] = (tagCountMap[tag] || 0) + 1;
      });
    });
    return Object.entries(tagCountMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([tag]) => tag);
  }, []);

  const newAppsCount = useMemo(() => yscodeApps.filter((a) => a.isNew).length, []);

  const categories: { label: CategoryFilter; icon: React.ReactNode; count: number }[] = useMemo(() => {
    const list: { label: CategoryFilter; icon: React.ReactNode; count: number }[] = [
      { label: '전체', icon: <Layers className="w-4 h-4" />, count: yscodeApps.length },
    ];
    if (newAppsCount > 0) {
      list.push({
        label: '🆕 신규',
        icon: <Flame className="w-4 h-4 text-rose-500" />,
        count: newAppsCount,
      });
    }
    list.push(
      {
        label: '⭐ 즐겨찾기',
        icon: <Star className="w-4 h-4 fill-amber-400 text-amber-400" />,
        count: favorites.length,
      },
      {
        label: '수업용',
        icon: <GraduationCap className="w-4 h-4" />,
        count: yscodeApps.filter((a) => a.category === '수업용').length,
      },
      {
        label: '업무용',
        icon: <Briefcase className="w-4 h-4" />,
        count: yscodeApps.filter((a) => a.category === '업무용').length,
      },
      {
        label: '여가용',
        icon: <Gamepad2 className="w-4 h-4" />,
        count: yscodeApps.filter((a) => a.category === '여가용').length,
      },
      {
        label: '기타',
        icon: <Sparkles className="w-4 h-4" />,
        count: yscodeApps.filter((a) => a.category === '기타').length,
      }
    );
    return list;
  }, [favorites.length, newAppsCount]);

  const filteredApps = useMemo(() => {
    return yscodeApps.filter((app) => {
      // 카테고리 필터
      if (selectedCategory === '🆕 신규') {
        if (!app.isNew) return false;
      } else if (selectedCategory === '⭐ 즐겨찾기') {
        if (!favorites.includes(app.id)) return false;
      } else if (selectedCategory !== '전체' && app.category !== selectedCategory) {
        return false;
      }

      // 태그 필터
      if (selectedTag !== 'all') {
        if (!app.tags || !app.tags.includes(selectedTag)) return false;
      }

      // 검색어 필터
      const query = searchQuery.trim().toLowerCase();
      if (query) {
        const matchName = app.name.toLowerCase().includes(query);
        const matchDesc = app.desc.toLowerCase().includes(query);
        const matchCategory = app.category.toLowerCase().includes(query);
        const matchTags = app.tags?.some((t) => t.toLowerCase().includes(query));
        const matchTip = app.tip?.toLowerCase().includes(query);
        if (!matchName && !matchDesc && !matchCategory && !matchTags && !matchTip) {
          return false;
        }
      }

      return true;
    });
  }, [selectedCategory, selectedTag, searchQuery, favorites]);

  // '전체' 보기이고 검색어/태그 필터가 없을 때는 카테고리별 섹션으로 정돈해 표시
  const showGroupedSections =
    selectedCategory === '전체' && selectedTag === 'all' && searchQuery.trim() === '';

  const groupedSections = useMemo(() => {
    return yscodeCategoryOrder
      .map((cat) => {
        const items = yscodeApps.filter((a) => a.category === cat);
        const ordered = [...items.filter((a) => a.featured), ...items.filter((a) => !a.featured)];
        return {
          category: cat,
          meta: yscodeCategoryMeta[cat],
          apps: ordered,
        };
      })
      .filter((section) => section.apps.length > 0);
  }, []);

  const getCategoryBadge = (category: YsCodeCategory) => {
    switch (category) {
      case '수업용':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800';
      case '업무용':
        return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800';
      case '여가용':
        return 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-800';
      case '기타':
      default:
        return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800';
    }
  };

  const getSectionIconStyle = (category: YsCodeCategory) => {
    switch (category) {
      case '수업용':
        return {
          icon: <GraduationCap className="w-5 h-5" />,
          box: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
          pill: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300',
        };
      case '업무용':
        return {
          icon: <Briefcase className="w-5 h-5" />,
          box: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
          pill: 'bg-blue-100 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300',
        };
      case '여가용':
        return {
          icon: <Gamepad2 className="w-5 h-5" />,
          box: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
          pill: 'bg-purple-100 text-purple-700 dark:bg-purple-950/70 dark:text-purple-300',
        };
      case '기타':
      default:
        return {
          icon: <Sparkles className="w-5 h-5" />,
          box: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
          pill: 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300',
        };
    }
  };

  const resetFilters = () => {
    setSelectedCategory('전체');
    setSelectedTag('all');
    setSearchQuery('');
  };

  const renderAppCard = (app: YsCodeApp, index: number) => {
    const isFavorite = favorites.includes(app.id);
    const isTipExpanded = expandedTipId === app.id;
    const coverUrl = getYsCodeCoverUrl(app.id);
    const showCover = viewMode === 'cover' && Boolean(coverUrl) && !failedCovers[app.id];

    return (
      <motion.div
        key={app.id}
        layout
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.25, delay: Math.min(index, 8) * 0.02 }}
        className={`group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden ${
          showCover ? '' : 'p-6'
        }`}
      >
        {/* Cover Thumbnail Banner (썸네일 보기 모드) */}
        {showCover && coverUrl && (
          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => recordRecentApp(app.id)}
            className="relative block aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-800"
          >
            <Image
              src={coverUrl}
              alt={`${app.name} 미리보기`}
              fill
              unoptimized
              loading={index < 3 ? 'eager' : 'lazy'}
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              onError={() =>
                setFailedCovers((prev) => ({
                  ...prev,
                  [app.id]: true,
                }))
              }
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

            {/* Overlay Badges */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
              <span
                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border backdrop-blur-md shadow-sm ${getCategoryBadge(
                  app.category
                )}`}
              >
                {app.category}
              </span>
              {app.featured && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-400 text-slate-950 shadow-sm">
                  <Sparkles className="w-3 h-3 fill-current" />
                  추천
                </span>
              )}
              {app.isNew && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-rose-500 text-white shadow-sm">
                  NEW
                </span>
              )}
            </div>

            {/* Overlay Favorite Button */}
            <button
              type="button"
              onClick={(e) => toggleFavorite(app.id, e)}
              title={isFavorite ? '즐겨찾기 해제' : '자주 쓰는 도구로 등록'}
              aria-label={isFavorite ? `${app.name} 즐겨찾기 해제` : `${app.name} 즐겨찾기 등록`}
              className={`absolute top-3 right-3 p-2 rounded-xl backdrop-blur-md transition-all cursor-pointer ${
                isFavorite
                  ? 'bg-amber-400 text-slate-950 shadow-md scale-105'
                  : 'bg-black/45 text-white hover:bg-black/65 hover:text-amber-300'
              }`}
            >
              <Star className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>

            <span
              className="absolute bottom-2.5 left-3 w-9 h-9 rounded-xl flex items-center justify-center text-lg bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-md border border-white/60 dark:border-slate-700"
              aria-hidden="true"
            >
              {app.icon}
            </span>
          </a>
        )}

        <div className={`space-y-4 flex-1 flex flex-col justify-between ${showCover ? 'p-5' : ''}`}>
          <div className="space-y-3.5">
            {/* Compact Top Row (컴팩트 보기 모드 또는 커버 폴백 시) */}
            {!showCover && (
              <div className="flex items-center justify-between gap-2">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-sm border border-slate-100 dark:border-slate-800 group-hover:scale-105 transition-transform shrink-0"
                  style={{
                    backgroundColor: `${app.accent}15`,
                  }}
                >
                  <span>{app.icon}</span>
                </div>

                <div className="flex items-center flex-wrap justify-end gap-1.5">
                  {app.featured && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                      <Sparkles className="w-3 h-3 fill-current" />
                      추천
                    </span>
                  )}
                  {app.isNew && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
                      NEW
                    </span>
                  )}
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${getCategoryBadge(
                      app.category
                    )}`}
                  >
                    {app.category}
                  </span>

                  {/* ⭐ 즐겨찾기 토글 버튼 */}
                  <button
                    type="button"
                    onClick={(e) => toggleFavorite(app.id, e)}
                    title={isFavorite ? '즐겨찾기 해제' : '자주 쓰는 도구로 등록'}
                    aria-label={isFavorite ? `${app.name} 즐겨찾기 해제` : `${app.name} 즐겨찾기 등록`}
                    className={`p-2 rounded-xl transition-all cursor-pointer ${
                      isFavorite
                        ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-500 shadow-sm scale-105'
                        : 'text-slate-300 dark:text-slate-600 hover:text-amber-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Star
                      className={`w-4 h-4 transition-transform ${
                        isFavorite ? 'fill-amber-400 text-amber-400' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>
            )}

            {/* Title & Desc */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand-sky transition-colors flex items-center gap-1.5">
                <span>{app.name}</span>
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                {app.desc}
              </p>
            </div>

            {/* Tags */}
            {app.tags && app.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {app.tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSelectedTag(selectedTag === tag ? 'all' : tag)}
                    className={`text-[11px] px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                      selectedTag === tag
                        ? 'bg-brand-sky text-slate-900 font-bold'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-brand-sky/20 hover:text-brand-sky'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            )}

            {/* 💡 엽쌤의 교실 꿀팁 카드 */}
            {app.tip && (
              <div className="pt-0.5">
                <button
                  type="button"
                  onClick={() => setExpandedTipId(isTipExpanded ? null : app.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>{isTipExpanded ? '활용 팁 닫기' : '💡 엽쌤의 교실 활용 팁'}</span>
                </button>

                <AnimatePresence>
                  {isTipExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                        {app.tip}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Bottom Action Buttons */}
          <div className="pt-5 mt-5 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-2">
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => recordRecentApp(app.id)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-navy hover:bg-brand-sky text-white font-bold text-xs sm:text-sm transition-all shadow-sm hover:shadow-md cursor-pointer"
            >
              <span>웹앱 실행하기</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => {
                setQrDataUrl('');
                setCopiedQrUrl(false);
                setQrApp(app);
              }}
              title="전자칠판 공유용 QR 코드"
              aria-label={`${app.name} QR 코드 보기`}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-brand-sky/10 hover:text-brand-navy dark:hover:text-brand-sky hover:border-brand-sky/40 transition-colors cursor-pointer"
            >
              <QrCode className="w-4 h-4" />
            </button>
            {onPreview && !app.disablePreview && (
              <button
                type="button"
                onClick={() => {
                  recordRecentApp(app.id);
                  onPreview({ url: app.url, title: app.name });
                }}
                title="화면에서 미리보기"
                aria-label={`${app.name} 화면에서 미리보기`}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Intro Header Card */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-10 shadow-xl border border-indigo-800/40">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-sky-200">
              <Code2 className="w-3.5 h-3.5 text-sky-300" />
              <span>
                YScode Collection · {yscodeApps.length} Apps
                {newAppsCount > 0 ? ` · 신규 ${newAppsCount}종 반영` : ''}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
              엽쌤의 바이브 코딩 교실 웹앱 모음
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              교실 현장의 고민을 해결하기 위해 AI와 바이브 코딩으로 직접 개발한 웹앱 {yscodeApps.length}종을
              수업용·업무용·여가용·기타로 깔끔하게 정리했습니다. 설치 없이 바로 실행되며, ⭐ 별 버튼으로 나만의 도구를 저장할 수 있습니다.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href="https://gmlduqzhd123-lab.github.io/YScode/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-slate-950 font-bold text-sm hover:bg-slate-100 transition-all shadow-lg hover:shadow-white/20 active:scale-95"
            >
              <span>YScode 허브 방문</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* 최근 실행한 웹앱 빠른 복귀 바 */}
      {recentApps.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 px-4 py-3 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/25 border border-indigo-200/70 dark:border-indigo-900/40">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-indigo-700 dark:text-indigo-300 mr-1">
            <Clock className="w-3.5 h-3.5" />
            <span>최근 실행 웹앱</span>
          </div>
          {recentApps.map((app) => (
            <a
              key={app.id}
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => recordRecentApp(app.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-indigo-200/80 dark:border-indigo-800/60 text-xs font-bold text-slate-800 dark:text-slate-100 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-brand-sky transition-all shadow-2xs"
            >
              <span aria-hidden="true">{app.icon}</span>
              <span>{app.name}</span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setRecentIds([]);
              try {
                localStorage.removeItem('ys_recent_yscode_apps');
              } catch {
                // ignore
              }
            }}
            className="ml-auto text-[11px] font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
          >
            기록 지우기
          </button>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="space-y-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.label}
                type="button"
                onClick={() => setSelectedCategory(cat.label)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.label
                    ? 'bg-brand-navy dark:bg-brand-sky text-white dark:text-slate-900 shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-full ${
                    selectedCategory === cat.label
                      ? 'bg-white/20 dark:bg-slate-900/20 text-current'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            ))}
          </div>

          {/* Search Input & View Mode Toggle */}
          <div className="flex items-center gap-2 w-full lg:w-auto shrink-0">
            <div className="relative flex-1 lg:w-64">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="앱 이름, 태그, 팁 검색..."
                aria-label="웹앱 검색"
                className="w-full pl-10 pr-14 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-brand-sky transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  지우기
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="보기 방식 전환"
              className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0"
            >
              <button
                type="button"
                onClick={() => handleViewModeChange('cover')}
                aria-pressed={viewMode === 'cover'}
                title="썸네일 갤러리 보기"
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'cover'
                    ? 'bg-white dark:bg-slate-700 text-brand-navy dark:text-brand-sky shadow-sm'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">썸네일</span>
              </button>
              <button
                type="button"
                onClick={() => handleViewModeChange('compact')}
                aria-pressed={viewMode === 'compact'}
                title="컴팩트 아이콘 보기"
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'compact'
                    ? 'bg-white dark:bg-slate-700 text-brand-navy dark:text-brand-sky shadow-sm'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">컴팩트</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Tag Filter Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-slate-100 dark:border-slate-800 scrollbar-none">
          <span className="text-xs font-semibold text-slate-400 shrink-0 mr-1 flex items-center gap-1">
            <Hash className="w-3 h-3" /> 추천 태그:
          </span>
          <button
            type="button"
            onClick={() => setSelectedTag('all')}
            className={`text-xs px-2.5 py-1 rounded-lg transition-colors shrink-0 cursor-pointer ${
              selectedTag === 'all'
                ? 'bg-brand-sky/20 text-brand-sky font-bold'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            전체 태그
          </button>
          {popularTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(selectedTag === tag ? 'all' : tag)}
              className={`text-xs px-2.5 py-1 rounded-lg transition-colors shrink-0 cursor-pointer ${
                selectedTag === tag
                  ? 'bg-brand-sky text-slate-900 font-bold'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Web Apps Content: Grouped Category Sections vs Filtered Grid */}
      {showGroupedSections ? (
        <div className="space-y-12">
          {groupedSections.map((section) => {
            const style = getSectionIconStyle(section.category);
            return (
              <section key={section.category} className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${style.box}`}
                    >
                      {style.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                          {section.category}
                        </h3>
                        <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${style.pill}`}>
                          {section.apps.length}종
                        </span>
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                          {section.meta.en}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                        {section.meta.desc}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(section.category)}
                    className="self-start sm:self-auto text-xs font-bold text-slate-500 hover:text-brand-navy dark:text-slate-400 dark:hover:text-brand-sky transition-colors cursor-pointer"
                  >
                    {section.category}만 모아보기 →
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {section.apps.map((app, index) => renderAppCard(app, index))}
                </div>
              </section>
            );
          })}
        </div>
      ) : filteredApps.length > 0 ? (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-3 px-1">
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
              총 <span className="text-brand-navy dark:text-brand-sky font-extrabold">{filteredApps.length}종</span>의 웹앱이 검색되었습니다.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-brand-navy dark:text-slate-400 dark:hover:text-brand-sky transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>전체 카테고리 보기</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredApps.map((app, index) => renderAppCard(app, index))}
            </AnimatePresence>
          </div>
        </div>
      ) : (
        <div className="py-20 text-center rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <Search className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <p className="text-base font-bold text-slate-700 dark:text-slate-300">
            {selectedCategory === '⭐ 즐겨찾기'
              ? '아직 즐겨찾기에 등록된 웹앱이 없습니다.'
              : '검색 결과와 일치하는 웹앱이 없습니다.'}
          </p>
          <p className="text-sm text-slate-400 mt-1">
            {selectedCategory === '⭐ 즐겨찾기'
              ? '자주 쓰는 웹앱 카드의 ⭐ 별 아이콘을 눌러 나만의 도구로 저장해 보세요!'
              : '다른 검색어나 카테고리를 선택해보세요.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 px-4 py-2 rounded-xl bg-brand-navy text-white text-xs font-semibold hover:bg-brand-sky transition-colors cursor-pointer"
          >
            전체 목록 보기
          </button>
        </div>
      )}

      {/* 웹앱 전자칠판 공유용 QR 모달 */}
      <ModalPortal lockScroll={Boolean(qrApp)}>
        <AnimatePresence>
          {qrApp && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setQrApp(null);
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
                aria-labelledby="yscode-qr-title"
                className="relative w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 text-center shadow-2xl"
              >
                <button
                  type="button"
                  onClick={() => {
                    setQrApp(null);
                    setQrDataUrl('');
                  }}
                  aria-label="QR 모달 닫기"
                  className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <p className="text-[11px] font-extrabold text-brand-sky mb-1">
                  교실 전자칠판 · 학생 태블릿 즉시 접속 QR
                </p>
                <h3
                  id="yscode-qr-title"
                  className="text-lg font-black text-slate-900 dark:text-white flex items-center justify-center gap-1.5 px-4"
                >
                  <span aria-hidden="true">{qrApp.icon}</span>
                  <span className="truncate">{qrApp.name}</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 break-keep">
                  {qrApp.desc}
                </p>

                <div className="my-4 p-4 rounded-2xl bg-white border border-slate-200 inline-flex items-center justify-center min-w-[232px] min-h-[232px]">
                  {qrDataUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={qrDataUrl}
                      alt={`${qrApp.name} 접속 QR 코드`}
                      className="w-52 h-52 object-contain"
                    />
                  ) : (
                    <div className="w-52 h-52 flex items-center justify-center text-xs text-slate-400">
                      QR 생성 중...
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyQrUrl(qrApp.url)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-extrabold transition-colors cursor-pointer"
                  >
                    {copiedQrUrl ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>링크 복사됨</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>링크 복사</span>
                      </>
                    )}
                  </button>
                  <a
                    href={qrApp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => recordRecentApp(qrApp.id)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-brand-navy hover:bg-brand-sky hover:text-slate-950 text-white text-xs font-extrabold transition-colors"
                  >
                    <span>웹앱 열기</span>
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
