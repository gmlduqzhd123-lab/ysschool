import type { Metadata } from 'next';
import { SITE_COUNTS } from '@/data/siteMeta';

const title = '에듀테크 쇼케이스';
const description = `교직·수업·여가를 아우르는 ${SITE_COUNTS.yscodeApps}종 개발 웹앱과 ${SITE_COUNTS.learningGames}종 교실 배움게임, AI 프롬프트 놀이터를 직접 체험해보세요.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title: `${title} | 엽쌤스쿨`,
    description,
    url: 'https://ysschool.vercel.app/showcase',
    type: 'website',
  },
  alternates: {
    canonical: '/showcase',
  },
};

export default function ShowcaseLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
