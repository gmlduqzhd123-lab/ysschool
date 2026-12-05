'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Play,
  QrCode,
  X,
  Sunrise,
  Timer,
  Dices,
  Trophy,
  PenTool,
  ArrowRight,
  Copy,
  Check,
} from 'lucide-react';
import { miniAppsData, type MiniApp, type MiniAppUsageTag } from '@/data/showcaseData';
import ModalPortal from '@/components/ModalPortal';

interface MiniAppsGridProps {
  onPreview: (app: { url: string; title: string }) => void;
}

const USAGE_BADGE_STYLES: Record<MiniAppUsageTag, string> = {
  '교과 학습': 'bg-emerald-500/90 text-white',
  '교실 놀이': 'bg-amber-500/90 text-white',
  '쉬는 시간': 'bg-indigo-500/90 text-white',
};

const HUD_TOOLS: Array<{
  tab: 'timer' | 'picker' | 'scoreboard' | 'canvas';
  label: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}> = [
  { tab: 'timer', label: '수업 타이머', sub: '전자칠판 카운트다운', icon: Timer, color: 'text-sky-500 bg-sky-500/10' },
  { tab: 'picker', label: '발표자 뽑기', sub: '번호·모둠·이름 추첨', icon: Dices, color: 'text-amber-500 bg-amber-500/10' },
  { tab: 'scoreboard', label: '모둠 점수판', sub: '실시간 팀 대항 점수', icon: Trophy, color: 'text-orange-500 bg-orange-500/10' },
  { tab: 'canvas', label: '퀵 판서 칠판', sub: '터치펜 즉시 필기', icon: PenTool, color: 'text-emerald-500 bg-emerald-500/10' },
];

export default function MiniAppsGrid({ onPreview }: MiniAppsGridProps) {
  const [qrApp, setQrApp] = useState<MiniApp | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedUrl, setCopiedUrl] = useState(false);

  const openHudTab = (tab: 'timer' | 'picker' | 'scoreboard' | 'canvas') => {
    window.dispatchEvent(new CustomEvent('open-classroom-hud', { detail: { tab } }));
  };

  useEffect(() => {
    if (!qrApp) return;
    let cancelled = false;
    const fullUrl = `${window.location.origin}${qrApp.appUrl.split('?')[0]}`;

    import('qrcode')
      .then((QRCode) =>
        QRCode.toDataURL(fullUrl, {
          width: 320,
          margin: 2,
          color: { dark: '#0f172a', light: '#ffffff' },
        })
      )
      .then((dataUrl) => {
        if (!cancelled) setQrDataUrl(dataUrl);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQrApp(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      cancelled = true;
      window.removeEventListener('keydown', handleEsc);
    };
  }, [qrApp]);

  const handleCopyQrUrl = async () => {
    if (!qrApp) return;
    const fullUrl = `${window.location.origin}${qrApp.appUrl.split('?')[0]}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-10">
      {/* 핵심 교실 도구 퀵 런처 (아침 데스크 + 교실 HUD 4종 통합) */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-brand-navy to-slate-900 p-6 sm:p-8 text-white shadow-xl border border-slate-800">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-400/20 text-sky-300 text-xs font-extrabold mb-2">
              전자칠판 즉시 실행
            </span>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight">
              교실 핵심 스마트 도구 런처
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 break-keep">
              아침 맞이 전자칠판 데스크와 수업용 HUD 4종(타이머·뽑기·점수판·판서)을 여기서 바로 띄우세요.
            </p>
          </div>

          <Link
            href="/morning"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 font-extrabold text-sm shadow-lg transition-all shrink-0"
          >
            <Sunrise className="w-4 h-4" />
            <span>아침 맞이 교실 데스크 열기</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {HUD_TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.tab}
                type="button"
                onClick={() => openHudTab(tool.tab)}
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 hover:border-sky-400/50 text-left transition-all cursor-pointer group"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${tool.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-extrabold text-sm text-white group-hover:text-sky-300 transition-colors truncate">
                    {tool.label}
                  </p>
                  <p className="text-[11px] text-slate-300 truncate">{tool.sub}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 오리지널 교실 미니 웹앱 5종 */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-5 px-1">
          <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
            오리지널 교실 미니 웹앱 ({miniAppsData.length}종)
          </h3>
          <span className="text-xs text-slate-400">QR 스캔으로 학생 태블릿에 바로 공유</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {miniAppsData.map((app, i) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.06, 0.25), duration: 0.35 }}
              className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 border border-slate-100 dark:border-slate-700 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={app.thumbnail}
                    alt={app.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                  <span
                    className={`absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-xs font-extrabold shadow-md ${USAGE_BADGE_STYLES[app.usageTag]}`}
                  >
                    {app.usageTag}
                  </span>
                  <div className="absolute bottom-3.5 left-3.5 flex gap-1.5 flex-wrap">
                    {app.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="bg-white/20 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 pb-4">
                  <h4 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">
                    {app.title}
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 mb-4 text-sm leading-relaxed break-keep">
                    {app.description}
                  </p>
                  <div className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70 text-xs text-slate-600 dark:text-slate-300 leading-relaxed break-keep">
                    <span className="font-extrabold text-brand-navy dark:text-brand-sky mr-1">💡 활용 팁:</span>
                    {app.classroomTip}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onPreview({ url: app.appUrl, title: app.title })}
                  className="flex-1 flex items-center justify-center gap-2 bg-brand-navy hover:bg-brand-sky text-white font-bold text-sm px-4 py-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>체험하기</span>
                </button>
                <a
                  href={app.appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-bold text-sm px-4 py-3 rounded-xl transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>새 창</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setQrDataUrl('');
                    setCopiedUrl(false);
                    setQrApp(app);
                  }}
                  className="p-3 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer"
                  title="학생 태블릿용 QR 코드 공유"
                  aria-label={`${app.title} QR 코드 보기`}
                >
                  <QrCode className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 미니 웹앱 QR 코드 공유 모달 */}
      {qrApp && (
        <ModalPortal lockScroll>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${qrApp.title} QR 코드`}
            onClick={() => setQrApp(null)}
            className="fixed inset-0 z-[240] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl p-6 text-center shadow-2xl border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-extrabold">
                학생 태블릿 QR 접속
              </span>
              <button
                type="button"
                onClick={() => setQrApp(null)}
                aria-label="QR 모달 닫기"
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <h4 className="text-lg font-black text-slate-900 dark:text-white mb-1">{qrApp.title}</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              카메라로 스캔하면 별도 로그인 없이 바로 실행됩니다.
            </p>
            <div className="mx-auto w-60 h-60 rounded-2xl bg-white p-3 border border-slate-200 flex items-center justify-center mb-4">
              {qrDataUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={qrDataUrl} alt={`${qrApp.title} QR 코드`} className="w-full h-full object-contain" />
              ) : (
                <span className="text-xs text-slate-400 font-semibold">QR 생성 중...</span>
              )}
            </div>
            <button
              type="button"
              onClick={handleCopyQrUrl}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-brand-navy hover:bg-brand-sky text-white font-bold text-sm transition-colors cursor-pointer"
            >
              {copiedUrl ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedUrl ? '주소 복사 완료!' : '링크 주소 복사하기'}</span>
            </button>
          </div>
          </div>
        </ModalPortal>
      )}
    </div>
  );
}
