'use client';

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

const emptySubscribe = () => () => {};

let activeScrollLocks = 0;
let previousBodyOverflow: string | null = null;

// ── Focus management (shared by every portaled modal) ──
// The topmost active modal owns focus: Tab cycles inside it, everything else in <body> is `inert`,
// and focus returns to the element that opened it when it closes. Nested modals stack naturally.
const focusStack: HTMLElement[] = [];
const INERT_MARK = 'data-ys-inert';
const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'iframe',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]',
].join(',');

function getFocusable(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => el.getClientRects().length > 0,
  );
}

function syncInert() {
  const top = focusStack[focusStack.length - 1];
  for (const child of Array.from(document.body.children)) {
    if (!(child instanceof HTMLElement)) continue;
    const managed = child.hasAttribute(INERT_MARK);
    const shouldBeInert = Boolean(top) && child !== top && !child.contains(top);
    if (shouldBeInert) {
      if (!managed) {
        if (child.inert) continue; // already inert for another reason: leave it alone
        child.setAttribute(INERT_MARK, '');
      }
      child.inert = true;
    } else if (managed) {
      child.inert = false;
      child.removeAttribute(INERT_MARK);
    }
  }
}

/**
 * ModalPortal - 모달을 document.body 직속으로 포털 렌더링합니다.
 * 부모 섹션의 z-index / transform / backdrop-filter 스태킹 컨텍스트에 갇혀
 * 뒷 배경 섹션(StatsSection, Header 등)과 겹치는 현상을 원천 차단하며,
 * useSyncExternalStore로 SSR 하이드레이션 불일치를 방지합니다.
 *
 * lockScroll={true}를 전달하면 (1) 참조 카운팅 기반 배경 스크롤 잠금,
 * (2) 포커스 가두기(Tab 순환) · 배경 inert · 닫힐 때 여는 버튼으로 포커스 복귀가 함께 적용됩니다.
 * trapFocus로 포커스 관리만 따로 끄거나 켤 수 있습니다.
 */
export default function ModalPortal({
  children,
  lockScroll = false,
  trapFocus,
}: {
  children: ReactNode;
  lockScroll?: boolean;
  trapFocus?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const focusActive = isClient && (trapFocus ?? lockScroll);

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

  useEffect(() => {
    if (!focusActive) return;
    const container = containerRef.current;
    if (!container) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    focusStack.push(container);
    syncInert();

    // 모달이 그려진 다음 프레임에 초기 포커스 이동 (autoFocus 등으로 이미 안에 있으면 유지)
    const frame = requestAnimationFrame(() => {
      if (container.contains(document.activeElement)) return;
      const dialog = container.querySelector<HTMLElement>('[role="dialog"]');
      if (dialog) {
        if (!dialog.hasAttribute('tabindex')) dialog.setAttribute('tabindex', '-1');
        dialog.focus({ preventScroll: true });
        return;
      }
      getFocusable(container)[0]?.focus({ preventScroll: true });
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      if (focusStack[focusStack.length - 1] !== container) return;

      const focusable = getFocusable(container);
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;
      const outside = !container.contains(current);

      if (event.shiftKey && (current === first || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (current === last || outside)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown, true);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', handleKeyDown, true);
      const idx = focusStack.lastIndexOf(container);
      if (idx !== -1) focusStack.splice(idx, 1);
      syncInert();
      if (previouslyFocused && document.contains(previouslyFocused)) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [focusActive]);

  if (!isClient) return null;
  return createPortal(
    <div ref={containerRef} data-modal-root="" style={{ display: 'contents' }}>
      {children}
    </div>,
    document.body,
  );
}
