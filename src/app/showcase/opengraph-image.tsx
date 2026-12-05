import { renderOgImage } from '@/lib/og';
import { SITE_COUNTS } from '@/data/siteMeta';

export const alt = "에듀테크 쇼케이스 | 엽쌤스쿨";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: "에듀테크 쇼케이스",
    title: `엽쌤 개발 웹앱 ${SITE_COUNTS.yscodeApps}종 & ${SITE_COUNTS.learningGames}종 배움게임`,
    subtitle: '설치 없이 바로 쓰는 교실 웹앱 · 학생 PIN 입장 배움게임 · AI 프롬프트 놀이터',
    path: "/showcase",
    accent: "#a78bfa",
  });
}
