'use client';

import { useState, useEffect, useCallback, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import {
  Search,
  Filter,
  Download,
  ExternalLink,
  Tag,
  Sparkles,
  Layers3,
  CheckCircle2,
  X,
  Star,
  QrCode,
  Share2,
  Check,
  Copy,
  GraduationCap,
  BookOpen,
  Gamepad2,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ModalPortal from '@/components/ModalPortal';
import {
  teachingMaterialsData,
  type TeachingMaterial,
} from '@/data/teachingMaterialsData';
import { formatDisplayTitle, formatDisplayDesc } from '@/lib/formatResourceText';
import { SITE_COUNTS } from '@/data/siteMeta';

const FAVORITE_MATERIALS_KEY = 'ysschool-favorite-materials';

const categories = [
  '전체',
  '국어·독서',
  '인문·토론',
  '에듀테크·AI',
  '예체능·통합',
  '학급·프로젝트',
] as const;

const formatFilters = [
  { id: 'all', label: '전체 형식' },
  { id: 'hwp', label: 'HWP' },
  { id: 'pdf', label: 'PDF' },
  { id: 'pptx', label: 'PPT' },
  { id: 'padlet', label: 'Padlet' },
  { id: 'canva', label: 'Canva' },
  { id: 'zip', label: 'ZIP' },
] as const;

const gradeFilters = [
  { id: 'all', label: '전체 학년' },
  { id: '전학년', label: '전학년' },
  { id: '3~4', label: '3~4학년' },
  { id: '5~6', label: '5~6학년' },
] as const;

function matchesGradeBand(grade: string | undefined, band: string): boolean {
  if (band === 'all') return true;
  if (!grade) return false;
  if (band === '전학년') return grade.includes('전학년');
  if (band === '3~4') return /3|4/.test(grade);
  if (band === '5~6') return /5|6/.test(grade);
  return true;
}

function QueryFromUrl({ onQuery }: { onQuery: (q: string) => void }) {
  const searchParams = useSearchParams();
  const q = searchParams.get('q');
  useEffect(() => {
    if (q !== null) {
      onQuery(q);
    }
  }, [q, onQuery]);
  return null;
}

export default function TeachingMaterialsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const [selectedFormat, setSelectedFormat] = useState<string>('all');
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // QR 공유 모달
  const [qrTarget, setQrTarget] = useState<TeachingMaterial | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [copiedQrUrl, setCopiedQrUrl] = useState(false);

  const handleQueryFromUrl = useCallback((q: string) => {
    setSelectedCategory('전체');
    setSelectedFormat('all');
    setSelectedGrade('all');
    setFavoritesOnly(false);
    setSearchQuery(q);
  }, []);

  // 즐겨찾기 localStorage 복원
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem(FAVORITE_MATERIALS_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setFavoriteIds(parsed.filter((v): v is number => typeof v === 'number'));
          }
        }
      } catch {
        // 무시
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  // QR 코드 동적 생성 + ESC 닫기
  useEffect(() => {
    if (!qrTarget) return;
    const targetUrl = qrTarget.linkUrl || qrTarget.fileUrl || '';
    if (!targetUrl) return;
    let cancelled = false;
    import('qrcode')
      .then((QRCode) =>
        QRCode.toDataURL(targetUrl, {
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
        setQrTarget(null);
        setQrDataUrl('');
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      cancelled = true;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [qrTarget]);

  const toggleFavorite = (id: number) => {
    setFavoriteIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((v) => v !== id)
        : [...prev, id];
      try {
        localStorage.setItem(FAVORITE_MATERIALS_KEY, JSON.stringify(next));
      } catch {
        // 무시
      }
      return next;
    });
  };

  const handleShareMaterial = async (item: TeachingMaterial) => {
    try {
      const shareUrl = `${window.location.origin}/materials?q=${encodeURIComponent(
        formatDisplayTitle(item.title),
      )}`;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((cur) => (cur === item.id ? null : cur)), 1800);
    } catch {
      // 무시
    }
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

  // 필터링된 자료 목록
  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return teachingMaterialsData.filter((item) => {
      if (selectedCategory !== '전체' && item.subject !== selectedCategory) return false;
      if (selectedFormat !== 'all' && item.fileType !== selectedFormat) return false;
      if (!matchesGradeBand(item.grade, selectedGrade)) return false;
      if (favoritesOnly && !favoriteIds.includes(item.id)) return false;
      if (!q) return true;
      const displayTitle = formatDisplayTitle(item.title).toLowerCase();
      const displayDesc = formatDisplayDesc(item.description, item.title, item.fileType).toLowerCase();
      return (
        item.title.toLowerCase().includes(q) ||
        displayTitle.includes(q) ||
        item.description.toLowerCase().includes(q) ||
        displayDesc.includes(q) ||
        (item.grade && item.grade.toLowerCase().includes(q)) ||
        (item.fileType && item.fileType.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, selectedFormat, selectedGrade, favoritesOnly, favoriteIds, searchQuery]);

  // 카테고리별 실시간 건수 (형식/학년/찜 조건 반영)
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { 전체: 0 };
    teachingMaterialsData.forEach((item) => {
      if (selectedFormat !== 'all' && item.fileType !== selectedFormat) return;
      if (!matchesGradeBand(item.grade, selectedGrade)) return;
      if (favoritesOnly && !favoriteIds.includes(item.id)) return;
      counts['전체'] = (counts['전체'] || 0) + 1;
      counts[item.subject] = (counts[item.subject] || 0) + 1;
    });
    return counts;
  }, [selectedFormat, selectedGrade, favoritesOnly, favoriteIds]);

  // 형식별 실시간 건수
  const formatCounts = useMemo(() => {
    const counts: Record<string, number> = { all: 0 };
    teachingMaterialsData.forEach((item) => {
      if (selectedCategory !== '전체' && item.subject !== selectedCategory) return;
      if (!matchesGradeBand(item.grade, selectedGrade)) return;
      if (favoritesOnly && !favoriteIds.includes(item.id)) return;
      counts.all = (counts.all || 0) + 1;
      if (item.fileType) counts[item.fileType] = (counts[item.fileType] || 0) + 1;
    });
    return counts;
  }, [selectedCategory, selectedGrade, favoritesOnly, favoriteIds]);

  const hasActiveFilter =
    Boolean(searchQuery.trim()) ||
    selectedCategory !== '전체' ||
    selectedFormat !== 'all' ||
    selectedGrade !== 'all' ||
    favoritesOnly;

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('전체');
    setSelectedFormat('all');
    setSelectedGrade('all');
    setFavoritesOnly(false);
  };

  const getFormatBadge = (fileType?: string) => {
    switch (fileType) {
      case 'hwp':
        return { label: '한글 HWP', bg: 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300' };
      case 'pdf':
        return { label: '문서 PDF', bg: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300' };
      case 'pptx':
        return { label: '슬라이드 PPT', bg: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300' };
      case 'canva':
        return { label: 'Canva 교안', bg: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-300' };
      case 'padlet':
        return { label: 'Padlet 보드', bg: 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300' };
      case 'zip':
        return { label: '압축 ZIP', bg: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300' };
      default:
        return { label: '바로가기', bg: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300' };
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white flex flex-col">
      <Suspense fallback={null}>
        <QueryFromUrl onQuery={handleQueryFromUrl} />
      </Suspense>
      <Header />

      {/* Hero Banner */}
      <section className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
        <div className="absolute top-10 left-1/4 w-72 h-72 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-sky/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-5 py-2 mb-6">
            <Sparkles className="h-4 w-4 text-emerald-300" />
            <span className="text-sm font-semibold text-emerald-200">
              YeopSSam Classroom Materials · {teachingMaterialsData.length}종
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight tracking-tight">
            엽쌤 제작 수업 자료실
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed break-keep">
            현직 초등교사 엽쌤이 교실에서 직접 실천하고 검증한 국어·독서·인문·에듀테크 수업 지도안, 활동지(HWP·PDF·PPT), Canva 교안, Padlet 보드 {teachingMaterialsData.length}종 아카이브입니다.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 교실 현장 검증 자료
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Download className="w-4 h-4 text-sky-400" /> HWP · PDF · PPT 원본 지원
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Layers3 className="w-4 h-4 text-purple-400" /> 과목·파일형식·학년별 즉시 검색
            </span>
          </div>
        </div>
      </section>

      {/* Sticky Search & Multi-Filter Bar */}
      <div className="sticky top-16 lg:top-[4.5rem] z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 space-y-3">
          {/* Row 1: 검색창 + 학년 + 즐겨찾기 */}
          <div className="flex flex-col lg:flex-row gap-2.5 items-stretch lg:items-center justify-between">
            <div className="relative flex-grow">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="수업 자료, 단원, 학년, 형식 검색 (예: 5학년, 독서, HWP, 패들렛, 루브릭)..."
                aria-label="수업 자료 검색"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-white text-sm border border-transparent focus:border-brand-sky focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="검색어 지우기"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {gradeFilters.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedGrade(g.id)}
                  aria-pressed={selectedGrade === g.id}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedGrade === g.id
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {g.label}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setFavoritesOnly((prev) => !prev)}
                aria-pressed={favoritesOnly}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                  favoritesOnly
                    ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                    : 'bg-amber-50/70 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-800/60 hover:bg-amber-100 dark:hover:bg-amber-950/60'
                }`}
              >
                <Star
                  className={`w-3.5 h-3.5 ${
                    favoritesOnly ? 'fill-white text-white' : 'fill-amber-400 text-amber-500'
                  }`}
                />
                <span>수업 찜 ({favoriteIds.length})</span>
              </button>
            </div>
          </div>

          {/* Row 2: 과목 카테고리 + 파일 형식 칩 */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
            <div className="flex gap-1.5 flex-wrap items-center">
              {categories.map((cat) => {
                const count = categoryCounts[cat] || 0;
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={isSelected}
                    disabled={cat !== '전체' && count === 0}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold text-xs transition-all ${
                      isSelected
                        ? 'bg-brand-navy dark:bg-brand-sky dark:text-slate-900 text-white shadow-sm cursor-pointer'
                        : count === 0 && cat !== '전체'
                        ? 'bg-slate-50 dark:bg-slate-800/40 text-slate-300 dark:text-slate-600 cursor-not-allowed'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer'
                    }`}
                  >
                    {cat === '전체' && <Filter className="w-3 h-3" />}
                    <span>{cat}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        isSelected
                          ? 'bg-white/20 dark:bg-slate-900/20'
                          : 'bg-white/80 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex gap-1.5 flex-wrap items-center">
              {formatFilters.map((fmt) => {
                const count = formatCounts[fmt.id] || 0;
                const isSelected = selectedFormat === fmt.id;
                return (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => setSelectedFormat(fmt.id)}
                    aria-pressed={isSelected}
                    disabled={fmt.id !== 'all' && count === 0}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold border transition-all ${
                      isSelected
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white cursor-pointer'
                        : count === 0 && fmt.id !== 'all'
                        ? 'bg-slate-50 dark:bg-slate-900 text-slate-300 dark:text-slate-700 border-slate-100 dark:border-slate-800 cursor-not-allowed'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400 cursor-pointer'
                    }`}
                  >
                    {fmt.label}
                    {fmt.id !== 'all' && <span className="ml-1 opacity-70">{count}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <main id="main-content" className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* 필터 요약 바 */}
        <div className="flex items-center justify-between gap-2 mb-6 text-xs text-slate-500 dark:text-slate-400">
          <p>
            총 {teachingMaterialsData.length}종 중{' '}
            <strong className="text-slate-900 dark:text-white font-extrabold">
              {filtered.length}종
            </strong>
            의 수업 자료가 표시됩니다.
          </p>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-indigo-600 dark:text-sky-400 font-bold hover:underline cursor-pointer"
            >
              필터 전체 초기화
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key="list"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {filtered.map((item, idx) => {
                const format = getFormatBadge(item.fileType);
                const isFav = favoriteIds.includes(item.id);
                const isCopied = copiedId === item.id;
                const primaryUrl = item.linkUrl || item.fileUrl;
                return (
                  <motion.div
                    key={item.id}
                    id={`material-${item.id}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(idx * 0.025, 0.25), duration: 0.25 }}
                    className="group p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-brand-sky hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Badges + Favorite */}
                      <div className="flex items-center justify-between gap-1.5 mb-3">
                        <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                            <Tag className="w-3 h-3 text-brand-sky" />
                            {item.subject}
                          </span>
                          {item.grade && (
                            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                              {item.grade}
                            </span>
                          )}
                          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${format.bg}`}>
                            {item.badge || format.label}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleFavorite(item.id)}
                          aria-label={isFav ? '수업 찜 해제' : '수업 찜 추가'}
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

                      {/* Title & Desc */}
                      <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white mb-2 leading-snug group-hover:text-brand-navy dark:group-hover:text-brand-sky transition-colors break-keep">
                        {formatDisplayTitle(item.title)}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5 break-keep">
                        {formatDisplayDesc(item.description, item.title, item.fileType)}
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800 space-y-2">
                      <div className="flex items-center gap-1.5">
                        {primaryUrl && (
                          <button
                            type="button"
                            onClick={() => {
                              setQrDataUrl('');
                              setQrTarget(item);
                            }}
                            title="교실 공유 QR 띄우기"
                            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-bold transition-colors cursor-pointer"
                          >
                            <QrCode className="w-3.5 h-3.5" />
                            <span>QR</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleShareMaterial(item)}
                          title="이 수업 자료 링크 복사"
                          className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-bold transition-colors cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-500" />
                              <span className="text-emerald-600 dark:text-emerald-400">복사됨</span>
                            </>
                          ) : (
                            <>
                              <Share2 className="w-3.5 h-3.5" />
                              <span>공유</span>
                            </>
                          )}
                        </button>

                        {item.linkUrl && (
                          <a
                            href={item.linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition-all"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>
                              {item.linkUrl.includes('/wish/') ? '열람·다운로드' : '자료 바로가기'}
                            </span>
                          </a>
                        )}
                      </div>

                      {item.fileUrl && !item.fileUrl.includes('storage.googleapis.com') && (
                        <a
                          href={item.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          className="inline-flex w-full items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-brand-navy hover:bg-brand-sky hover:text-slate-950 text-white font-bold text-xs shadow-sm transition-all"
                        >
                          <Download className="w-3.5 h-3.5" />
                          {format.label} 파일 직접 다운로드
                        </a>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-20 text-center bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800"
            >
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                조건에 일치하는 수업 자료가 없습니다
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
                검색어나 파일 형식·학년·수업 찜 필터를 초기화해 보세요.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold cursor-pointer"
              >
                전체 수업 자료 보기
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 하단 연계 탐색 배너 */}
        <div className="mt-14 p-7 rounded-3xl bg-gradient-to-r from-slate-100 to-indigo-50/70 dark:from-slate-900 dark:to-slate-800/60 border border-slate-200 dark:border-slate-800 text-center">
          <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">
            더 많은 교실 수업 자료와 도구를 찾고 계신가요?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-5 break-keep">
            연수 강의안·실전 자료 {SITE_COUNTS.trainingMaterials}종, AI 프롬프트 노하우, {SITE_COUNTS.learningGames}종 교과 배움게임까지 함께 활용해 보세요.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <Link
              href="/training"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs sm:text-sm font-extrabold shadow-sm hover:opacity-90"
            >
              <GraduationCap className="w-4 h-4" />
              연수 강의안·자료실 ({SITE_COUNTS.trainingMaterials}종)
            </Link>
            <Link
              href="/library"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-extrabold hover:bg-slate-50 dark:hover:bg-slate-700"
            >
              <BookOpen className="w-4 h-4 text-violet-500" />
              에듀테크 나눔 서재
            </Link>
            <Link
              href="/showcase#learning-games"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-extrabold hover:bg-slate-50 dark:hover:bg-slate-700"
            >
              <Gamepad2 className="w-4 h-4 text-emerald-500" />
              {SITE_COUNTS.learningGames}종 배움게임
            </Link>
          </div>
        </div>
      </main>

      {/* 교실 공유 QR 모달 */}
      <ModalPortal lockScroll={Boolean(qrTarget)}>
        <AnimatePresence>
          {qrTarget && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setQrTarget(null);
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
              aria-labelledby="material-qr-title"
              className="relative w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={() => {
                  setQrTarget(null);
                  setQrDataUrl('');
                }}
                aria-label="QR 모달 닫기"
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <p className="text-[11px] font-extrabold text-indigo-600 dark:text-sky-400 mb-1">
                교실·동료 교사 즉시 공유 QR
              </p>
              <h3
                id="material-qr-title"
                className="text-base font-black text-slate-900 dark:text-white leading-snug break-keep px-4"
              >
                {formatDisplayTitle(qrTarget.title)}
              </h3>

              <div className="my-4 p-4 rounded-2xl bg-white border border-slate-200 inline-flex items-center justify-center min-w-[232px] min-h-[232px]">
                {qrDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={qrDataUrl}
                    alt={`${formatDisplayTitle(qrTarget.title)} 공유 QR`}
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
                  onClick={() =>
                    handleCopyQrUrl(qrTarget.linkUrl || qrTarget.fileUrl || '')
                  }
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
                      <span>링크 복사</span>
                    </>
                  )}
                </button>
                <a
                  href={qrTarget.linkUrl || qrTarget.fileUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold transition-colors"
                >
                  <span>원본 열기</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </ModalPortal>

      <Footer />
    </div>
  );
}
