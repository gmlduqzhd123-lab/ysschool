'use client';

import { useEffect, useSyncExternalStore, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

const emptySubscribe = () => () => {};

let activeScrollLocks = 0;
let previousBodyOverflow: string | null = null;

/**
 * ModalPortal - 모달을 document.body 직속으로 포털 렌더링합니다.
 * 부모 섹션의 z-index / transform / backdrop-filter 스태킹 컨텍스트에 갇혀
 * 뒷 배경 섹션(StatsSection, Header 등)과 겹치는 현상을 원천 차단하며,
 * useSyncExternalStore로 SSR 하이드레이션 불일치를 방지합니다.
 *
 * lockScroll={true}를 전달하면 중첩 모달에서도 안전하게 참조 카운팅 기반으로
 * 배경 스크롤을 잠그고, 마지막 모달이 닫힐 때만 원래 overflow 값을 복원합니다.
 */
export default function ModalPortal({
  children,
  lockScroll = false,
}: {
  children: ReactNode;
  lockScroll?: boolean;
}) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!isClient || !lockScroll) return;

    if (activeScrollLocks === 0) {
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    activeScrollLocks += 1;

    return () => {
      activeScrollLocks = Math.max(0, activeScrollLocks - 1);
      if (activeScrollLocks === 0) {
        document.body.style.overflow = previousBodyOverflow ?? '';
        previousBodyOverflow = null;
      }
    };
  }, [isClient, lockScroll]);

  if (!isClient) return null;
  return createPortal(children, document.body);
}
