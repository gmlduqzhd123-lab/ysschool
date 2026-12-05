'use client';

import { motion } from 'framer-motion';
import { pressData } from '../data/dummyData';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';

export default function PressRoomSection() {
  return (
    <section id="press-room" className="py-24 bg-white dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold text-brand-orange uppercase tracking-wider mb-2">Press & News</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            언론 보도 및 기사
          </h3>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-300 break-keep">
            묵묵히 걸어온 교육적 실천들이 세상과 닿았던 의미 있는 순간들을 기록합니다.
          </p>
        </motion.div>

        <div className="space-y-16 lg:space-y-24">
          {pressData.map((app, index) => {
            const isEven = index % 2 === 0;
            return (
              <div key={app.id} className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-10 lg:gap-16 items-center p-6 sm:p-8 rounded-3xl hover:-translate-y-1 hover:shadow-xl transition-all duration-300 bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-700`}>
                
                {/* Mockup Display */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.05 }}
                  className="w-full lg:w-1/2 relative"
                >
                  <div className="relative w-full aspect-[16/10] bg-slate-200 dark:bg-slate-700 rounded-xl lg:rounded-2xl border-[8px] lg:border-[12px] border-slate-800 dark:border-slate-900 shadow-2xl overflow-hidden">
                    {/* Mockup Screen */}
                    <div
                      className={`absolute inset-0 overflow-hidden ${
                        app.imageFit === 'contain' ? 'bg-white' : 'bg-slate-900'
                      }`}
                    >
                      <Image
                        src={app.image}
                        alt={app.title}
                        fill
                        sizes="(max-width: 1024px) 92vw, 48vw"
                        className={`${
                          app.imageFit === 'contain'
                            ? 'object-contain p-4'
                            : 'object-cover object-top'
                        } hover:scale-[1.02] transition-transform duration-1000 ease-in-out`}
                      />
                    </div>
                  </div>
                  {/* Decorative element behind mockup */}
                  <div className={`absolute -inset-4 bg-gradient-to-r from-brand-sky/30 to-brand-navy/30 blur-2xl -z-10 rounded-[3rem] ${isEven ? '-rotate-3' : 'rotate-3'}`}></div>
                </motion.div>

                {/* App Info */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: Math.min(index, 5) * 0.05 + 0.05 }}
                  className="w-full lg:w-1/2 flex flex-col justify-center"
                >
                  {(app.source || app.date) && (
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      {app.source && (
                        <span className="px-3 py-1 rounded-full bg-brand-sky/10 text-brand-navy dark:text-brand-sky text-xs font-extrabold border border-brand-sky/25">
                          {app.source}
                        </span>
                      )}
                      {app.date && (
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                          {app.date}
                        </span>
                      )}
                    </div>
                  )}

                  <h4 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-4 leading-snug break-keep">
                    {app.title}
                  </h4>
                  <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed whitespace-pre-line break-keep">
                    {app.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-7">
                    {app.techStack.map((tech) => (
                      <span key={tech} className="px-4 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-sm font-semibold rounded-full border border-slate-200 dark:border-slate-600 shadow-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={app.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-brand-navy hover:bg-brand-sky text-white rounded-full font-semibold transition-colors duration-300 shadow-md hover:shadow-lg w-max"
                    >
                      기사 원문 보기
                      <ExternalLink className="w-4 h-4" />
                    </a>

                    {app.relatedLinks?.map((rel) => (
                      <a
                        key={rel.url}
                        href={rel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 rounded-full text-xs sm:text-sm font-bold transition-colors shadow-xs"
                      >
                        <span>{rel.label}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ))}
                  </div>
                </motion.div>
                
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
