import { renderOgImage } from '@/lib/og';
import { SITE_COUNTS } from '@/data/siteMeta';

export const alt = "엽쌤 제작 수업 자료실 | 엽쌤스쿨";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: "엽쌤 제작 수업 자료",
    title: `교실에서 검증한 수업 자료 ${SITE_COUNTS.teachingMaterials}종`,
    subtitle: '국어·독서 · 인문·토론 · 에듀테크·AI · 발명영재 지도안과 HWP 활동지',
    path: "/materials",
    accent: "#38bdf8",
  });
}
