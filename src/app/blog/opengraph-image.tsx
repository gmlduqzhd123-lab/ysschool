import { renderOgImage } from '@/lib/og';
import { SITE_COUNTS } from '@/data/siteMeta';

export const alt = "교육 이야기·블로그 | 엽쌤스쿨";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: "교육 이야기·블로그",
    title: '교실 현장의 고민과 에듀테크 개발 기록',
    subtitle: `AI·독서인문 수업 실천기와 교육 칼럼 ${SITE_COUNTS.blogPosts}편`,
    path: "/blog",
    accent: "#fb923c",
  });
}
