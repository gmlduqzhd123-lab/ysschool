import { renderOgImage } from '@/lib/og';

export const alt = "2026 학생 성장을 위한 수업-평가-기록 | 엽쌤스쿨";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: "2026 연수자료",
    title: '학생 성장을 위한 수업-평가-기록',
    subtitle: '개념기반 탐구 · PBL · AI 활용 국어·독서 · 학생 작가 프로젝트',
    path: "/training/student-growth-2026",
    accent: "#a78bfa",
  });
}
