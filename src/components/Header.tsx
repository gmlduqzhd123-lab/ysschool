'use client';

import React, { useState, useEffect, useRef } from 'react';
import { navLinks, NavItem } from '@/data/siteMeta';
import {
  BookOpen,
  ChevronDown,
  Search,
  Command,
  Download,
  Gamepad2,
  Wrench,
  Bot,
  FileText,
  PenTool,
  User,
  Calendar,
  Book,
  Music,
  Mail,
  Sparkles,
  Code2,
  QrCode,
  Share2,
  SlidersHorizontal,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import dynamic from 'next/dynamic';
import ThemeToggle from './ThemeToggle';
import InstallAppButton from './InstallAppButton';
import QrButton from './QrButton';
import BgmToggle from './BgmToggle';
import { useBgm } from './BgmContext';
import AccessibilityControls from './AccessibilityControls';

function isHrefActive(href: string, pathname: string): boolean {
  const [pathPart, hashPart] = href.split('#');
  const basePath = pathPart || '/';
  if (basePath === '/') {
    return !hashPart && pathname === '/';
  }
  return pathname === basePath || pathname.startsWith(`${basePath}/`);
}

const TeacherShareModal = dynamic(() => import('./TeacherShareModal'), { ssr: false });

// ========== 메뉴 아이콘 렌더링 ==========
function RenderNavIcon({ iconName }: { iconName?: string }) {
  switch (iconName) {
    case 'Gamepad2':
      return <Gamepad2 className="w-4 h-4 text-emerald-500" />;
    case 'Code2':
      return <Code2 className="w-4 h-4 text-violet-500" />;
    case 'Wrench':
      return <Wrench className="w-4 h-4 text-amber-500" />;
    case 'Bot':
      return <Bot className="w-4 h-4 text-sky-500" />;
    case 'FileText':
      return <FileText className="w-4 h-4 text-blue-500" />;
    case 'BookOpen':
      return <BookOpen className="w-4 h-4 text-indigo-500" />;
    case 'PenTool':
      return <PenTool className="w-4 h-4 text-purple-500" />;
    case 'User':
      return <User className="w-4 h-4 text-cyan-500" />;
    case 'Calendar':
      return <Calendar className="w-4 h-4 text-rose-500" />;
    case 'Book':
      return <Book className="w-4 h-4 text-teal-500" />;
    case 'Music':
      return <Music className="w-4 h-4 text-pink-500" />;
    default:
      return <Sparkles className="w-4 h-4 text-brand-sky" />;
  }
}

// ========== 앵커 및 아카이브 탭 링크 부드러운 스크롤 처리 ==========
function handleAnchorClick(
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string,
  onAfter?: () => void
) {
  if (onAfter) onAfter();

  const hashIdx = href.indexOf('#');
  if (hashIdx === -1) {
    if (typeof window !== 'undefined' && window.location.pathname === href) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return;
  }

  const targetPath = href.substring(0, hashIdx) || '/';
  const targetHash = href.substring(hashIdx + 1);

  if (typeof window === 'undefined') return;

  const currentPath = window.location.pathname;
  const isSamePage =
    currentPath === targetPath ||
    (currentPath === '' && targetPath === '/') ||
    (currentPath === '/' && targetPath === '');

  if (isSamePage) {
    e.preventDefault();

    const archiveTabs = [
      'dev-lab',
      'edu-archive',
      'hall-of-fame',
      'acappella',
      'media-room',
      'press-room',
      'publications',
      'archive-tabs',
    ];

    if (archiveTabs.includes(targetHash)) {
      window.dispatchEvent(
        new CustomEvent('ysschool-navigate-tab', { detail: { tab: targetHash } })
      );
      if (window.location.hash !== `#${targetHash}`) {
        window.history.pushState(null, '', `#${targetHash}`);
      }
      return;
    }

    const showcaseTabs = [
      'yscode',
      'playground',
      'apps',
      'games',
      'learning-games',
      'gallery',
    ];

    if (showcaseTabs.includes(targetHash)) {
      window.dispatchEvent(
        new CustomEvent('showcase-tab-change', { detail: { tab: targetHash } })
      );
      if (window.location.hash !== `#${targetHash}`) {
        window.history.pushState(null, '', `#${targetHash}`);
      }
      return;
    }

    const element = document.getElementById(targetHash);
    if (element) {
      if (window.location.hash !== `#${targetHash}`) {
        window.history.pushState(null, '', `#${targetHash}`);
      }
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: 'smooth',
      });
    }
  }
}

// ========== 데스크톱 드롭다운 ==========
function DesktopDropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hasActiveChild = Boolean(item.children?.some((child) => isHrefActive(child.href, pathname)));

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpen(false);
    }, 150);
  };

  // 외부 클릭 시 닫기
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Esc 키로 닫기
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const menuId = `nav-menu-${item.name.replace(/\s+/g, '-')}`;

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={menuId}
        className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold text-sm transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky ${
          open || hasActiveChild
            ? 'text-brand-navy dark:text-brand-sky bg-brand-sky/10 dark:bg-brand-sky/15'
            : 'text-slate-700 dark:text-slate-200 hover:text-brand-navy dark:hover:text-brand-sky hover:bg-slate-100/70 dark:hover:bg-slate-800/70'
        }`}
      >
        <span>{item.name}</span>
        {hasActiveChild && (
          <span
            className="w-1.5 h-1.5 rounded-full bg-brand-navy dark:bg-brand-sky shrink-0"
            aria-hidden="true"
          />
        )}
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            open ? 'rotate-180 text-brand-navy dark:text-brand-sky' : hasActiveChild ? 'text-brand-navy dark:text-brand-sky' : 'text-slate-400'
          }`}
          aria-hidden="true"
        />
      </button>

      {open && item.children && (
        <div
          id={menuId}
          className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
        >
          <div className="w-80 p-2 bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-200/90 dark:border-slate-700/80 space-y-1">
            {item.children.map((child) => {
              const childActive = isHrefActive(child.href, pathname);
              const linkClass = `flex items-start gap-3 p-2.5 rounded-xl transition-all duration-200 group text-left ${
                childActive
                  ? 'bg-brand-sky/10 dark:bg-brand-sky/15 border border-brand-sky/25'
                  : 'hover:bg-slate-100/90 dark:hover:bg-slate-700/70 border border-transparent'
              }`;
              const inner = (
                <>
                  <div className="mt-0.5 p-2 rounded-xl bg-slate-100 dark:bg-slate-700/80 group-hover:bg-brand-navy group-hover:text-white dark:group-hover:bg-brand-sky dark:group-hover:text-slate-900 transition-colors shrink-0">
                    <RenderNavIcon iconName={child.iconName} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className={`text-sm font-semibold transition-colors ${
                          childActive
                            ? 'text-brand-navy dark:text-brand-sky font-bold'
                            : 'text-slate-800 dark:text-slate-100 group-hover:text-brand-navy dark:group-hover:text-brand-sky'
                        }`}
                      >
                        {child.name}
                      </span>
                      {childActive && (
                        <span className="px-1.5 py-0.5 text-[10px] font-extrabold rounded-md bg-brand-navy text-white dark:bg-brand-sky dark:text-slate-950 leading-none">
                          현재
                        </span>
                      )}
                      {child.badge && (
                        <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-md bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 leading-none">
                          {child.badge}
                        </span>
                      )}
                    </div>
                    {child.description && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1 leading-snug">
                        {child.description}
                      </p>
                    )}
                  </div>
                </>
              );

              return child.href.startsWith('/') ? (
                <Link
                  key={child.name}
                  href={child.href}
                  aria-current={childActive ? 'page' : undefined}
                  onClick={(e) => {
                    setOpen(false);
                    handleAnchorClick(e, child.href);
                  }}
                  className={linkClass}
                >
                  {inner}
                </Link>
              ) : (
                <a
                  key={child.name}
                  href={child.href}
                  onClick={(e) => {
                    setOpen(false);
                    handleAnchorClick(e, child.href);
                  }}
                  className={linkClass}
                >
                  {inner}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ========== 모바일 아코디언 ==========
function MobileAccordion({
  item,
  pathname,
  onClose,
}: {
  item: NavItem;
  pathname: string;
  onClose: () => void;
}) {
  const hasActiveChild = Boolean(item.children?.some((child) => isHrefActive(child.href, pathname)));
  const [open, setOpen] = useState(hasActiveChild);

  return (
    <div className="border-b border-slate-100 dark:border-slate-800/60 last:border-none">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center justify-between px-4 py-3.5 text-base font-semibold rounded-xl cursor-pointer transition-colors ${
          hasActiveChild
            ? 'text-brand-navy dark:text-brand-sky bg-brand-sky/5'
            : 'text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60'
        }`}
      >
        <span className="flex items-center gap-2">
          <span>{item.name}</span>
          {hasActiveChild && (
            <span className="w-1.5 h-1.5 rounded-full bg-brand-navy dark:bg-brand-sky" aria-hidden="true" />
          )}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
            open ? 'rotate-180 text-brand-navy dark:text-brand-sky' : ''
          }`}
        />
      </button>
      {open && item.children && (
        <div className="px-2 pb-2 space-y-1">
          {item.children.map((child) =>
            child.href.startsWith('/') ? (
              <Link
                key={child.name}
                href={child.href}
                onClick={(e) => {
                  onClose();
                  handleAnchorClick(e, child.href);
                }}
                className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-left transition-colors"
              >
                <div className="mt-0.5 p-2 rounded-lg bg-slate-100 dark:bg-slate-800 shrink-0">
                  <RenderNavIcon iconName={child.iconName} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {child.name}
                    </span>
                    {child.badge && (
                      <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-md bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 leading-none">
                        {child.badge}
                      </span>
                    )}
                  </div>
                  {child.description && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                      {child.description}
                    </p>
                  )}
                </div>
              </Link>
            ) : (
              <a
                key={child.name}
                href={child.href}
                onClick={(e) => {
                  onClose();
                  handleAnchorClick(e, child.href);
                }}
                className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-left transition-colors"
              >
                <div className="mt-0.5 p-2 rounded-lg bg-slate-100 dark:bg-slate-800 shrink-0">
                  <RenderNavIcon iconName={child.iconName} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {child.name}
                    </span>
                    {child.badge && (
                      <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-md bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300 leading-none">
                        {child.badge}
                      </span>
                    )}
                  </div>
                  {child.description && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                      {child.description}
                    </p>
                  )}
                </div>
              </a>
            )
          )}
        </div>
      )}
    </div>
  );
}

// ========== 메인 Header ==========
export default function Header() {
  const pathname = usePathname() || '/';
  const { isPlaying: isBgmPlaying } = useBgm();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopToolsOpen, setDesktopToolsOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const toolsPopoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!desktopToolsOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (toolsPopoverRef.current && !toolsPopoverRef.current.contains(e.target as Node)) {
        setDesktopToolsOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDesktopToolsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [desktopToolsOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [mobileMenuOpen]);

  const openGlobalSearch = () => {
    window.dispatchEvent(new CustomEvent('open-search-modal'));
    if (typeof window !== 'undefined' && (window as unknown as { openSearchModal?: () => void }).openSearchModal) {
      (window as unknown as { openSearchModal?: () => void }).openSearchModal?.();
    }
  };

  return (
    <header
      style={!isScrolled ? { top: 'var(--news-banner-h, 0px)' } : undefined}
      className={`fixed z-50 transition-all duration-300 left-0 ${
        isScrolled ? 'w-full lg:w-max lg:left-1/2 lg:-translate-x-1/2 top-0 lg:top-4' : 'w-full'
      }`}
    >
      <div
        className={`mx-auto px-3 min-[400px]:px-4 sm:px-6 lg:px-7 transition-all duration-300 ${
          isScrolled
            ? 'glass-header shadow-xl lg:rounded-full lg:border lg:border-white/30 dark:border-slate-700/50 bg-white/85 dark:bg-slate-900/85 backdrop-blur-xl'
            : 'max-w-7xl bg-white/85 dark:bg-slate-900/85 backdrop-blur-md shadow-sm'
        }`}
      >
        <div
          className={`flex justify-between items-center gap-2 sm:gap-4 lg:gap-6 transition-all duration-300 ${
            isScrolled ? 'h-16 lg:h-14 lg:px-2' : 'h-16 sm:h-20'
          }`}
        >
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-brand-navy p-1.5 sm:p-2 rounded-lg group-hover:bg-brand-sky transition-colors duration-300">
                <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <span className="font-bold text-lg sm:text-2xl text-brand-navy dark:text-white tracking-tight whitespace-nowrap">
                YSSCHOOL
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav aria-label="주 메뉴" className="hidden lg:flex items-center gap-2 xl:gap-3">
            {navLinks.map((item) => {
              if (item.children) {
                return <DesktopDropdown key={item.name} item={item} pathname={pathname} />;
              }

              if (item.highlight) {
                return (
                  <Link
                    key={item.name}
                    href={item.href!}
                    onClick={(e) => handleAnchorClick(e, item.href!)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-bold shadow-sm hover:shadow transition-all whitespace-nowrap active:scale-95 cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{item.name}</span>
                  </Link>
                );
              }

              return item.href?.startsWith('/') ? (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href!)}
                  className="text-slate-700 dark:text-slate-200 hover:text-brand-navy dark:hover:text-brand-sky font-semibold text-sm transition-colors duration-200 whitespace-nowrap"
                >
                  {item.name}
                </Link>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href!)}
                  className="text-slate-700 dark:text-slate-200 hover:text-brand-navy dark:hover:text-brand-sky font-semibold text-sm transition-colors duration-200 whitespace-nowrap"
                >
                  {item.name}
                </a>
              );
            })}

            <span className="w-px h-5 bg-slate-200 dark:bg-slate-700 mx-0.5" aria-hidden="true" />

            <button
              type="button"
              onClick={openGlobalSearch}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-sm transition-all duration-200 cursor-pointer border border-slate-200 dark:border-slate-700"
              aria-label="통합 검색 열기"
            >
              <Search className="w-4 h-4" />
              <span className="text-xs font-semibold">검색</span>
              <kbd className="hidden xl:inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-white dark:bg-slate-700 rounded text-[10px] font-mono font-bold border border-slate-200 dark:border-slate-600">
                <Command className="w-2.5 h-2.5" />K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setIsShareModalOpen(true)}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-brand-sky/40 text-brand-navy dark:text-brand-sky text-xs font-bold whitespace-nowrap hover:bg-brand-sky/10 transition-colors cursor-pointer"
              title="교사 메신저 공유 & 전자칠판 바로가기 안내"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>교사 공유</span>
            </button>

            {/* 엽쌤 공통: 맨 윗줄 앱 설치·QR */}
            <InstallAppButton className="inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap bg-brand-navy text-white hover:opacity-90 transition-opacity cursor-pointer" />
            <QrButton
              label="📱 QR"
              className="inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            />

            {/* 데스크톱 유틸리티 통합 팝오버 (설치·QR·BGM·접근성) */}
            <div ref={toolsPopoverRef} className="relative">
              <button
                type="button"
                onClick={() => setDesktopToolsOpen((v) => !v)}
                aria-expanded={desktopToolsOpen}
                aria-haspopup="true"
                aria-label="교실 도구 및 화면 설정 열기"
                title="앱 설치 · QR · BGM · 화면 접근성"
                className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer whitespace-nowrap ${
                  desktopToolsOpen
                    ? 'bg-brand-navy text-white border-brand-navy dark:bg-brand-sky dark:text-slate-950 dark:border-brand-sky'
                    : 'bg-slate-100/90 dark:bg-slate-800/90 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>도구</span>
                {isBgmPlaying && (
                  <span
                    className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"
                    title="BGM 재생 중"
                  />
                )}
              </button>

              {desktopToolsOpen && (
                <div className="absolute right-0 top-full mt-2.5 w-72 p-3.5 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200 dark:border-slate-700 shadow-2xl z-50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      교실 빠른 도구 · 설정
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setDesktopToolsOpen(false);
                        setIsShareModalOpen(true);
                      }}
                      className="xl:hidden inline-flex items-center gap-1 text-[11px] font-bold text-brand-navy dark:text-brand-sky hover:underline cursor-pointer"
                    >
                      <Share2 className="w-3 h-3" />
                      교사 공유
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <InstallAppButton className="w-full justify-center px-3 py-2 rounded-xl bg-brand-navy text-white text-xs font-bold whitespace-nowrap hover:opacity-90 transition-opacity cursor-pointer" />
                    <QrButton
                      label="📱 QR 코드"
                      className="w-full justify-center px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold whitespace-nowrap hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                    />
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                    <BgmToggle />
                    <AccessibilityControls />
                  </div>
                </div>
              )}
            </div>

            <ThemeToggle />
          </nav>

          {/* Mobile Compact Actions (핵심 3버튼 + 로고 = 총 4요소로 터치 여유 확보) */}
          <div className="lg:hidden flex items-center gap-1 min-[400px]:gap-1.5 shrink-0">
            <InstallAppButton
              label="📲 설치"
              className="h-10 px-2 min-[400px]:px-2.5 flex items-center justify-center rounded-xl bg-brand-navy text-white text-xs font-bold whitespace-nowrap cursor-pointer"
            />
            <QrButton
              label="📱 QR"
              className="h-10 px-2 min-[400px]:px-2.5 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold whitespace-nowrap cursor-pointer"
            />
            <button
              type="button"
              onClick={openGlobalSearch}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              aria-label="통합 검색 열기"
              title="통합 검색"
            >
              <Search className="w-4.5 h-4.5" />
            </button>
            {/* 좁은 휴대폰에서는 설치·QR 자리를 위해 화면 모드 버튼을 메뉴 안(BGM 옆)으로 */}
            <span className="hidden min-[440px]:contents">
              <ThemeToggle />
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-brand-navy dark:hover:text-brand-sky focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky cursor-pointer"
              aria-label={mobileMenuOpen ? '모바일 메뉴 닫기' : '모바일 메뉴 열기'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isBgmPlaying && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500" />
              )}
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="모바일 메뉴"
          className="lg:hidden bg-white/98 dark:bg-slate-900/98 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 absolute top-full left-0 w-full shadow-2xl max-h-[calc(100dvh-4.5rem)] overflow-y-auto"
        >
          <div className="px-4 pt-3 pb-6 space-y-2">
            {/* 모바일 검색 바 */}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openGlobalSearch();
              }}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-brand-navy dark:text-brand-sky" />
                <span>엽쌤스쿨 통합 검색...</span>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-slate-700 text-slate-500 font-mono font-bold">
                검색
              </span>
            </button>

            {/* 모바일 빠른 교실 도구 그리드 */}
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 space-y-2.5">
              <p className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400">
                교실 빠른 도구 · 설정
              </p>
              <div className="grid grid-cols-3 gap-2">
                <InstallAppButton
                  label={
                    <>
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>앱 설치</span>
                    </>
                  }
                  className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl bg-brand-navy text-white text-xs font-bold whitespace-nowrap shadow-xs cursor-pointer"
                />
                <QrButton
                  label={
                    <>
                      <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>QR</span>
                    </>
                  }
                  className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold whitespace-nowrap cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsShareModalOpen(true);
                  }}
                  className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-brand-sky/40 text-brand-navy dark:text-brand-sky text-xs font-bold whitespace-nowrap cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>공유</span>
                </button>
              </div>
              <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-200/70 dark:border-slate-700/60">
                <BgmToggle />
                <span className="min-[440px]:hidden">
                  <ThemeToggle />
                </span>
                <AccessibilityControls />
              </div>
            </div>

            {navLinks.map((item) => {
              if (item.children) {
                return (
                  <MobileAccordion
                    key={item.name}
                    item={item}
                    pathname={pathname}
                    onClose={() => setMobileMenuOpen(false)}
                  />
                );
              }

              if (item.highlight) {
                return (
                  <div key={item.name} className="pt-2 px-1">
                    <Link
                      href={item.href!}
                      onClick={(e) => {
                        setMobileMenuOpen(false);
                        handleAnchorClick(e, item.href!);
                      }}
                      className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-sm shadow-md"
                    >
                      <Mail className="w-4 h-4" />
                      <span>{item.name}</span>
                    </Link>
                  </div>
                );
              }

              return item.href?.startsWith('/') ? (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    handleAnchorClick(e, item.href!);
                  }}
                  className="block px-4 py-3 rounded-xl text-base font-semibold text-slate-700 hover:text-brand-navy hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {item.name}
                </Link>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    setMobileMenuOpen(false);
                    handleAnchorClick(e, item.href!);
                  }}
                  className="block px-4 py-3 rounded-xl text-base font-semibold text-slate-700 hover:text-brand-navy hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {item.name}
                </a>
              );
            })}
          </div>
        </nav>
      )}

      {/* Teacher Share & Desktop Shortcut Guide Modal */}
      {isShareModalOpen && (
        <TeacherShareModal
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
        />
      )}
    </header>
  );
}
