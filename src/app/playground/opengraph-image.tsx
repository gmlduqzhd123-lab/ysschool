import { renderOgImage } from '@/lib/og';

export const alt = "AI 프롬프트 놀이터 | 엽쌤스쿨";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: "AI 프롬프트 놀이터",
    title: 'AI에게 똑똑하게 질문하는 법',
    subtitle: '6단계 미션 · 자유 샌드박스 · AI 마스터 수료증 발급',
    path: "/playground",
    accent: "#22d3ee",
  });
}
