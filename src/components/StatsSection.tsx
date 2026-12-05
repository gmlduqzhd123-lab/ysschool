'use client';

import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE_COUNTS } from '@/data/siteMeta';

function Counter({ from = 0, to, duration = 2, suffix = '' }: { from?: number, to: number, duration?: number, suffix?: string }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        
        // Easing function (easeOutExpo)
        const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setCount(Math.floor(easeProgress * (to - from) + from));
        
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function StatsSection() {
  const [visitCount, setVisitCount] = useState(0);

  useEffect(() => {
    // Simple visit counter using localStorage
    const key = 'ysschool-visit-count';
    const sessionKey = 'ysschool-session-visited';
    const current = parseInt(localStorage.getItem(key) || '0', 10);
    const sessionVisited = sessionStorage.getItem(sessionKey);
    
    if (!sessionVisited) {
      const newCount = current + 1;
      localStorage.setItem(key, String(newCount));
      sessionStorage.setItem(sessionKey, 'true');
      requestAnimationFrame(() => setVisitCount(newCount));
    } else {
      requestAnimationFrame(() => setVisitCount(current));
    }
  }, []);

  const stats = [
    { label: '교과 배움게임', value: SITE_COUNTS.learningGames, suffix: '종', href: '/showcase#learning-games', delay: 0.05 },
    { label: '연수·수업 자료', value: 1000, suffix: '종+', href: '/training', delay: 0.1 },
    { label: '개발 웹앱', value: SITE_COUNTS.yscodeApps, suffix: '종', href: '/showcase#yscode', delay: 0.15 },
    { label: '아카펠라 무대', value: SITE_COUNTS.acappellaStages, suffix: '회+', href: '/portfolio#acappella', delay: 0.2 },
    { label: '강연·공연 누적', value: SITE_COUNTS.lecturesAndStages, suffix: '회', href: '/portfolio#cv', delay: 0.25 },
  ];

  return (
    <section className="py-20 bg-brand-navy dark:bg-slate-900 text-white relative overflow-hidden">
      {/* Parallax Background Shapes */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 left-10 w-32 h-32 bg-white/5 rounded-full blur-2xl"
      />
      <motion.div 
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 right-10 w-48 h-48 bg-brand-sky/10 rounded-full blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 text-center">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: stat.delay }}
              className="flex flex-col items-center justify-center w-[calc(50%-1rem)] md:w-auto md:flex-1"
            >
              <Link
                href={stat.href}
                className="group flex flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky rounded-3xl p-2"
              >
                <div className="relative w-32 h-32 md:w-40 md:h-40 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300">
                  <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                    <circle cx="50%" cy="50%" r="42%" fill="transparent" stroke="currentColor" strokeWidth="6" className="text-white/10" />
                    <motion.circle 
                      cx="50%" cy="50%" r="42%" fill="transparent" stroke={`url(#gradient-${idx})`} strokeWidth="6" 
                      strokeDasharray="264"
                      initial={{ strokeDashoffset: 264 }}
                      whileInView={{ strokeDashoffset: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.6, ease: "easeOut", delay: stat.delay }}
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id={`gradient-${idx}`} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#38BDF8" />
                        <stop offset="100%" stopColor="#F97316" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center">
                    <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-200 drop-shadow-sm">
                      <Counter to={stat.value} />
                    </div>
                    <div className="text-sm font-bold text-brand-sky mt-1">{stat.suffix}</div>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1 text-sm md:text-base font-semibold text-slate-300 group-hover:text-white transition-colors">
                  <span>{stat.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Visit Counter Badge */}
        {visitCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex justify-center mt-12"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-slate-300 font-medium">
                사이트 방문: <span className="text-white font-bold">{visitCount.toLocaleString()}</span>
                <span className="text-slate-500 text-xs ml-1">(이 브라우저)</span>
              </span>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
