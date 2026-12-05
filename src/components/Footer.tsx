'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, BookOpen, HelpCircle, Zap, Copy, Check } from 'lucide-react';
import InstallAppButton from './InstallAppButton';
import QrButton from './QrButton';
import KeyboardShortcutsModal from './KeyboardShortcutsModal';
import { SITE_COUNTS } from '@/data/siteMeta';

const footerLinks = [
  { href: '/', label: '홈' },
  { href: '/portfolio', label: '프로필 & 발자취' },
  { href: '/showcase#yscode', label: '엽쌤 개발 웹앱 모음' },
  { href: '/showcase#learning-games', label: `${SITE_COUNTS.learningGames}종 배움게임` },
  { href: '/materials', label: '엽쌤 제작 수업 자료' },
  { href: '/training', label: '연수 강의안·자료실' },
  { href: '/library', label: '에듀테크 나눔 서재' },
  { href: '/playground', label: 'AI 프롬프트 놀이터' },
  { href: '/blog', label: '교육 이야기·블로그' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [copiedField, setCopiedField] = useState<'email' | 'kakao' | null>(null);

  const handleCopy = async (field: 'email' | 'kakao', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField((curr) => (curr === field ? null : curr)), 2000);
    } catch {
      // ignore
    }
  };

  const openOnboardingTour = () => {
    window.dispatchEvent(new CustomEvent('open-onboarding-tour'));
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-24 sm:py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-brand-sky/20 p-2 rounded-lg">
              <BookOpen className="h-6 w-6 text-brand-sky" />
            </div>
            <span className="font-bold text-xl text-white tracking-tight">
              YSSCHOOL
            </span>
          </div>

          {/* SNS Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.youtube.com/@yeopssam"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-red-600 text-slate-400 hover:text-white transition-all duration-300 group"
              title="YouTube - 엽쌤스쿨"
              aria-label="엽쌤스쿨 유튜브 (새 창)"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0C.488 3.45.029 5.804 0 12c.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0C23.512 20.55 23.971 18.196 24 12c-.029-6.185-.484-8.549-4.385-8.816zM9 16V8l8 4-8 4z" />
              </svg>
            </a>
            <a
              href="https://www.youtube.com/@acaraca_a"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-400 hover:text-white transition-all duration-300"
              title="YouTube Shorts - 아카라카 (@acaraca_a)"
              aria-label="아카라카 쇼츠 유튜브 (새 창)"
            >
              <Zap className="w-5 h-5" aria-hidden="true" />
            </a>
            <a
              href="https://youtube.com/@acappellaakaraka"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-purple-600 text-slate-400 hover:text-white transition-all duration-300"
              title="YouTube - 아카펠라 아카라카"
              aria-label="아카펠라 아카라카 유튜브 (새 창)"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
              </svg>
            </a>
            <a
              href="https://indischool.com/@user359088"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-green-600 text-slate-400 hover:text-white transition-all duration-300 font-bold text-xs"
              title="인디스쿨"
              aria-label="인디스쿨 (새 창)"
            >
              <BookOpen className="w-5 h-5" aria-hidden="true" />
            </a>
            <a
              href="mailto:gmlduqzhd@naver.com"
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-brand-sky text-slate-400 hover:text-white transition-all duration-300"
              title="이메일"
              aria-label="이메일 보내기"
            >
              <Mail className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-col items-center md:items-end text-sm mt-6 md:mt-0">
            <p className="font-semibold text-white mb-2">😀 연수, 컨설팅, 공연 의뢰 😀</p>
            <div className="flex items-center gap-2 mb-1.5">
              <Mail className="h-4 w-4 text-brand-sky" />
              <a href="mailto:gmlduqzhd@naver.com" className="hover:text-white transition-colors">
                gmlduqzhd@naver.com
              </a>
              <button
                type="button"
                onClick={() => handleCopy('email', 'gmlduqzhd@naver.com')}
                aria-label="이메일 주소 복사"
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-300">복사됨</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>복사</span>
                  </>
                )}
              </button>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-yellow-400 text-yellow-900 text-[10px] font-extrabold px-1.5 py-0.5 rounded">TALK</div>
              <span>yeop24</span>
              <button
                type="button"
                onClick={() => handleCopy('kakao', 'yeop24')}
                aria-label="카카오톡 아이디 복사"
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                {copiedField === 'kakao' ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-300">복사됨</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>복사</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <nav aria-label="사이트 메뉴" className="mt-8 flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-sm">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-slate-400 hover:text-white transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-6 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; {currentYear} 엽쌤. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-slate-500">
            <a
              href="https://gmlduqzhd123-lab.github.io/YScode/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-white transition-colors"
            >
              엽쌤의 다른 앱 보기 →
            </a>
            <button
              type="button"
              onClick={openOnboardingTour}
              className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>이용 가이드</span>
            </button>
            <InstallAppButton className="text-slate-300 hover:text-white transition-colors" />
            <QrButton className="text-slate-300 hover:text-white transition-colors" />
            <KeyboardShortcutsModal />
            <span>Powered by Next.js &amp; Vercel</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
