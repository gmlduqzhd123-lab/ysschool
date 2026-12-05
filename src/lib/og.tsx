import { ImageResponse } from 'next/og';
import { blogPosts } from '@/data/blogPosts';

// Shared Open Graph image renderer (1200x630) for per-page share previews.
// Korean glyphs need a Korean font: a Noto Sans KR subset containing only the characters on the card
// is fetched at build time. If that fetch fails, an ASCII-only card is rendered instead of tofu boxes.

export const OG_SIZE = { width: 1200, height: 630 };

const fontCache = new Map<string, Promise<ArrayBuffer | null>>();

function loadKoreanFont(text: string): Promise<ArrayBuffer | null> {
  const unique = Array.from(new Set(text.replace(/\s/g, ''))).sort().join('');
  const cached = fontCache.get(unique);
  if (cached) return cached;

  const promise = (async () => {
    try {
      const cssUrl = `https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@700&text=${encodeURIComponent(unique)}`;
      const cssRes = await fetch(cssUrl, { signal: AbortSignal.timeout(10000) });
      if (!cssRes.ok) return null;
      const css = await cssRes.text();
      const match = css.match(/src:\s*url\(([^)]+)\)\s*format\('(?:opentype|truetype)'\)/);
      if (!match) return null;
      const fontRes = await fetch(match[1], { signal: AbortSignal.timeout(10000) });
      if (!fontRes.ok) return null;
      return await fontRes.arrayBuffer();
    } catch {
      return null;
    }
  })();

  fontCache.set(unique, promise);
  return promise;
}

interface OgCardOptions {
  eyebrow: string;
  title: string;
  subtitle?: string;
  path: string;
  accent?: string;
}

const BRAND = '엽쌤스쿨 YSSCHOOL';
const SITE_HOST = 'ysschool.vercel.app';

export async function renderOgImage({
  eyebrow,
  title,
  subtitle = '',
  path,
  accent = '#38bdf8',
}: OgCardOptions) {
  const fontData = await loadKoreanFont(`${BRAND}${eyebrow}${title}${subtitle}`);
  const hasKoreanFont = Boolean(fontData);

  const displayTitle = hasKoreanFont ? title : 'YSSCHOOL';
  const displaySubtitle = hasKoreanFont ? subtitle : 'Education beyond boundaries';
  const displayEyebrow = hasKoreanFont ? eyebrow : 'ysschool';
  const displayBrand = hasKoreanFont ? BRAND : 'YSSCHOOL';
  const titleSize = displayTitle.length > 30 ? 52 : displayTitle.length > 18 ? 62 : 72;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #0f172a 100%)',
          color: '#f8fafc',
          fontFamily: hasKoreanFont ? 'NotoSansKR' : 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                background: '#1e40af',
                border: '2px solid rgba(255,255,255,0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 30,
                fontWeight: 700,
              }}
            >
              Y
            </div>
            <div style={{ display: 'flex', fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>
              {displayBrand}
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              padding: '10px 22px',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.08)',
              border: `2px solid ${accent}`,
              color: accent,
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            {displayEyebrow}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div
            style={{
              display: 'flex',
              fontSize: titleSize,
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: -1.5,
              maxWidth: 1050,
            }}
          >
            {displayTitle}
          </div>
          {displaySubtitle ? (
            <div
              style={{
                display: 'flex',
                fontSize: 30,
                color: '#cbd5e1',
                lineHeight: 1.45,
                maxWidth: 1000,
              }}
            >
              {displaySubtitle}
            </div>
          ) : null}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', width: 120, height: 8, borderRadius: 999, background: accent }} />
          <div style={{ display: 'flex', fontSize: 24, color: '#94a3b8' }}>
            {`${SITE_HOST}${path}`}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: fontData ? [{ name: 'NotoSansKR', data: fontData, weight: 700, style: 'normal' }] : undefined,
    },
  );
}

export async function renderBlogPostOgImage(slug: string) {
  const post = blogPosts.find((p) => p.slug === slug);
  const subtitle = post ? `${post.date} · ${post.category} · ${post.readTime} 읽기` : '';
  return renderOgImage({
    eyebrow: '교육 이야기·블로그',
    title: post?.title || '엽쌤스쿨 교육 이야기',
    subtitle,
    path: `/blog/${slug}`,
    accent: '#fb923c',
  });
}
