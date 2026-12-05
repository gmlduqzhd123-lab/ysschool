import { renderOgImage } from '@/lib/og';
import { SITE_COUNTS } from '@/data/siteMeta';

export const alt = "연수 강의안·자료실 | 엽쌤스쿨";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: "연수 강의안·자료실",
    title: `교사 연수 자료 ${SITE_COUNTS.trainingMaterials}종 통합 아카이브`,
    subtitle: 'AI·디지털 선도 · 독서인문 · 학교교육과정 연수 강의안과 실전 서식',
    path: "/training",
    accent: "#60a5fa",
  });
}
