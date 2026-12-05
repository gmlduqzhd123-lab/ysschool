'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { acappellaData } from '../data/cvData';
import { Music, Play, Film, Zap, ExternalLink, Calendar, MapPin } from 'lucide-react';
import Image from 'next/image';
import YouTubeLightboxModal, {
  extractYouTubeVideoId,
  type YouTubeLightboxVideo,
} from './YouTubeLightboxModal';
import { SITE_COUNTS } from '@/data/siteMeta';

type VideoFilter = 'all' | 'shorts' | 'stage';

export default function AcappellaSection() {
  const [filter, setFilter] = useState<VideoFilter>('all');
  const [activeVideo, setActiveVideo] = useState<YouTubeLightboxVideo | null>(null);

  const counts = useMemo(
    () => ({
      all: acappellaData.length,
      shorts: acappellaData.filter((v) => v.type === 'shorts').length,
      stage: acappellaData.filter((v) => v.type === 'stage').length,
    }),
    []
  );

  const filteredVideos = useMemo(() => {
    if (filter === 'all') return acappellaData;
    return acappellaData.filter((v) => v.type === filter);
  }, [filter]);

  return (
    <section id="acappella" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl">
              <Music className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
            </div>
          </div>
          <h2 className="text-sm font-bold text-brand-orange uppercase tracking-wider mb-2">A Cappella</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            아카펠라 활동
          </h3>
          <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-300 break-keep mb-6">
            목소리만으로 빚어내는 아름다운 하모니. 2024 대한민국글로컬박람회·여수 문화의 달·전남초등교원음악제 등 {SITE_COUNTS.acappellaStages}회 이상의 무대에서 교학상장의 마음을 노래했습니다.
          </p>

          {/* YouTube Channel Quick Links */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <a
              href="https://www.youtube.com/@acaraca_a"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold shadow-sm transition-colors"
            >
              <Zap className="w-4 h-4" />
              <span>아카라카 쇼츠 채널 (@acaraca_a)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.youtube.com/@acappellaakaraka"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-bold border border-slate-200 dark:border-slate-700 transition-colors"
            >
              <Film className="w-4 h-4 text-indigo-500" />
              <span>공연 풀영상 채널 (@acappellaakaraka)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2">
            {(
              [
                { id: 'all' as VideoFilter, label: '전체 영상', count: counts.all, icon: Music },
                { id: 'shorts' as VideoFilter, label: '쇼츠 라이브 (@acaraca_a)', count: counts.shorts, icon: Zap },
                { id: 'stage' as VideoFilter, label: '공연 풀영상', count: counts.stage, icon: Film },
              ]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-brand-navy dark:bg-brand-sky text-white dark:text-slate-900 shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-full ${
                    filter === tab.id
                      ? 'bg-white/20 dark:bg-slate-900/20 text-current'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredVideos.map((video, index) => {
              const videoId = extractYouTubeVideoId(video.url);
              const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
              const isShorts = video.type === 'shorts';

              return (
                <motion.div
                  key={video.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: Math.min(index, 8) * 0.03 }}
                  className="group relative flex flex-col rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700/60"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveVideo({
                        videoId,
                        title: video.title,
                        url: video.url,
                        subtitle: video.venue,
                        isShorts,
                      })
                    }
                    aria-label={`${video.title} 바로 재생`}
                    className="block relative aspect-video overflow-hidden w-full bg-slate-900 text-left cursor-pointer"
                  >
                    <Image
                      src={thumbnailUrl}
                      alt={video.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-brand-orange/85 backdrop-blur-sm flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-xl shadow-brand-orange/30">
                        <Play className="w-6 h-6 text-white ml-1 fill-current" />
                      </div>
                    </div>

                    {/* Top badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold backdrop-blur-md shadow-sm ${
                          isShorts ? 'bg-rose-600/90 text-white' : 'bg-indigo-600/90 text-white'
                        }`}
                      >
                        {isShorts ? (
                          <>
                            <Zap className="w-3 h-3" />
                            <span>Shorts</span>
                          </>
                        ) : (
                          <>
                            <Film className="w-3 h-3" />
                            <span>공연 풀영상</span>
                          </>
                        )}
                      </span>
                      {video.isNew && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-400 text-slate-950 shadow-sm">
                          NEW
                        </span>
                      )}
                    </div>

                    {video.date && (
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/70 text-white text-[11px] font-semibold backdrop-blur-sm">
                        <Calendar className="w-3 h-3" />
                        <span>{video.date}</span>
                      </span>
                    )}
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveVideo({
                          videoId,
                          title: video.title,
                          url: video.url,
                          subtitle: video.venue,
                          isShorts,
                        })
                      }
                      className="text-left cursor-pointer"
                    >
                      <h4 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {video.title}
                      </h4>
                    </button>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      {video.venue ? (
                        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 min-w-0">
                          <MapPin className="w-3.5 h-3.5 shrink-0 text-indigo-400" />
                          <span className="truncate">{video.venue}</span>
                        </p>
                      ) : (
                        <span />
                      )}
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="YouTube 새 창으로 열기"
                        aria-label={`${video.title} YouTube 새 창으로 열기`}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-rose-500 transition-colors shrink-0"
                      >
                        <span>YouTube</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* In-Page YouTube Lightbox */}
      <YouTubeLightboxModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
}
