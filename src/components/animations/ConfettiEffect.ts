'use client';

/**
 * ConfettiEffect - 테마 전환 시 폭죽 효과
 * - OS '동작 줄이기(prefers-reduced-motion)' 설정을 존중합니다.
 * - canvas-confetti를 클릭 시 동적 import하여 초기 루트 번들 크기를 줄입니다.
 */

import { useCallback } from 'react';
import type { Options as ConfettiOptions } from 'canvas-confetti';

export async function fireConfetti() {
  if (typeof window === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

  try {
    const { default: confetti } = await import('canvas-confetti');
    const count = 150;
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 9999,
    };

    const fire = (particleRatio: number, opts: ConfettiOptions) => {
      confetti({
        ...defaults,
        particleCount: Math.floor(count * particleRatio),
        ...opts,
      });
    };

    // 왼쪽에서 발사
    fire(0.25, { spread: 26, startVelocity: 55, origin: { x: 0.2, y: 0.7 } });
    fire(0.2, { spread: 60, origin: { x: 0.2, y: 0.7 } });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8, origin: { x: 0.2, y: 0.7 } });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2, origin: { x: 0.2, y: 0.7 } });

    // 오른쪽에서 발사
    fire(0.25, { spread: 26, startVelocity: 55, origin: { x: 0.8, y: 0.7 } });
    fire(0.2, { spread: 60, origin: { x: 0.8, y: 0.7 } });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8, origin: { x: 0.8, y: 0.7 } });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2, origin: { x: 0.8, y: 0.7 } });
  } catch {
    // ignore dynamic import errors
  }
}

export function useConfetti() {
  return useCallback(() => {
    void fireConfetti();
  }, []);
}
