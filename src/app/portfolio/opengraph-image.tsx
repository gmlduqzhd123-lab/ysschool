import { renderOgImage } from '@/lib/og';
import { SITE_COUNTS } from '@/data/siteMeta';

export const alt = "프로필 & 발자취 | 엽쌤스쿨";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: "프로필 & 발자취",
    title: '초등교사 · 에듀테크 크리에이터 김희엽',
    subtitle: `INAI 국제 AI 어워즈 은상 · 수업혁신 전국 2등급 · 출간 도서 ${SITE_COUNTS.publications}권`,
    path: "/portfolio",
    accent: "#fbbf24",
  });
}
