import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '아침 맞이 교실 데스크',
  description:
    '전자칠판에 바로 띄우는 무광고·무설치 교실 데스크. 실시간 대형 시계, 자습 타이머, NEIS 학교 급식 식단, 힐링 BGM과 학생 추첨기를 제공합니다.',
};

export default function MorningLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
