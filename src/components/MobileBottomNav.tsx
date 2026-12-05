'use client';

import React from 'react';
import { Home, Gamepad2, Sunrise, BookOpen, LayoutGrid } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', icon: Home, label: '홈' },
  { href: '/showcase', icon: Gamepad2, label: '웹앱·게임' },
  { href: '/morning', icon: Sunrise, label: '아침교실' },
  { href: '/library', icon: BookOpen, label: '나눔서재' },
  { href: '/sitemap-hub', icon: LayoutGrid, label: '전체' },
];

export default function MobileBottomNav() {
  const pathname = usePathname() || '/';
  if (pathname.startsWith('/morning')) return null;

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 sm:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-t border-slate-200/80 dark:border-slate-800/80 safe-area-bottom"
      aria-label="모바일 메뉴"
    >
      <div className="flex items-center justify-around h-14 max-w-lg mx-auto px-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const base = item.href.split('#')[0];
          const isActive =
            base === '/' ? pathname === '/' : pathname === base || pathname.startsWith(`${base}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 w-full h-full transition-colors ${
                isActive
                  ? 'text-brand-navy dark:text-brand-sky'
                  : 'text-slate-400 dark:text-slate-500 active:text-slate-700 dark:active:text-slate-300'
              }`}
            >
              {isActive && (
                <span
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-7 h-0.5 rounded-full bg-brand-navy dark:bg-brand-sky"
                  aria-hidden="true"
                />
              )}
              <span
                className={`p-1 rounded-xl transition-colors ${
                  isActive ? 'bg-brand-sky/15' : ''
                }`}
              >
                <Icon className="w-4.5 h-4.5" />
              </span>
              <span className="text-[10px] font-bold leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
