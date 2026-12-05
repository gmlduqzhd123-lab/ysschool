'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Home,
  Gamepad2,
  BookOpen,
  GraduationCap,
  Wrench,
  Sunrise,
  FileText,
  Bot,
  PenTool,
  Code2,
  ArrowRight,
  Star,
  Sparkles,
  Search,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { yscodeApps } from '@/data/yscodeData';
import { acappellaData } from '@/data/cvData';
import { libraryData } from '@/data/libraryData';
import { eduToolsList } from '@/data/eduToolsData';
import { SITE_COUNTS } from '@/data/siteMeta';

interface HubItem {
  title: string;
  description: string;
  href?: string;
  action?: 'open-hud';
  icon: React.ReactNode;
  color: string;
  badge?: string;
  children?: { title: string; href: string }[];
}

const hubItems: HubItem[] = [
  {
    title: '홈',
    description: '엽쌤스쿨 메인 홈페이지',
    href: '/',
    icon: <Home className="w-6 h-6" />,
    color: 'from-blue-500 to-indigo-600',
  },
  {
    title: '엽쌤 개발 웹앱 모음 (YScode)',
    description: `수업·업무·여가를 아우르는 ${yscodeApps.length}종 바이브코딩 무설치 웹앱`,
    href: '/showcase#yscode',
    icon: <Code2 className="w-6 h-6" />,
    color: 'from-violet-500 to-purple-600',
    badge: `${yscodeApps.length}종`,
  },
  {
    title: `${SITE_COUNTS.learningGames}종 배움게임`,
    description: '교과 연계 무설치 HTML 미니게임 허브 (학생 PIN 입장)',
    href: '/showcase#learning-games',
    icon: <Gamepad2 className="w-6 h-6" />,
    color: 'from-emerald-500 to-teal-600',
    badge: `${SITE_COUNTS.learningGames}종`,
    children: [
      { title: '배움게임 허브', href: '/showcase#learning-games' },
      { title: '교실 미니 웹앱', href: '/showcase#mini' },
      { title: 'AI 놀이터 탭', href: '/showcase#playground' },
    ],
  },
  {
    title: 'AI 프롬프트 놀이터',
    description: '학생·교사용 생성형 AI 실습 게임',
    href: '/playground',
    icon: <Bot className="w-6 h-6" />,
    color: 'from-sky-500 to-cyan-600',
  },
  {
    title: '아침 맞이 교실 데스크',
    description: '전자칠판 전용 시계·타이머·급식·알림판·BGM',
    href: '/morning',
    icon: <Sunrise className="w-6 h-6" />,
    color: 'from-amber-500 to-orange-600',
    badge: 'NEW',
  },
  {
    title: '엽쌤 제작 수업 자료',
    description: `국어·독서·인문·에듀테크 수업 지도안 & 활동지 (${SITE_COUNTS.teachingMaterials}종)`,
    href: '/materials',
    icon: <FileText className="w-6 h-6" />,
    color: 'from-rose-500 to-pink-600',
    badge: `${SITE_COUNTS.teachingMaterials}종`,
  },
  {
    title: '연수 강의안·자료실',
    description: `AI·디지털선도·독서인문 연수 PPT ${SITE_COUNTS.trainingMaterials}종`,
    href: '/training',
    icon: <GraduationCap className="w-6 h-6" />,
    color: 'from-blue-600 to-indigo-700',
    badge: `${SITE_COUNTS.trainingMaterials}종`,
    children: [
      { title: 'AI 수업 설계', href: '/training/ai-lesson-design-2026' },
      { title: '교육과정 연수', href: '/training/school-curriculum-2026' },
      { title: '학생 성장 연수', href: '/training/student-growth-2026' },
    ],
  },
  {
    title: '에듀테크 나눔 서재',
    description: `AI 실전 노하우 ${libraryData.length}종 & 추천 에듀테크 도구함 ${eduToolsList.length}종`,
    href: '/library',
    icon: <BookOpen className="w-6 h-6" />,
    color: 'from-teal-500 to-emerald-600',
    badge: `${libraryData.length + eduToolsList.length}종`,
    children: [
      { title: `AI 실전 노하우 (${libraryData.length}종)`, href: '/library#knowhow' },
      { title: `에듀테크 도구함 (${eduToolsList.length}종)`, href: '/library#tools' },
    ],
  },
  {
    title: '프로필 & 발자취',
    description: `약력, 출간 도서 ${SITE_COUNTS.publications}권, 수상, 아카펠라 활동 ${acappellaData.length}편`,
    href: '/portfolio',
    icon: <Star className="w-6 h-6" />,
    color: 'from-yellow-500 to-amber-600',
    children: [
      { title: `출간 도서 ${SITE_COUNTS.publications}권`, href: '/portfolio#publications' },
      { title: `아카펠라 활동 (${acappellaData.length}편)`, href: '/portfolio#acappella' },
      { title: '수상 내역', href: '/portfolio#hall-of-fame' },
      { title: '영상 갤러리', href: '/portfolio#media-room' },
    ],
  },
  {
    title: '교육 이야기·블로그',
    description: '디지털 수업 성찰과 에듀테크 칼럼',
    href: '/blog',
    icon: <PenTool className="w-6 h-6" />,
    color: 'from-indigo-500 to-blue-600',
  },
  {
    title: '교실 스마트 도구 (HUD)',
    description: '타이머·추첨기·점수판·칠판 캔버스 바로 열기',
    action: 'open-hud',
    icon: <Wrench className="w-6 h-6" />,
    color: 'from-slate-600 to-slate-800',
    badge: 'Alt+C',
  },
];

export default function SitemapHubPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const q = searchQuery.trim().toLowerCase();
  const filtered = q
    ? hubItems.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.children?.some((c) => c.title.toLowerCase().includes(q)),
      )
    : hubItems;

  const openClassroomHud = () => {
    window.dispatchEvent(new CustomEvent('open-classroom-hud', { detail: { tab: 'timer' } }));
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main id="main-content" className="flex-grow pt-28 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-brand-sky font-black text-xs uppercase tracking-wider mb-4 border border-blue-500/15">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Site Hub Map</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
              엽쌤스쿨 전체 콘텐츠
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto mb-8">
              원하는 페이지나 세부 항목을 바로 선택해 이동하세요.
            </p>

            {/* 검색 바 */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="콘텐츠 검색 (예: AI, 아카펠라, 웹앱)..."
                aria-label="전체 콘텐츠 검색"
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all shadow-sm"
              />
            </div>
          </motion.div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i, 8) * 0.04 }}
                className="flex flex-col justify-between p-5 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/80 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {item.action === 'open-hud' ? (
                  <button
                    type="button"
                    onClick={openClassroomHud}
                    className="group flex items-start gap-3 text-left w-full cursor-pointer"
                  >
                    <div className={`shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center shadow-md`}>
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white truncate group-hover:text-brand-navy dark:group-hover:text-brand-sky transition-colors">
                          {item.title}
                        </h3>
                        {item.badge && (
                          <span className="shrink-0 px-1.5 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-brand-sky text-[10px] font-bold">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-slate-600 dark:group-hover:text-white shrink-0 mt-1 group-hover:translate-x-0.5 transition-all" />
                  </button>
                ) : (
                  <Link
                    href={item.href || '/'}
                    className="group flex items-start gap-3"
                  >
                    <div className={`shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center shadow-md`}>
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white truncate group-hover:text-brand-navy dark:group-hover:text-brand-sky transition-colors">
                          {item.title}
                        </h3>
                        {item.badge && (
                          <span className="shrink-0 px-1.5 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-brand-sky text-[10px] font-bold">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-slate-600 dark:group-hover:text-white shrink-0 mt-1 group-hover:translate-x-0.5 transition-all" />
                  </Link>
                )}

                {item.children && (
                  <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                    {item.children.map((child) => (
                      <Link
                        key={child.title}
                        href={child.href}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-500/15 hover:text-blue-600 dark:hover:text-brand-sky text-[11px] font-semibold text-slate-600 dark:text-slate-300 transition-colors"
                      >
                        {child.title} →
                      </Link>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
