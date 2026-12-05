'use client';

import { motion } from 'framer-motion';
import { eduResourcesData } from '../data/dummyData';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';

export default function EduArchiveSection() {
  return (
    <section id="edu-archive" className="py-24 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold text-brand-orange uppercase tracking-wider mb-2">Edu Archive</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            교육 자료실
          </h3>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-300 break-keep">
            교실의 울타리를 넘어, 아이들의 가능성을 틔우기 위해 연구하고 치열하게 고민했던 교육 자료들을 나눕니다.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {eduResourcesData.map((resource, index) => {
            const isExternal = /^https?:\/\//i.test(resource.link);
            return (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(index, 5) * 0.05 }}
                className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group border border-slate-100 dark:border-slate-800 flex flex-col h-full"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-800">
                  <Image
                    src={resource.thumbnail}
                    alt={resource.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover w-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                  {resource.badge && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/75 text-white text-[11px] font-bold tracking-tight backdrop-blur-md border border-white/15 shadow-sm">
                      {resource.badge}
                    </span>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {resource.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-brand-sky/10 text-brand-sky dark:text-brand-sky text-xs font-semibold rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2">
                    {resource.title}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 line-clamp-3 flex-grow break-keep">
                    {resource.description}
                  </p>

                  {isExternal ? (
                    <a
                      href={resource.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-slate-100 hover:bg-brand-navy hover:text-white dark:bg-slate-800 dark:hover:bg-brand-sky dark:hover:text-slate-950 text-slate-700 dark:text-slate-300 rounded-xl transition-colors duration-300 font-semibold text-sm mt-auto"
                    >
                      <span>새 창에서 보기</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : (
                    <Link
                      href={resource.link}
                      className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-brand-navy/10 hover:bg-brand-navy hover:text-white dark:bg-brand-sky/15 dark:hover:bg-brand-sky dark:hover:text-slate-950 text-brand-navy dark:text-brand-sky rounded-xl transition-colors duration-300 font-semibold text-sm mt-auto"
                    >
                      <span>허브 바로가기</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
