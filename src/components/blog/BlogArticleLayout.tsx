import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { blogPosts } from '@/data/blogPosts';
import BlogShareButton from './BlogShareButton';

interface BlogArticleLayoutProps {
  slug: string;
  title: string;
  date: string;
  category?: string;
  readTime?: string;
  children: ReactNode;
}

export default function BlogArticleLayout({
  slug,
  title,
  date,
  category,
  readTime,
  children,
}: BlogArticleLayoutProps) {
  const currentIdx = blogPosts.findIndex((p) => p.slug === slug);
  const matched = currentIdx >= 0 ? blogPosts[currentIdx] : null;
  const resolvedCategory = category || matched?.category || '교육 이야기';
  const resolvedReadTime = readTime || matched?.readTime;

  // blogPosts는 최신순 정렬: idx - 1 이 더 최신 글(다음 글), idx + 1 이 이전 글
  const newerPost = currentIdx > 0 ? blogPosts[currentIdx - 1] : null;
  const olderPost =
    currentIdx >= 0 && currentIdx < blogPosts.length - 1 ? blogPosts[currentIdx + 1] : null;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main
        id="main-content"
        className="flex-grow pt-28 sm:pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full"
      >
        {/* 상단 내비게이션 & 링크 공유 바 */}
        <div className="flex items-center justify-between gap-3 mb-8 pb-4 border-b border-slate-200/80 dark:border-slate-800">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>블로그 목록으로</span>
          </Link>
          <BlogShareButton />
        </div>

        {/* 메타 뱃지 */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="px-2.5 py-0.5 rounded-lg text-xs font-extrabold bg-blue-500/10 text-blue-600 dark:text-sky-400 border border-blue-500/20">
            {resolvedCategory}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
            <time dateTime={date}>{date}</time>
          </span>
          {resolvedReadTime && (
            <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{resolvedReadTime} 읽기</span>
            </span>
          )}
        </div>

        {/* 본문 아티클 */}
        <article className="prose prose-slate dark:prose-invert lg:prose-lg mx-auto">
          <h1 className="break-keep">{title}</h1>
          {children}
        </article>

        {/* 하단 이전/다음 글 내비게이션 */}
        {(newerPost || olderPost) && (
          <nav
            aria-label="이전 글과 다음 글"
            className="mt-14 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {olderPost ? (
              <Link
                href={`/blog/${olderPost.slug}`}
                className="group p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 hover:border-blue-500/50 transition-all flex flex-col justify-between"
              >
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400 mb-1.5">
                  <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                  이전 글
                </span>
                <span className="text-sm font-extrabold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-sky-400 line-clamp-2 break-keep">
                  {olderPost.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {newerPost && (
              <Link
                href={`/blog/${newerPost.slug}`}
                className="group p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 hover:border-blue-500/50 transition-all flex flex-col justify-between sm:text-right sm:items-end"
              >
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400 mb-1.5">
                  다음 글
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
                <span className="text-sm font-extrabold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-sky-400 line-clamp-2 break-keep">
                  {newerPost.title}
                </span>
              </Link>
            )}
          </nav>
        )}

        {/* 하단 목록 복귀 & 공유 바 */}
        <div className="mt-8 pt-6 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>모든 교육 이야기 보기</span>
          </Link>
          <BlogShareButton />
        </div>
      </main>
      <Footer />
    </div>
  );
}
