'use client';

/**
 * AccordionItem - 에듀테크 나눔 서재 실전 워크북 아코디언 항목
 * - 원클릭 프롬프트 복사 & ChatGPT/Gemini 바로 실행
 * - 섹션 자동 파싱(핵심 팁 카드 + 주의사항 콜아웃)
 * - 북마크(★), 개별 링크 공유(#knowhow-N), 연관 도구함 점프
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Copy,
  Check,
  ExternalLink,
  Star,
  Share2,
  Clock,
  Sparkles,
  AlertTriangle,
  Wrench,
} from 'lucide-react';
import type { LibraryItem } from '@/data/libraryData';

interface AccordionItemProps {
  item: LibraryItem;
  isOpen: boolean;
  onToggle: () => void;
  isBookmarked?: boolean;
  onToggleBookmark?: (id: number) => void;
  onOpenRelatedTool?: (toolId: string) => void;
}

interface ParsedSection {
  type: 'intro' | 'section' | 'warning';
  heading?: string;
  lines: string[];
}

function parseContentSections(content: string): ParsedSection[] {
  const blocks = content
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  return blocks.map((block, index) => {
    const rawLines = block
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const firstLine = rawLines[0] || '';

    if (firstLine.startsWith('⚠️')) {
      return {
        type: 'warning',
        heading: firstLine.replace(/^⚠️\s*/, ''),
        lines: rawLines.slice(1),
      };
    }

    if (/^(🎯|💡|🌟|📌|📋|🎵|🎨|📊)/.test(firstLine)) {
      return {
        type: 'section',
        heading: firstLine,
        lines: rawLines.slice(1),
      };
    }

    if (index === 0) {
      return { type: 'intro', lines: rawLines };
    }

    return { type: 'section', lines: rawLines };
  });
}

export default function AccordionItem({
  item,
  isOpen,
  onToggle,
  isBookmarked = false,
  onToggleBookmark,
  onOpenRelatedTool,
}: AccordionItemProps) {
  const [copiedPromptIdx, setCopiedPromptIdx] = useState<number | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);

  const sections = parseContentSections(item.content);

  const handleCopyPrompt = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPromptIdx(idx);
      setTimeout(() => setCopiedPromptIdx((cur) => (cur === idx ? null : cur)), 1800);
    } catch {
      // 클립보드 권한 불가 환경 폴백
    }
  };

  const handleShareLink = async () => {
    try {
      const shareUrl = `${window.location.origin}/library#knowhow-${item.id}`;
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 1800);
    } catch {
      // 무시
    }
  };

  const difficultyBadgeStyle =
    item.difficulty === '입문'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60'
      : 'bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60';

  return (
    <article
      id={`knowhow-${item.id}`}
      className={`scroll-mt-28 rounded-2xl border bg-white dark:bg-slate-800/90 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden ${
        isOpen
          ? 'border-violet-300 dark:border-violet-700/70 ring-1 ring-violet-500/15'
          : 'border-slate-200 dark:border-slate-700/90'
      }`}
    >
      {/* Header Row (중첩 버튼 없는 접근성 준수 구조) */}
      <div className="flex items-stretch">
        <button
          type="button"
          id={`knowhow-header-${item.id}`}
          aria-expanded={isOpen}
          aria-controls={`knowhow-panel-${item.id}`}
          onClick={onToggle}
          className="flex-1 min-w-0 flex items-start sm:items-center justify-between gap-3 sm:gap-4 p-4 sm:p-5 text-left cursor-pointer group hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors duration-200"
        >
          <div className="flex flex-col gap-2 flex-grow min-w-0">
            {/* 상단 메타 배지 행 */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 dark:bg-slate-700/70 dark:text-slate-300 whitespace-nowrap">
                {item.category}
              </span>
              <span
                className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full whitespace-nowrap ${item.toolColor}`}
              >
                {item.tool}
              </span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-md border whitespace-nowrap ${difficultyBadgeStyle}`}
              >
                {item.difficulty}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-50 dark:bg-slate-900/60 text-slate-500 dark:text-slate-400 border border-slate-200/80 dark:border-slate-700 whitespace-nowrap">
                <Clock className="w-2.5 h-2.5" />
                {item.timeRequired}
              </span>
              <span className="hidden sm:inline-flex text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-50 dark:bg-slate-900/60 text-slate-500 dark:text-slate-400 border border-slate-200/80 dark:border-slate-700 whitespace-nowrap">
                {item.costTag}
              </span>
              {item.prompts.length > 0 && (
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-violet-50 dark:bg-violet-950/50 text-violet-700 dark:text-violet-300 border border-violet-200/80 dark:border-violet-800/60 whitespace-nowrap">
                  <Sparkles className="w-2.5 h-2.5" />
                  프롬프트 {item.prompts.length}개
                </span>
              )}
            </div>

            {/* 제목 */}
            <span className="text-sm sm:text-base lg:text-[17px] font-extrabold text-slate-800 dark:text-white leading-snug group-hover:text-violet-700 dark:group-hover:text-violet-300 transition-colors break-keep">
              {item.title}
            </span>
          </div>

          {/* Chevron */}
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="flex-shrink-0 mt-1 sm:mt-0 p-1"
            aria-hidden="true"
          >
            <ChevronDown className="w-5 h-5 text-slate-400 dark:text-slate-500" />
          </motion.div>
        </button>

        {/* 북마크 토글 버튼 */}
        {onToggleBookmark && (
          <button
            type="button"
            onClick={() => onToggleBookmark(item.id)}
            aria-label={isBookmarked ? `${item.title} 북마크 해제` : `${item.title} 내 서재에 북마크`}
            aria-pressed={isBookmarked}
            title={isBookmarked ? '북마크 해제' : '내 서재에 저장'}
            className={`px-3 sm:px-4 border-l border-slate-100 dark:border-slate-700/70 flex items-center justify-center transition-colors cursor-pointer ${
              isBookmarked
                ? 'bg-amber-50/70 dark:bg-amber-950/30 text-amber-500 hover:bg-amber-100/70 dark:hover:bg-amber-950/50'
                : 'text-slate-300 dark:text-slate-600 hover:text-amber-500 hover:bg-slate-50 dark:hover:bg-slate-700/40'
            }`}
          >
            <Star className={`w-4 h-4 sm:w-5 sm:h-5 ${isBookmarked ? 'fill-amber-400 text-amber-500' : ''}`} />
          </button>
        )}
      </div>

      {/* Expanded Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`knowhow-panel-${item.id}`}
            role="region"
            aria-labelledby={`knowhow-header-${item.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 sm:px-6 pb-6 pt-0 space-y-5">
              {/* 상단 빠른 액션 바 */}
              <div className="border-t border-slate-100 dark:border-slate-700/80 pt-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={item.toolUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-violet-600 dark:hover:bg-violet-300 text-xs font-extrabold transition-colors shadow-xs"
                  >
                    <span>{item.toolSiteLabel || `${item.tool} 열기`}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  {item.relatedToolId && onOpenRelatedTool && (
                    <button
                      type="button"
                      onClick={() => onOpenRelatedTool(item.relatedToolId!)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/60 hover:bg-amber-100 dark:hover:bg-amber-950/70 text-xs font-extrabold transition-colors cursor-pointer"
                    >
                      <Wrench className="w-3.5 h-3.5" />
                      <span>도구함 카드 보기</span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleShareLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-700/70 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
                >
                  {copiedShare ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-600 dark:text-emerald-400">링크 복사됨</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>이 노하우 공유</span>
                    </>
                  )}
                </button>
              </div>

              {/* 원클릭 복사용 실전 프롬프트 워크벤치 */}
              {item.prompts.length > 0 && (
                <div className="rounded-2xl bg-violet-50/70 dark:bg-violet-950/25 border border-violet-200/80 dark:border-violet-800/50 p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-1.5 text-xs font-black text-violet-800 dark:text-violet-300">
                      <Sparkles className="w-4 h-4" />
                      <span>수업에 바로 복붙하는 실전 프롬프트</span>
                    </div>
                    <span className="text-[11px] font-medium text-violet-600/80 dark:text-violet-400/80">
                      복사 후 학년·단원명만 바꿔 사용하세요
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {item.prompts.map((p, idx) => {
                      const isCopied = copiedPromptIdx === idx;
                      return (
                        <div
                          key={idx}
                          className="rounded-xl bg-white dark:bg-slate-900/90 border border-violet-200/70 dark:border-slate-700 p-3.5 shadow-2xs"
                        >
                          <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                            <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200">
                              #{idx + 1} {p.label}
                            </span>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <button
                                type="button"
                                onClick={() => handleCopyPrompt(p.prompt, idx)}
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${
                                  isCopied
                                    ? 'bg-emerald-500 text-white'
                                    : 'bg-violet-600 hover:bg-violet-700 text-white'
                                }`}
                              >
                                {isCopied ? (
                                  <>
                                    <Check className="w-3 h-3" />
                                    <span>복사 완료!</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>프롬프트 복사</span>
                                  </>
                                )}
                              </button>
                              <a
                                href={`https://chatgpt.com/?q=${encodeURIComponent(p.prompt)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-300 text-[11px] font-bold border border-slate-200/80 dark:border-slate-700 transition-colors"
                                title="ChatGPT에 이 프롬프트로 바로 질문하기"
                              >
                                <span>ChatGPT</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                              <a
                                href="https://gemini.google.com/app"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => handleCopyPrompt(p.prompt, idx)}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-sky-950/40 text-slate-700 dark:text-slate-300 hover:text-sky-700 dark:hover:text-sky-300 text-[11px] font-bold border border-slate-200/80 dark:border-slate-700 transition-colors"
                                title="프롬프트를 자동 복사하고 Gemini 열기"
                              >
                                <span>Gemini</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            </div>
                          </div>
                          <p className="text-xs sm:text-[13px] leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line font-medium bg-slate-50/80 dark:bg-slate-950/50 rounded-lg p-2.5 border border-slate-100 dark:border-slate-800">
                            “{p.prompt}”
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 구조화된 본문 렌더링 */}
              <div className="space-y-3.5">
                {sections.map((sec, idx) => {
                  if (sec.type === 'intro') {
                    return (
                      <p
                        key={idx}
                        className="text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-200 font-medium break-keep"
                      >
                        {sec.lines.join(' ')}
                      </p>
                    );
                  }

                  if (sec.type === 'warning') {
                    return (
                      <div
                        key={idx}
                        className="rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/90 dark:border-amber-800/60 p-4"
                      >
                        <div className="flex items-center gap-2 text-xs sm:text-sm font-black text-amber-800 dark:text-amber-300 mb-2">
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                          <span>{sec.heading || '주의사항'}</span>
                        </div>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-amber-900/90 dark:text-amber-200/90 leading-relaxed">
                          {sec.lines.map((line, lineIdx) => (
                            <li key={lineIdx} className="flex items-start gap-2 break-keep">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                              <span>{line.replace(/^[•\-]\s*/, '')}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={idx}
                      className="rounded-xl bg-slate-50/80 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-700/70 p-4"
                    >
                      {sec.heading && (
                        <h4 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white mb-2">
                          {sec.heading}
                        </h4>
                      )}
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {sec.lines.map((line, lineIdx) => (
                          <li key={lineIdx} className="flex items-start gap-2 break-keep">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-400 dark:bg-violet-500 shrink-0" />
                            <span>{line.replace(/^[•\-]\s*/, '')}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
