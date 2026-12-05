import type { Metadata } from 'next';
import { SITE_COUNTS } from '@/data/siteMeta';

const title = '사이트맵 허브';
const description = `엽쌤스쿨의 모든 콘텐츠를 한눈에 탐색하세요. ${SITE_COUNTS.learningGames}종 배움게임, ${SITE_COUNTS.yscodeApps}종 개발 웹앱, 수업 자료 ${SITE_COUNTS.teachingMaterials}종, 연수 강의안 ${SITE_COUNTS.trainingMaterials}종, 블로그 ${SITE_COUNTS.blogPosts}편을 시각적으로 안내합니다.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title: `${title} | 엽쌤스쿨`,
    description,
    url: 'https://ysschool.vercel.app/sitemap-hub',
    type: 'website',
  },
  alternates: {
    canonical: '/sitemap-hub',
  },
};

export default function SitemapHubLayout({ children }: { children: React.ReactNode }) {
  return children;
}
