'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Gamepad2,
  Timer,
  FileText,
  Code2,
  ArrowRight,
  Sparkles,
  Play,
  Share2,
  GraduationCap,
  Users,
  HelpCircle,
} from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import ClassroomDailyPick from './ClassroomDailyPick';
import { LearningGame } from '@/data/learningGamesData';
import { SITE_COUNTS } from '@/data/siteMeta';

const ClassroomToolsModal = dynamic(() => import('./ClassroomToolsModal'), { ssr: false });
const StudentPinModal = dynamic(() => import('./StudentPinModal'), { ssr: false });
const TeacherShareModal = dynamic(() => import('./TeacherShareModal'), { ssr: false });

export default function HomeQuickDesk() {
  const [isToolsModalOpen, setIsToolsModalOpen] = useState(false);
  const [hasLoadedTools, setHasLoadedTools] = useState(false);
  const [toolsDefaultTab, setToolsDefaultTab] = useState<'timer' | 'picker' | 'scoreboard' | 'canvas'>('timer');
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [homePinInput, setHomePinInput] = useState('');
  const [selectedGame, setSelectedGame] = useState<LearningGame | null>(null);

  const handleOpenTools = (tab: 'timer' | 'picker' | 'scoreboard' | 'canvas') => {
    setToolsDefaultTab(tab);
    setHasLoadedTools(true);
    setIsToolsModalOpen(true);
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (homePinInput.trim()) {
      setIsPinModalOpen(true);
    }
  };

  const openGuide = () => {
    window.dispatchEvent(new CustomEvent('open-onboarding-tour'));
  };

  return (
    <section className="relative z-10 -mt-8 sm:-mt-12 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 mb-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-3xl p-4 sm:p-6 lg:p-8 shadow-2xl border border-slate-200/80 dark:border-slate-800/80"
      >
        {/* Top Banner & Student PIN Bar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-6 pb-5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 w-full lg:w-auto">
            <div className="p-2.5 sm:p-3 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white shadow-md shadow-orange-500/20 shrink-0">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-black tracking-wider text-amber-500 uppercase">
                  Classroom Quick Desk
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold">
                  교실 빠른 시작
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                오늘 수업에 바로 쓰는 교실 허브
              </h2>
            </div>
          </div>

          {/* Action Bar: Guide, Teacher Share & Student Fast PIN Bar */}
          <div className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={openGuide}
                className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer whitespace-nowrap"
                title="엽쌤스쿨 이용 가이드 보기"
              >
                <HelpCircle className="w-3.5 h-3.5 text-blue-500" />
                <span>가이드</span>
              </button>
              <button
                type="button"
                onClick={() => setIsShareModalOpen(true)}
                className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-brand-navy hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-bold border border-slate-700/60 shadow-sm transition-all cursor-pointer whitespace-nowrap"
                title="쿨메신저/카톡 공유 및 전자칠판 바로가기 만들기"
              >
                <Share2 className="w-3.5 h-3.5 text-brand-sky" />
                <span>공유</span>
              </button>
            </div>

            {/* Student Fast PIN Bar */}
            <form
              onSubmit={handlePinSubmit}
              className="flex items-center justify-between sm:justify-start gap-1.5 sm:gap-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 text-slate-500 dark:text-slate-400 text-[11px] sm:text-xs font-bold whitespace-nowrap">
                <Gamepad2 className="w-4 h-4 text-emerald-500" />
                <span>학생 게임 PIN:</span>
              </div>
              <input
                type="text"
                maxLength={4}
                value={homePinInput}
                onChange={(e) => setHomePinInput(e.target.value)}
                placeholder="예: 001"
                aria-label="학생 게임 PIN 번호 입력"
                className="w-20 sm:w-24 text-center font-mono font-bold text-sm bg-white dark:bg-slate-700 py-1.5 px-2 rounded-xl text-slate-900 dark:text-white border border-slate-200 dark:border-slate-600 focus:outline-none focus:border-brand-sky"
              />
              <button
                type="submit"
                className="flex items-center gap-1 px-3.5 sm:px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-extrabold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>입장</span>
              </button>
            </form>
          </div>
        </div>

        {/* Integrated Visitor Role Quick Strip (RoleSelector 통합) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-4">
          <Link
            href="/training"
            className="group flex items-center gap-3 px-4 py-3 rounded-2xl bg-blue-50/70 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 hover:border-blue-400 transition-all"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <GraduationCap className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-extrabold text-slate-900 dark:text-white">선생님이신가요?</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">연수 자료 {SITE_COUNTS.trainingMaterials}종 · 교실 도구</p>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0" />
          </Link>

          <Link
            href="/showcase#learning-games"
            className="group flex items-center gap-3 px-4 py-3 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 hover:border-emerald-400 transition-all"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Gamepad2 className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-extrabold text-slate-900 dark:text-white">학생이에요!</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">100종 배움게임 · AI 놀이터</p>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all shrink-0" />
          </Link>

          <Link
            href="/blog"
            className="group flex items-center gap-3 px-4 py-3 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/40 hover:border-amber-400 transition-all"
          >
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Users className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-extrabold text-slate-900 dark:text-white">학부모·방문자</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">교육 이야기·블로그 · 출간 도서</p>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-600 group-hover:translate-x-0.5 transition-all shrink-0" />
          </Link>
        </div>

        {/* Morning Desk Highlight Banner */}
        <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-500/40 shadow-xl text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center shrink-0 text-2xl shadow-inner">
              🌅
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold uppercase tracking-wide border border-emerald-500/30">
                  교실 전자칠판 전용 데스크
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-bold">
                  무광고 · 설치 불필요
                </span>
                <span className="px-2 py-0.5 rounded-full bg-sky-400/20 text-sky-300 text-[10px] font-bold">
                  힐링 BGM &amp; 자습 타이머
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-black text-white mt-1">
                아침 맞이 3초 교실 데스크 바로 켜기
              </h3>
              <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                출근 후 3초 만에 띄우는 스마트보드 시작 화면 — 실시간 대형 시계, 아침 칠판 알림판, 집중 타이머, 펜타토닉 힐링 BGM, 번호 추첨기
              </p>
            </div>
          </div>
          <Link
            href="/morning"
            className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-emerald-900/40 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            <span>교실 데스크 풀스크린 실행</span>
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </Link>
        </div>

        {/* 4 Focused Quick Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-5">
          {/* 1. 엽쌤 개발 웹앱 47종 (YScode) */}
          <Link
            href="/showcase#yscode"
            className="group flex flex-col justify-between p-5 rounded-2xl bg-gradient-to-br from-indigo-50/70 to-sky-50/40 dark:from-slate-800/90 dark:to-slate-800/50 border border-indigo-200 dark:border-indigo-900/40 hover:border-indigo-500/60 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Code2 className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 uppercase">
                  YScode 바이브코딩
                </span>
                <span className="px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-600 dark:text-rose-300 text-[10px] font-extrabold">
                  {SITE_COUNTS.yscodeApps}종 NEW
                </span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                엽쌤 개발 웹앱 모음
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                수업·업무·여가를 아우르는 {SITE_COUNTS.yscodeApps}종 무설치 교실 웹앱
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 mt-4 group-hover:translate-x-1 transition-transform">
              <span>웹앱 {SITE_COUNTS.yscodeApps}종 보기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          {/* 2. 100종 배움게임 */}
          <Link
            href="/showcase#learning-games"
            className="group flex flex-col justify-between p-5 rounded-2xl bg-gradient-to-br from-emerald-50/50 to-teal-50/30 dark:from-slate-800/80 dark:to-slate-800/40 border border-emerald-100 dark:border-emerald-900/30 hover:border-emerald-500/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Gamepad2 className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 uppercase">
                  100종 무설치 게임
                </span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold">
                  단원 매핑
                </span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                100종 배움게임
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                2022 개정 교육과정 단원별 검색 &amp; 3자리 PIN 미니게임
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-4 group-hover:translate-x-1 transition-transform">
              <span>단원별 게임 찾기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          {/* 3. 전자칠판 교실 도구 (타이머 & 룰렛) */}
          <div
            onClick={() => handleOpenTools('timer')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpenTools('timer');
              }
            }}
            className="group flex flex-col justify-between p-5 rounded-2xl bg-gradient-to-br from-amber-50/50 to-orange-50/30 dark:from-slate-800/80 dark:to-slate-800/40 border border-amber-100 dark:border-amber-900/30 hover:border-amber-500/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Timer className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 uppercase">
                전자칠판 전용 도구
              </span>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                수업 타이머 &amp; 뽑기
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                집중 타이머, 발표자·모둠 추첨 룰렛, 점수판·판서 위젯
              </p>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400 group-hover:translate-x-1 transition-transform">
                <span>도구 열기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenTools('picker');
                }}
                className="px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-900/40 text-[10px] font-bold text-amber-700 dark:text-amber-300 hover:bg-amber-200 cursor-pointer"
              >
                룰렛 바로가기
              </button>
            </div>
          </div>

          {/* 4. 엽쌤 제작 수업 자료 */}
          <Link
            href="/materials"
            className="group flex flex-col justify-between p-5 rounded-2xl bg-gradient-to-br from-sky-50/60 to-indigo-50/40 dark:from-slate-800/90 dark:to-slate-800/50 border border-sky-200 dark:border-sky-900/40 hover:border-brand-sky hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-sky-500/10 text-sky-600 dark:text-brand-sky flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <FileText className="w-5 h-5" />
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] font-bold text-sky-600 dark:text-brand-sky uppercase">
                  실천 수업 자료
                </span>
                <span className="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-700 dark:text-sky-300 text-[10px] font-extrabold">
                  59종 HWP
                </span>
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
                엽쌤 제작 수업 자료
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                국어·독서, 인문·토론, 에듀테크·AI, 발명영재 지도안 &amp; 활동지
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-sky-600 dark:text-brand-sky mt-4 group-hover:translate-x-1 transition-transform">
              <span>수업 자료실 바로가기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </Link>
        </div>

        {/* Daily Classroom Pick & Routine */}
        <ClassroomDailyPick
          onOpenPinModal={(game) => {
            setSelectedGame(game);
            setHomePinInput(game.pin);
            setIsPinModalOpen(true);
          }}
        />
      </motion.div>

      {/* Classroom Tools Modal */}
      {hasLoadedTools && (
        <ClassroomToolsModal
          isOpen={isToolsModalOpen}
          onClose={() => setIsToolsModalOpen(false)}
          defaultTab={toolsDefaultTab}
        />
      )}

      {/* Student PIN Modal */}
      {isPinModalOpen && (
        <StudentPinModal
          isOpen={isPinModalOpen}
          onClose={() => {
            setIsPinModalOpen(false);
            setSelectedGame(null);
          }}
          initialPin={homePinInput}
          initialGame={selectedGame}
        />
      )}

      {/* Teacher Share & Desktop Shortcut Guide Modal */}
      {isShareModalOpen && (
        <TeacherShareModal
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
        />
      )}
    </section>
  );
}
