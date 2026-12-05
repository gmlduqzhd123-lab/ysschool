'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BookOpen, Trophy, Mic, GraduationCap, Lightbulb, Music, Waves } from 'lucide-react';
import { SITE_COUNTS } from '@/data/siteMeta';

const milestones = [
  {
    year: '2016',
    icon: GraduationCap,
    title: '교직 시작 & 아카라카 합류',
    desc: '여수안심초등학교 교사 재직 시작 · 전남초등아카펠라교육연구회 아카라카 활동 시작 (바리톤·테너·보컬퍼커션)',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    year: '2018~2021',
    icon: BookOpen,
    title: '독서인문교육 & 학생 저자 프로젝트',
    desc: '‘나도 작가 · 학생 저자 되기’ 프로젝트 시작, 예스24 어린이 독후감 대회 학교 단체 우수상(2021·2022) 지도',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    year: '2022',
    icon: Lightbulb,
    title: '발명영재 강사 · 예스24 첫 지도교사상',
    desc: '여수교육지원청 발명교육센터 영재 강사 시작, 제19회 예스24 지도교사상 및 독서토론교육 교육감 표창 수상',
    color: 'from-amber-500 to-orange-500',
  },
  {
    year: '2023',
    icon: Music,
    title: '독서인문 2등급 · 전국 학생대회 석권',
    desc: '독서인문실천사례 연구대회 2등급, 예스24 2년 연속 지도교사상·단체 최우수상, 전국통계활용대회 전남 1위·전국 은상, 창의력 챔피언 대회 은3·동3팀 지도',
    color: 'from-indigo-500 to-blue-500',
  },
  {
    year: '2024',
    icon: Trophy,
    title: '수업혁신 전국 2등급 · 글로컬 박람회',
    desc: '여수한려초 전입, 수업혁신사례연구대회 전국 2등급(교육부장관표창), 글로컬 미래교육박람회 국어 공동 공개수업, 교육부 교실혁명 선도교사 · AIEDAP 마스터교원 · KENTEC 이어짐교사 2기',
    color: 'from-yellow-500 to-amber-500',
  },
  {
    year: '2025',
    icon: Mic,
    title: '시지정 연구학교 주무 · 전남교육연수원 우수강사',
    desc: '「글로-CAL 프로젝트」 연구학교 운영 및 보고서 출간, 수업혁신 전국대회 컨설턴트, 교육부 책열매 자문위원, 아고라 순천 공연단 활동',
    color: 'from-purple-500 to-pink-500',
  },
  {
    year: '2026',
    icon: Waves,
    title: '국제 AI 어워즈 은상 · AI 중점학교 · 수영부 감독',
    desc: `INAI International AI Awards Best AI Art 은상 · 동북아역사재단 독후감 공모전 장려상, AI 중점학교 주무·교육주간 집필진, 여수한려초 수영부 감독(대회신기록·소년체전 은·동), 엽쌤스쿨 웹앱 ${SITE_COUNTS.yscodeApps}종·배움게임 ${SITE_COUNTS.learningGames}종·출간 ${SITE_COUNTS.publications}권 달성`,
    color: 'from-brand-navy to-brand-sky',
  },
];

export default function InteractiveTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="journey" className="py-20 bg-white dark:bg-slate-900 relative overflow-hidden" ref={containerRef}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold text-brand-orange uppercase tracking-wider mb-2">Journey</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            교육 여정 타임라인
          </h3>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-300 break-keep">
            끊임없이 배우고 도전하는 엽쌤의 교육 여정을 따라가 보세요.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-700 -translate-x-1/2 hidden md:block" />
          <motion.div
            className="absolute left-1/2 top-0 w-0.5 bg-gradient-to-b from-brand-sky to-brand-orange -translate-x-1/2 hidden md:block"
            style={{ height: lineHeight }}
          />

          {/* Mobile Center Line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-700 md:hidden" />

          {milestones.map((m, idx) => {
            const Icon = m.icon;
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className={`relative flex items-center mb-12 last:mb-0 ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-row`}
              >
                {/* Content */}
                <div className={`md:w-1/2 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12'} pl-16 md:pl-0`}>
                  <motion.div
                    whileHover={{ y: -4, scale: 1.02 }}
                    className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-lg transition-all duration-300"
                  >
                    <span className={`inline-block text-sm font-extrabold text-transparent bg-clip-text bg-gradient-to-r ${m.color} mb-2`}>
                      {m.year}
                    </span>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{m.title}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 break-keep">{m.desc}</p>
                  </motion.div>
                </div>

                {/* Center Icon */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${m.color} flex items-center justify-center shadow-lg`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </motion.div>
                </div>

                {/* Spacer for the other side */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
