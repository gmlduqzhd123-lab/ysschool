import { renderBlogPostOgImage } from '@/lib/og';

export const alt = '엽쌤스쿨 교육 이야기·블로그';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderBlogPostOgImage("positive-discipline-morning-meeting");
}
