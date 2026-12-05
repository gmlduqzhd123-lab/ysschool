import type { Metadata } from 'next';
import { libraryData } from '@/data/libraryData';
import { eduToolsList } from '@/data/eduToolsData';

export const metadata: Metadata = {
  title: '에듀테크 나눔 서재',
  description: `바쁜 선생님들을 위한 AI 도구 실전 활용 노하우 ${libraryData.length}종(원클릭 복사 프롬프트 포함)과 교실 검증 추천 에듀테크 도구함 ${eduToolsList.length}종을 한곳에 모았습니다.`,
  alternates: {
    canonical: '/library',
  },
};

export default function LibraryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
