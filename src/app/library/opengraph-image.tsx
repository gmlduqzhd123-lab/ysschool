import { renderOgImage } from '@/lib/og';
import { SITE_COUNTS } from '@/data/siteMeta';

export const alt = "에듀테크 나눔 서재 | 엽쌤스쿨";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: "에듀테크 나눔 서재",
    title: '바로 복사해 쓰는 AI 수업 노하우',
    subtitle: `AI 실전 노하우 ${SITE_COUNTS.libraryKnowhow}종 · 교실 추천 에듀테크 도구 ${SITE_COUNTS.eduTools}종`,
    path: "/library",
    accent: "#818cf8",
  });
}
