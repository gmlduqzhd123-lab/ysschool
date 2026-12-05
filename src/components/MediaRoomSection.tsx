'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { mediaData } from '../data/dummyData';
import Image from 'next/image';
import { Play, ExternalLink } from 'lucide-react';
import YouTubeLightboxModal, {
  extractYouTubeVideoId,
  type YouTubeLightboxVideo,
} from './YouTubeLightboxModal';

export default function MediaRoomSection() {
  const [activeVideo, setActiveVideo] = useState<YouTubeLightboxVideo | null>(null);

  return (
    <section id="media-room" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-navy/20 blur-[100px] -z-10 rounded-full mix-blend-screen" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-brand-sky/10 blur-[100px] -z-10 rounded-full mix-blend-screen" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold text-brand-orange uppercase tracking-wider mb-2">Media Room</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold mb-4">
            영상 갤러리
          </h3>
          <p className="max-w-2xl mx-auto text-lg text-slate-400 break-keep">
            글로 다 담지 못하는 생생한 아이들의 표정과, 교육 현장의 온기를 영상으로 전합니다.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mediaData.map((video, index) => {
            const videoId = extractYouTubeVideoId(video.url);
            return (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(index, 6) * 0.05 }}
                className="group hover:-translate-y-1.5 transition-all duration-300 rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (videoId) {
                      setActiveVideo({
                        videoId,
                        title: video.title,
                        url: video.url,
                      });
                    } else {
                      window.open(video.url, '_blank', 'noopener,noreferrer');
                    }
                  }}
                  className="block w-full text-left cursor-pointer"
                  aria-label={`${video.title} 바로 재생`}
                >
                  <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 shadow-lg ring-1 ring-white/10 group-hover:ring-brand-sky/50 transition-all duration-300 bg-slate-950">
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/35 group-hover:bg-black/15 transition-colors duration-300" />

                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-brand-orange/85 backdrop-blur-sm flex items-center justify-center text-white scale-90 group-hover:scale-105 transition-transform duration-300 shadow-xl shadow-brand-orange/30">
                        <Play className="w-6 h-6 ml-1 fill-current" />
                      </div>
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md px-2 py-1 text-xs font-medium rounded-md">
                      {video.duration}
                    </div>
                  </div>
                </button>

                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (videoId) {
                        setActiveVideo({
                          videoId,
                          title: video.title,
                          url: video.url,
                        });
                      } else {
                        window.open(video.url, '_blank', 'noopener,noreferrer');
                      }
                    }}
                    className="text-left cursor-pointer flex-1"
                  >
                    <h4 className="text-lg font-semibold group-hover:text-brand-sky transition-colors duration-200 line-clamp-2">
                      {video.title}
                    </h4>
                  </button>
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="YouTube 새 창으로 열기"
                    aria-label={`${video.title} YouTube 새 창으로 열기`}
                    className="mt-1 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* In-Page YouTube Lightbox */}
      <YouTubeLightboxModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
}
