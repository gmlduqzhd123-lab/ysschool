'use client';

import { useEffect, useState, type ReactNode } from 'react';

type YSInstallApi = { open: () => void; installed: () => boolean };

// 📲 앱 설치 버튼: 앱으로 열린 상태가 아니면 언제나 보인다.
// 누르면 크롬·엣지·삼성 인터넷은 설치 창을 바로 띄우고, 아이폰·카카오톡 등은 설치 방법을 안내한다 (public/ys-install.js).
export default function InstallAppButton({
  className,
  label = '📲 앱 설치',
}: {
  className?: string;
  label?: ReactNode;
}) {
  const [installed, setInstalled] = useState(false);
  const [fallbackHint, setFallbackHint] = useState(false);

  useEffect(() => {
    const check = () =>
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    const raf = requestAnimationFrame(() => setInstalled(check()));
    const onInstalled = () => setInstalled(true);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (installed) return null;

  const install = () => {
    const ys = (window as Window & { YSInstall?: YSInstallApi }).YSInstall;
    if (ys) {
      ys.open();
    } else {
      setFallbackHint(true);
      setTimeout(() => setFallbackHint(false), 4500);
    }
  };

  return (
    <span className="relative inline-flex items-center">
      <button
        type="button"
        onClick={install}
        className={className}
        aria-label="앱 설치"
      >
        {label}
      </button>
      {fallbackHint && (
        <span
          role="status"
          aria-live="polite"
          onClick={() => setFallbackHint(false)}
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-[11px] font-bold whitespace-nowrap shadow-xl border border-slate-700 z-50 cursor-pointer"
        >
          브라우저 메뉴에서 &quot;앱 설치&quot; 또는 &quot;홈 화면에 추가&quot;를 선택하세요
        </span>
      )}
    </span>
  );
}
