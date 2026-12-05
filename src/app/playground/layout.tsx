import type { Metadata } from 'next';

const title = 'AI 프롬프트 놀이터';
const description = '초등학생과 선생님이 6단계 미션과 자유 샌드박스로 생성형 AI 질문법을 배우고 수료증까지 발급받는 체험 놀이터입니다.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title: `${title} | 엽쌤스쿨`,
    description,
    url: 'https://ysschool.vercel.app/playground',
    type: 'website',
  },
  alternates: {
    canonical: '/playground',
  },
};

export default function PlaygroundLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
