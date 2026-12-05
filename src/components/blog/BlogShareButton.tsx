'use client';

import { useState, useRef, useEffect } from 'react';
import { Share2, Check, Printer } from 'lucide-react';

export default function BlogShareButton() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyUrl = async () => {
    try {
      const url = window.location.href;
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const input = document.createElement('input');
        input.value = url;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="inline-flex items-center gap-1.5">
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
        aria-label="현재 글 인쇄 또는 PDF 저장"
        title="인쇄 / PDF 저장"
      >
        <Printer className="w-3.5 h-3.5" aria-hidden="true" />
        <span>인쇄·PDF</span>
      </button>
      <button
        type="button"
        onClick={handleCopyUrl}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
        aria-label="현재 글 주소 복사"
        title="글 주소 복사"
      >
        {copied ? (
          <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
        ) : (
          <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
        )}
        <span>{copied ? '링크 복사됨' : '링크 공유'}</span>
      </button>
    </div>
  );
}
