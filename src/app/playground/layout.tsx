import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI 프롬프트 놀이터',
  description: 'AI에게 똑똑하게 질문하는 법을 빈칸 채우기 게임으로 배워보세요.',
  alternates: {
    canonical: '/playground',
  },
};

export default function PlaygroundLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
