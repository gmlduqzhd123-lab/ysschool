import { renderOgImage } from '@/lib/og';

export const alt = "아침 맞이 교실 데스크 | 엽쌤스쿨";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: "전자칠판 전용 · 무광고",
    title: '아침 맞이 교실 데스크',
    subtitle: '대형 시계 · NEIS 급식 · 자습 타이머 · 칠판 알림판 · 힐링 BGM',
    path: "/morning",
    accent: "#34d399",
  });
}
