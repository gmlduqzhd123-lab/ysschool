import { renderOgImage } from '@/lib/og';

export const alt = "2026 학교교육과정 설계의 모든 것 | 엽쌤스쿨";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: "2026 학교교육과정",
    title: '학교교육과정 설계의 모든 것',
    subtitle: '비전 수립 · 교육공동체 설문 · 시수 편제표 · 새학년 집중준비기간',
    path: "/training/school-curriculum-2026",
    accent: "#60a5fa",
  });
}
