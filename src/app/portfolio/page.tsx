import type { Metadata } from 'next';
import Header from '@/components/Header';
import InteractiveTimeline from '@/components/InteractiveTimeline';
import CVSection from '@/components/CVSection';
import ArchiveTabs from '@/components/ArchiveTabs';
import QuizGame from '@/components/QuizGame';
import Footer from '@/components/Footer';
import { SITE_COUNTS } from '@/data/siteMeta';

export const metadata: Metadata = {
  title: '프로필 & 발자취',
  description: `INAI 국제 AI 어워즈 은상, 수업혁신사례연구대회 전국 2등급, AI 중점학교 주무, 여수한려초 수영부 감독 및 STEP 연구, 출간 도서 ${SITE_COUNTS.publications}권, 아카라카 공연 등 김희엽(엽쌤)의 전체 발자취입니다.`,
  openGraph: {
    title: '프로필 & 발자취 | 엽쌤스쿨',
    description: `INAI 국제 AI 어워즈 은상, 수업혁신 전국 2등급, 여수한려초 수영부 STEP 연구, 출간 도서 ${SITE_COUNTS.publications}권, 아카라카 공연 아카이브`,
    url: 'https://ysschool.vercel.app/portfolio',
    type: 'profile',
  },
  alternates: {
    canonical: '/portfolio',
  },
};

export default function PortfolioPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main id="main-content" className="flex-grow">
        {/* 통합 아카이브 탭 (최상단 노출) */}
        <ArchiveTabs />

        {/* 교육 여정 타임라인 */}
        <InteractiveTimeline />

        {/* 상세 이력 & 수상 실적 */}
        <CVSection />

        {/* 엽쌤 퀴즈 */}
        <QuizGame />
      </main>
      <Footer />
    </div>
  );
}
