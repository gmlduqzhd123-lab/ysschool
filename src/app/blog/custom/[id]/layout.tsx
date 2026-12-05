import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '교육 이야기',
  description: '엽쌤스쿨 교실 현장의 교육 이야기입니다.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function CustomBlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
