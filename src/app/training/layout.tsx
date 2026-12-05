import type { Metadata } from 'next';
import { SITE_COUNTS } from '@/data/siteMeta';

const title = '연수 강의안·자료실';
const description = `AI·디지털선도·독서인문 교사 연수 강의안과 패들렛 실전 자료 ${SITE_COUNTS.trainingMaterials}종을 한곳에서 검색하고 다운로드하세요.`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title: `${title} | 엽쌤스쿨`,
    description,
    url: 'https://ysschool.vercel.app/training',
    type: 'website',
  },
  alternates: {
    canonical: '/training',
  },
};

export default function TrainingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
