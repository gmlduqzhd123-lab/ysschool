'use client';

import { useSyncExternalStore, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

const emptySubscribe = () => () => {};

/**
 * ModalPortal - 모달을 document.body 직속으로 포털 렌더링합니다.
 * 부모 섹션의 z-index / transform / backdrop-filter 스태킹 컨텍스트에 갇혀
 * 뒷 배경 섹션(StatsSection, Header 등)과 겹치는 현상을 원천 차단하며,
 * useSyncExternalStore로 SSR 하이드레이션 불일치를 방지합니다.
 */
export default function ModalPortal({ children }: { children: ReactNode }) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  if (!isClient) return null;
  return createPortal(children, document.body);
}
