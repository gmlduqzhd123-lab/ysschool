'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  careerHistory,
  researchAchievements,
  schoolResearch,
  publicClasses,
  studentMentoring,
  commendations,
  lecturesAndConsulting,
  swimmingTeamData,
} from '../data/cvData';
import {
  Briefcase,
  Award,
  BookOpen,
  Presentation,
  Users,
  GraduationCap,
  Calendar,
  Waves,
  Trophy,
  Activity,
  ExternalLink,
  TrendingDown,
  Newspaper,
} from 'lucide-react';

export default function CVSection() {
  const [activeTab, setActiveTab] = useState('career');

  const tabs = [
    { id: 'career', label: '주요 약력 및 수상·표창' },
    { id: 'research', label: '연구 및 공개수업' },
    { id: 'mentoring', label: '학생지도 및 연수' },
    { id: 'swimming', label: '수영부 감독 · STEP 연구' },
  ];

  // #cv-swimming 등 해시 진입 시 해당 탭 자동 활성화 및 스크롤 이동
  useEffect(() => {
    const syncHash = () => {
      const h = window.location.hash.toLowerCase();
      let matched = false;
      if (h === '#cv-swimming' || h === '#swimming') {
        setActiveTab('swimming');
        matched = true;
      } else if (h === '#cv-research') {
        setActiveTab('research');
        matched = true;
      } else if (h === '#cv-mentoring') {
        setActiveTab('mentoring');
        matched = true;
      }
      if (matched) {
        setTimeout(() => {
          document.getElementById('cv')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    };
    const raf = requestAnimationFrame(syncHash);
    window.addEventListener('hashchange', syncHash);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('hashchange', syncHash);
    };
  }, []);

  // Extract year from career history item
  const extractYear = (item: string): string | null => {
    const match = item.match(/^[\(]?(\d{4})/);
    return match ? match[1] : null;
  };

  return (
    <section
      id="cv"
      className="py-24 bg-slate-50/50 dark:bg-slate-900/80 relative overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-brand-sky/10 rounded-full blur-3xl -z-10 mix-blend-multiply dark:mix-blend-lighten" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl -z-10 mix-blend-multiply dark:mix-blend-lighten" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-sm font-bold text-brand-orange uppercase tracking-wider mb-2">
            CV &amp; Activities
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            주요 약력 및 활동
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-300 break-keep">
            아이들에게 더 넓은 세상을 보여주기 위해, 교실·AI·독서인문·발명·수영부 현장에서 끊임없이 연구하고 실천해 온 발자취입니다.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="주요 약력 및 활동 카테고리"
          className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-14"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`cv-tab-${tab.id}`}
              aria-selected={activeTab === tab.id}
              aria-controls={`cv-tabpanel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 sm:px-6 py-3 rounded-full font-bold text-sm sm:text-base transition-all duration-300 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-brand-navy text-white shadow-lg scale-105'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 shadow-sm border border-slate-200 dark:border-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="relative min-h-[500px]">
          <AnimatePresence mode="wait">
            {/* Tab 1: Career & Awards */}
            {activeTab === 'career' && (
              <motion.div
                key="career"
                id="cv-tabpanel-career"
                role="tabpanel"
                aria-labelledby="cv-tab-career"
                tabIndex={0}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10"
              >
                {/* Career History - Enhanced Timeline */}
                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl p-7 sm:p-8 shadow-lg border border-white/50 dark:border-white/10 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                      <Briefcase size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      주요 약력
                    </h3>
                  </div>
                  <div className="relative ml-3 pl-6 space-y-3.5 mt-4 max-h-[640px] overflow-y-auto pr-3">
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-brand-sky via-brand-navy to-brand-orange rounded-full" />

                    {careerHistory.map((item, idx) => {
                      const year = extractYear(item);
                      return (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -16 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: '-40px' }}
                          transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.3) }}
                          className="relative group"
                        >
                          <div className="absolute -left-[29px] top-3 w-3.5 h-3.5 rounded-full bg-brand-navy dark:bg-brand-sky border-[3px] border-white dark:border-slate-800 shadow-md group-hover:scale-125 transition-all duration-300 z-10" />

                          <div className="bg-slate-50 dark:bg-slate-900/50 py-3 px-4 rounded-xl border border-slate-100 dark:border-slate-700 hover:shadow-md hover:border-brand-sky/50 hover:bg-brand-sky/5 transition-all duration-300">
                            {year && (
                              <div className="flex items-center gap-1 mb-1">
                                <Calendar className="w-3 h-3 text-brand-sky" />
                                <span className="text-xs font-bold text-brand-sky">
                                  {year}
                                </span>
                              </div>
                            )}
                            <span className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed break-keep font-medium">
                              {item}
                            </span>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Awards & Commendations */}
                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl p-7 sm:p-8 shadow-lg border border-white/50 dark:border-white/10 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg text-yellow-600 dark:text-yellow-400">
                        <Award size={24} />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                        수상 및 표창 내역
                      </h3>
                    </div>
                    <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300">
                      {commendations.length}건
                    </span>
                  </div>
                  <ul className="space-y-4 mt-4 max-h-[640px] overflow-y-auto pr-3">
                    {commendations.map((item, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: 16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.3) }}
                        className="flex items-start gap-3.5 group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                          <Award className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
                        </div>
                        <span className="text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-300 leading-relaxed break-keep">
                          {item}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {/* Tab 2: Research & Public Classes */}
            {activeTab === 'research' && (
              <motion.div
                key="research"
                id="cv-tabpanel-research"
                role="tabpanel"
                aria-labelledby="cv-tab-research"
                tabIndex={0}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10"
              >
                {/* Research Achievements */}
                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl p-7 sm:p-8 shadow-lg border border-white/50 dark:border-white/10 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-400">
                      <BookOpen size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      개인 연구 · 집필 실적
                    </h3>
                  </div>
                  <div className="space-y-3.5">
                    {researchAchievements.map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.25) }}
                        className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700 hover:border-purple-300 dark:hover:border-purple-700 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h4 className="font-bold text-slate-900 dark:text-white break-keep">
                            {item.title}
                          </h4>
                          {item.badge && (
                            <span className="shrink-0 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 break-keep leading-relaxed">
                          {item.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center gap-3 mb-5">
                    <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-400">
                      <BookOpen size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      연구·선도학교 운영 실적
                    </h3>
                  </div>
                  <div className="space-y-3.5">
                    {schoolResearch.map((item, idx) =>
                      item.link ? (
                        <a
                          key={idx}
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${item.title} (새 창으로 열기)`}
                          className="block bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700 hover:border-purple-500 transition-colors"
                        >
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h4 className="font-bold text-slate-900 dark:text-white break-keep">
                              {item.title}
                            </h4>
                            <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300">
                              <span>{item.badge || '기록 보기'}</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400 break-keep leading-relaxed">
                            {item.description}
                          </p>
                        </a>
                      ) : (
                        <div
                          key={idx}
                          className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700"
                        >
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h4 className="font-bold text-slate-900 dark:text-white break-keep">
                              {item.title}
                            </h4>
                            {item.badge && (
                              <span className="shrink-0 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400 break-keep leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      ),
                    )}
                  </div>
                </div>

                {/* Public Classes */}
                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl p-7 sm:p-8 shadow-lg border border-white/50 dark:border-white/10 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-pink-100 dark:bg-pink-900/30 rounded-lg text-pink-600 dark:text-pink-400">
                      <GraduationCap size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      공개 수업 및 교육 활동
                    </h3>
                  </div>
                  <ul className="space-y-4">
                    {publicClasses.map((item, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.25) }}
                        className="flex items-start gap-3"
                      >
                        <span className="w-2 h-2 mt-2 rounded-full bg-pink-500 shrink-0" />
                        <span className="text-slate-700 dark:text-slate-300 leading-relaxed break-keep">
                          {item}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {/* Tab 3: Student Mentoring & Lectures */}
            {activeTab === 'mentoring' && (
              <motion.div
                key="mentoring"
                id="cv-tabpanel-mentoring"
                role="tabpanel"
                aria-labelledby="cv-tab-mentoring"
                tabIndex={0}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-10"
              >
                {/* Student Mentoring */}
                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl p-7 sm:p-8 shadow-lg border border-white/50 dark:border-white/10 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-600 dark:text-green-400">
                      <Users size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      학생 지도 실적
                    </h3>
                  </div>
                  <ul className="space-y-4">
                    {studentMentoring.map((item, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.25) }}
                        className="flex items-start gap-3"
                      >
                        <span className="w-2 h-2 mt-2 rounded-full bg-green-500 shrink-0" />
                        <span className="text-slate-700 dark:text-slate-300 leading-relaxed break-keep">
                          {item}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Lectures and Consulting */}
                <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl p-7 sm:p-8 shadow-lg border border-white/50 dark:border-white/10 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg text-orange-600 dark:text-orange-400">
                      <Presentation size={24} />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      연수, 강의, 컨설팅
                    </h3>
                  </div>
                  <ul className="space-y-4">
                    {lecturesAndConsulting.map((item, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.25) }}
                        className="flex items-start gap-3"
                      >
                        <span className="w-2 h-2 mt-2 rounded-full bg-brand-orange shrink-0" />
                        <span className="text-slate-700 dark:text-slate-300 leading-relaxed break-keep">
                          {item}
                        </span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {/* Tab 4: Swimming Director & STEP Data Coaching Research */}
            {activeTab === 'swimming' && (
              <motion.div
                key="swimming"
                id="cv-tabpanel-swimming"
                role="tabpanel"
                aria-labelledby="cv-tab-swimming"
                tabIndex={0}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35 }}
                className="space-y-8"
              >
                {/* 상단 감독교사 요약 배너 */}
                <div className="rounded-3xl bg-gradient-to-br from-sky-900 via-blue-900 to-cyan-900 text-white p-7 sm:p-8 shadow-xl border border-sky-500/30">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div className="flex items-start gap-3.5">
                      <div className="p-3 rounded-2xl bg-white/15 backdrop-blur-sm text-cyan-300 shrink-0">
                        <Waves className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-300">
                          Data-Driven Athlete Coaching
                        </span>
                        <h3 className="text-xl sm:text-2xl font-black mt-0.5 break-keep">
                          {swimmingTeamData.roleTitle}
                        </h3>
                      </div>
                    </div>
                    <a
                      href={swimmingTeamData.appUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-cyan-100 text-xs sm:text-sm font-extrabold shadow-md transition-colors shrink-0"
                    >
                      <span>Hallyoswim 관리 앱</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="text-sm sm:text-base text-sky-100/95 leading-relaxed break-keep mb-6">
                    {swimmingTeamData.summary}
                  </p>

                  {/* 4대 핵심 성과 KPI */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {swimmingTeamData.stats.map((st, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4"
                      >
                        <p className="text-[11px] font-bold text-cyan-200 mb-1">
                          {st.label}
                        </p>
                        <p className="text-lg font-black text-white leading-snug break-keep">
                          {st.value}
                        </p>
                        <p className="text-xs text-sky-100/80 mt-1 break-keep">
                          {st.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 하단 2열: 주요 대회 입상 성과 + STEP 데이터 지도 모형 */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* 2026 주요 대회 성적 */}
                  <div className="bg-white/85 dark:bg-slate-800/85 backdrop-blur-xl rounded-3xl p-7 sm:p-8 shadow-lg border border-white/50 dark:border-white/10">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg text-amber-600 dark:text-amber-400">
                        <Trophy size={24} />
                      </div>
                      <h4 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                        2026 선수단 주요 대회 성적
                      </h4>
                    </div>
                    <ul className="space-y-4">
                      {swimmingTeamData.majorResults.map((res, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="w-2.5 h-2.5 mt-2 rounded-full bg-sky-500 shrink-0" />
                          <span className="text-sm sm:text-base font-medium text-slate-700 dark:text-slate-200 leading-relaxed break-keep">
                            {res}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* STEP 데이터 기반 지도 모형 & 기록 단축 사례 */}
                  <div className="bg-white/85 dark:bg-slate-800/85 backdrop-blur-xl rounded-3xl p-7 sm:p-8 shadow-lg border border-white/50 dark:border-white/10 space-y-5">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg text-cyan-600 dark:text-cyan-400">
                        <Activity size={24} />
                      </div>
                      <div>
                        <h4 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                          STEP 데이터 지도 모형 연구
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 break-keep">
                          {swimmingTeamData.stepModel.scope}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-xl border border-slate-200/70 dark:border-slate-700 break-keep">
                      「{swimmingTeamData.stepModel.researchTitle}」
                    </p>

                    {/* 4단계 STEP 순환 그리드 */}
                    <div className="grid grid-cols-2 gap-2.5">
                      {swimmingTeamData.stepModel.steps.map((step, idx) => (
                        <div
                          key={step.code}
                          className="rounded-xl p-3 bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/70 dark:border-sky-800/50"
                        >
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className="w-5 h-5 rounded-md bg-sky-600 text-white text-[11px] font-black flex items-center justify-center">
                              {idx + 1}
                            </span>
                            <span className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                              {step.name}
                            </span>
                          </div>
                          <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 leading-snug break-keep">
                            {step.desc}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* 대표 기록 단축 사례 */}
                    <div className="pt-2">
                      <p className="text-xs font-extrabold text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                        <TrendingDown className="w-3.5 h-3.5 text-emerald-500" />
                        <span>보고서 수록 대표 기록 단축 사례</span>
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {swimmingTeamData.stepModel.recordImprovements.map((rec) => (
                          <div
                            key={rec.event}
                            className="text-center rounded-xl p-2.5 bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/50"
                          >
                            <p className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                              {rec.event}
                            </p>
                            <p className="text-sm font-black text-emerald-700 dark:text-emerald-300 mt-0.5">
                              -{rec.delta.replace(' 단축', '')}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2026 여수한려초 수영부 관련 언론 보도 */}
                <div className="bg-white/85 dark:bg-slate-800/85 backdrop-blur-xl rounded-3xl p-7 sm:p-8 shadow-lg border border-white/50 dark:border-white/10">
                  <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-sky-100 dark:bg-sky-900/30 rounded-lg text-sky-600 dark:text-sky-400">
                        <Newspaper size={22} />
                      </div>
                      <div>
                        <h4 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                          2026 여수한려초 수영부 언론 보도
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          전국대회 입상·신기록·후원 관련 실제 보도 기사 원문 모음
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300">
                      총 {swimmingTeamData.pressArticles.length}건
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {swimmingTeamData.pressArticles.map((art) => (
                      <a
                        key={art.url}
                        href={art.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start justify-between gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700/80 hover:border-sky-400 dark:hover:border-sky-500 hover:shadow-md transition-all"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                            <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300">
                              {art.source}
                            </span>
                            <span className="text-[11px] font-semibold text-slate-400">
                              {art.date}
                            </span>
                          </div>
                          <p className="text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-sky-700 dark:group-hover:text-sky-300 leading-snug break-keep transition-colors">
                            {art.title}
                          </p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-sky-500 shrink-0 mt-1 transition-colors" />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
