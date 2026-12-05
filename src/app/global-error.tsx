'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Global error boundary:', error);
  }, [error]);

  return (
    <html lang="ko">
      <body className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center px-4">
        <div className="max-w-md w-full rounded-3xl bg-white border border-slate-200 p-8 text-center shadow-xl">
          <p className="text-5xl mb-4" aria-hidden="true">
            🛠️
          </p>
          <h1 className="text-2xl font-extrabold text-slate-900 mb-3">
            화면을 불러오는 중 오류가 발생했어요
          </h1>
          <p className="text-sm text-slate-600 mb-6 leading-relaxed">
            네트워크 상태나 일시적 오류일 수 있습니다. 아래 버튼으로 다시 시도하거나 홈으로 이동해 주세요.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold px-5 py-2.5 text-sm cursor-pointer"
            >
              다시 시도
            </button>
            <Link
              href="/"
              className="rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-5 py-2.5 text-sm"
            >
              엽쌤스쿨 홈으로
            </Link>
          </div>
          {error.digest && (
            <p className="mt-5 text-xs text-slate-400">오류 코드: {error.digest}</p>
          )}
        </div>
      </body>
    </html>
  );
}
