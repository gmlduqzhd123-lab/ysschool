import { renderOgImage } from '@/lib/og';

export const alt = "2026 AI 활용 수업 설계 역량강화 직무연수 | 엽쌤스쿨";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: "2026 직무연수",
    title: 'AI 활용 수업 설계 역량강화',
    subtitle: 'Padlet · Padlet TA · Canva 수업 레시피와 통합 교안',
    path: "/training/ai-lesson-design-2026",
    accent: "#34d399",
  });
}
