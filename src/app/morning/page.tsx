import ClassroomMorningDesk from '@/components/ClassroomMorningDesk';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '아침 맞이 교실 데스크 (전자칠판 전용)',
  description:
    '초등 교실 전자칠판 전용 무설치·무광고 아침 데스크. 실시간 대형 시계, 아침 자습·독서 타이머, NEIS 학교 급식 식단, 칠판 알림판, Web Audio 힐링 BGM, 학생 번호 추첨기를 무료로 이용하세요.',
  openGraph: {
    title: '아침 맞이 교실 데스크 (전자칠판 전용) | 엽쌤스쿨',
    description:
      '출근 후 3초 만에 띄우는 전자칠판 시작 화면 — 대형 시계, NEIS 급식, 자습 타이머, 칠판 알림판, 힐링 BGM, 발표자 뽑기',
    url: 'https://ysschool.vercel.app/morning',
    type: 'website',
  },
  alternates: {
    canonical: '/morning',
  },
};

export default function MorningDeskPage() {
  return <ClassroomMorningDesk />;
}
