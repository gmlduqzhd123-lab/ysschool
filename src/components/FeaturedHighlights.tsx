'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Gamepad2,
  BookOpen,
  GraduationCap,
  Award,
  ArrowRight,
  Sparkles,
  Bot,
  FileText,
  Code2,
} from 'lucide-react';
import Link from 'next/link';
import { SITE_COUNTS } from '@/data/siteMeta';

export default function FeaturedHighlights() {
  const classroomCount = SITE_COUNTS.yscodeClassroomApps;
  const workCount = SITE_COUNTS.yscodeWorkApps;

  return (
    <section className="py-20 sm:py-28 bg-slate-50/60 dark:bg-slate-950/60 relative overflow-hidden">
      {/* Subtle background ambient lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[42rem] h-[25rem] bg-blue-500/5 dark:bg-sky-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 dark:bg-blue-400/10 text-blue-600 dark:text-brand-sky font-black text-xs uppercase tracking-wider mb-4 border border-blue-500/15">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ecosystem Bento Grid</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
            경계를 넘어서는 교육 생태계
          </h2>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300 break-keep leading-relaxed">
            {SITE_COUNTS.yscodeApps}종 바이브코딩 개발 웹앱부터 {SITE_COUNTS.learningGames}종 배움게임, {SITE_COUNTS.teachingMaterials}종 수업 자료, {SITE_COUNTS.trainingMaterials}종 연수 자료, {SITE_COUNTS.publications}권 출간 도서까지 한눈에 만나보세요.
          </p>
        </motion.div>

        {/* Balanced 3-Column Bento Grid: Row1(2+1), Row2(2+1), Row3(1+1+1) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Row 1, Col 1-2: 엽쌤 개발 웹앱 47종 (Flagship 2 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="md:col-span-2 bento-card p-7 sm:p-8 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-5 flex-wrap">
                <div className="flex items-center gap-2.5">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-black tracking-wider text-indigo-600 dark:text-indigo-400 uppercase">
                      YScode Vibe Coding
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                      엽쌤 개발 웹앱 모음 ({SITE_COUNTS.yscodeApps}종)
                    </h3>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 font-bold text-xs">
                  수업 {classroomCount} · 업무 {workCount} · 여가·기타
                </span>
              </div>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed break-keep mb-6">
                교실 현장의 실제 고민을 AI와 바이브 코딩으로 직접 해결한 무설치 웹앱 컬렉션입니다.
                교과 수업 도구부터 나이스·공문 업무 자동화, 쉬는 시간 교실 놀이까지 브라우저에서 즉시 실행하세요.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  { icon: '📚', name: '교직백서 1000' },
                  { icon: '🎬', name: '초등 수업 대백과' },
                  { icon: '📋', name: '슬기로운 교직실무' },
                  { icon: '📖', name: '책숲 독서 여행' },
                  { icon: '🛠️', name: '뚝딱 바이브 공작소' },
                  { icon: '📸', name: '상상네컷' },
                ].map((app) => (
                  <span
                    key={app.name}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700"
                  >
                    <span>{app.icon}</span>
                    <span>{app.name}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3 flex-wrap">
              <span className="text-xs text-slate-400 font-medium">즐겨찾기 · 썸네일 뷰 · 카테고리별 정리 지원</span>
              <Link
                href="/showcase#yscode"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-extrabold shadow-sm transition-all group-hover:gap-3"
              >
                <span>개발 웹앱 {SITE_COUNTS.yscodeApps}종 열기</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Row 1, Col 3: 엽쌤 제작 수업 자료실 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="md:col-span-1 bento-card p-7 sm:p-8 flex flex-col justify-between group"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-brand-sky flex items-center justify-center font-bold mb-5">
                <FileText className="w-6 h-6" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black tracking-wider text-sky-600 dark:text-brand-sky uppercase">
                  Classroom Materials
                </span>
                <span className="px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-300 font-bold text-[10px]">
                  {SITE_COUNTS.teachingMaterials}종 HWP·PDF
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1 mb-3">
                엽쌤 제작 수업 자료
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed break-keep mb-6">
                현직 교사가 교실에서 실천하고 검증한 국어·독서, 인문·토론, 에듀테크·AI, 발명영재 지도안과 학생 출판 원고 아카이브입니다.
              </p>

              <div className="p-3 rounded-xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/60 dark:border-sky-900/40 text-xs mb-6">
                <p className="font-extrabold text-sky-900 dark:text-sky-300">📄 실천 지도안 &amp; 한글 HWP 원본</p>
                <p className="text-sky-800/80 dark:text-sky-400/80 mt-0.5 line-clamp-1">공개수업 지도안 · 발명영재 · 활동지 다운로드</p>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">지도안 {SITE_COUNTS.teachingMaterials}종 무료 나눔</span>
              <Link
                href="/materials"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-sky-600 dark:text-brand-sky group-hover:gap-2.5 transition-all"
              >
                <span>수업 자료 둘러보기</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Row 2, Col 1-2: 100종 배움게임 (2 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="md:col-span-2 bento-card p-7 sm:p-8 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-5 flex-wrap">
                <div className="flex items-center gap-2.5">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                    <Gamepad2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-black tracking-wider text-emerald-600 dark:text-emerald-400 uppercase">
                      EduTech Games
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                      {SITE_COUNTS.learningGames}종 배움게임
                    </h3>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono font-bold text-xs">
                  PIN &amp; QR 탑재
                </span>
              </div>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed break-keep mb-6">
                국어·수학·사회·과학 4개 교과 단원별 개념을 웹 브라우저에서 바로 체험하는 에듀테크 게임입니다.
                별도 설치 없이 교실 전자칠판 QR 스캔이나 3자리 학생 PIN으로 1초 만에 즉시 실행됩니다.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  { pin: '001', name: '매쓰 서바이버즈' },
                  { pin: '002', name: '교육용 테트리스' },
                  { pin: '004', name: '분수 닌자' },
                  { pin: '005', name: '구구단 디펜스' },
                  { pin: '008', name: '맞춤법 버블팝' },
                ].map((game) => (
                  <span
                    key={game.pin}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 text-xs font-semibold text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700"
                  >
                    <span className="font-mono text-emerald-500 font-black">{game.pin}</span>
                    <span>{game.name}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3 flex-wrap">
              <span className="text-xs text-slate-400 font-medium">10개 팩 · 총 {SITE_COUNTS.learningGames}종 무설치 웹게임 완비</span>
              <Link
                href="/showcase#learning-games"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs sm:text-sm font-extrabold shadow-sm transition-all group-hover:gap-3"
              >
                <span>{SITE_COUNTS.learningGames}종 배움게임 열기</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Row 2, Col 3: 연수 강의안·자료실 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="md:col-span-1 bento-card p-7 sm:p-8 flex flex-col justify-between group"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold mb-5">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black tracking-wider text-blue-600 dark:text-blue-400 uppercase">
                  Teacher Training
                </span>
                <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 font-bold text-[10px]">
                  {SITE_COUNTS.trainingMaterials}종 통합 DB
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1 mb-3">
                연수 강의안·자료실
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed break-keep mb-6">
                2022 개정 교육과정 개념기반 탐구학습, AI 활용 국어·독서 수업, 2026 학교교육과정 설계 등 17개 패들렛 연수 자료 묶음입니다.
              </p>
            </div>

            <div className="pt-5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">연수 교안 &amp; 서식</span>
              <Link
                href="/training"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-blue-600 dark:text-blue-400 group-hover:gap-2.5 transition-all"
              >
                <span>연수 강의안·자료실 열기</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Row 3, Col 1: 에듀테크 나눔 서재 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="md:col-span-1 bento-card p-7 flex flex-col justify-between group"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold mb-4">
                <BookOpen className="w-6 h-6" />
              </div>
              <span className="text-xs font-black tracking-wider text-amber-600 dark:text-amber-400 uppercase">
                Edutech Library &amp; Toolkit
              </span>
              <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mt-1 mb-2">
                에듀테크 나눔 서재
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed break-keep mb-4">
                바로 복사해 쓰는 AI 실전 프롬프트 노하우 {SITE_COUNTS.libraryKnowhow}종과 무료·로그인 조건별 교실 추천 에듀테크 도구함 {SITE_COUNTS.eduTools}종입니다.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">AI 가이드 &amp; 도구함</span>
              <Link
                href="/library"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400 group-hover:gap-2 transition-all"
              >
                <span>에듀테크 나눔 서재 둘러보기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>

          {/* Row 3, Col 2: AI 프롬프트 놀이터 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="md:col-span-1 bento-card p-7 flex flex-col justify-between group"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold mb-4">
                <Bot className="w-6 h-6" />
              </div>
              <span className="text-xs font-black tracking-wider text-purple-600 dark:text-purple-400 uppercase">
                AI Prompt Lab
              </span>
              <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mt-1 mb-2">
                AI 프롬프트 놀이터
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed break-keep mb-4">
                학생·교사가 빈칸 채우기 미션으로 생성형 AI에게 똑똑하게 질문하는 법을 체험하는 인터랙티브 실습 공간입니다.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">생성형 AI 실습</span>
              <Link
                href="/playground"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-600 dark:text-purple-400 group-hover:gap-2 transition-all"
              >
                <span>AI 프롬프트 놀이터 입장</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>

          {/* Row 3, Col 3: 프로필 & 발자취 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.28 }}
            className="md:col-span-1 bento-card p-7 flex flex-col justify-between group"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold mb-4">
                <Award className="w-6 h-6" />
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black tracking-wider text-rose-600 dark:text-rose-400 uppercase">
                  Profile &amp; Footprints
                </span>
                <span className="px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-300 font-bold text-[10px]">
                  교육부장관표창
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mt-1 mb-2">
                프로필 &amp; 발자취
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed break-keep mb-4">
                수업혁신 전국 2등급 · INAI 국제 AI 어워즈 은상 · {SITE_COUNTS.publications}권 출간 · 수영부 감독 · 아카라카 {SITE_COUNTS.acappellaStages}회+ 공연 기록까지 교단 발자취를 담았습니다.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">약력·출간·아카펠라</span>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 group-hover:gap-2 transition-all"
              >
                <span>프로필 &amp; 발자취 보기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
