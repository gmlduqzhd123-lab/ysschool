import { renderOgImage } from '@/lib/og';
import { SITE_COUNTS } from '@/data/siteMeta';

export const alt = "사이트맵 허브 | 엽쌤스쿨";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: "사이트맵 허브",
    title: '엽쌤스쿨 전체 메뉴 한눈에 보기',
    subtitle: `웹앱 ${SITE_COUNTS.yscodeApps}종 · 배움게임 ${SITE_COUNTS.learningGames}종 · 연수 자료 ${SITE_COUNTS.trainingMaterials}종 · 블로그 ${SITE_COUNTS.blogPosts}편`,
    path: "/sitemap-hub",
    accent: "#38bdf8",
  });
}
