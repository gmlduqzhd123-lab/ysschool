import type { Metadata } from 'next';
import { SITE_COUNTS } from '@/data/siteMeta';

const title = '에듀테크 나눔 서재';
const description = `바쁜 선생님들을 위한 AI 도구 실전 활용 노하우 ${SITE_COUNTS.libraryKnowhow}종(원클릭 복사 프롬프트 포함)과 교실 검증 추천 에듀테크 도구함 ${SITE_COUNTS.eduTools}종을 한곳에 모았습니다.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title: `${title} | 엽쌤스쿨`,
    description,
    url: 'https://ysschool.vercel.app/library',
    type: 'website',
  },
  alternates: {
    canonical: '/library',
  },
};

export default function LibraryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
