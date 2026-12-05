import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import ScrollToTopOnMount from "@/components/ScrollToTopOnMount";
import { BgmProvider } from "@/components/BgmContext";
import MotionProvider from "@/components/MotionProvider";
import SplashScreen from "@/components/SplashScreen";
import SearchModal from "@/components/SearchModal";
import ChatBot from "@/components/ChatBot";
import ClassroomFloatingHUD from "@/components/ClassroomFloatingHUD";
import OfflinePwaManager from "@/components/OfflinePwaManager";
import { AdminProvider } from "@/components/AdminContext";
import NewsBanner from "@/components/NewsBanner";
import MobileBottomNav from "@/components/MobileBottomNav";
import OnboardingTour from "@/components/OnboardingTour";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ysschool.vercel.app"),
  title: {
    default: "엽쌤스쿨 | 경계를 넘어서는 교육",
    template: "%s | 엽쌤스쿨",
  },
  description:
    "교육, 개발, 그리고 집필까지. 끝없이 도전하는 에듀테크 크리에이터 엽쌤의 모든 것.",
  alternates: {
    types: {
      "application/rss+xml": "/rss.xml",
    },
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "엽쌤스쿨",
  },
  openGraph: {
    title: "엽쌤스쿨 | 경계를 넘어서는 교육",
    description:
      "교육, 개발, 그리고 집필까지. 끝없이 도전하는 에듀테크 크리에이터 엽쌤의 모든 것.",
    url: "https://ysschool.vercel.app",
    images: [
      {
        url: "/images/og-ysschool.jpg",
        width: 1200,
        height: 630,
        alt: "엽쌤스쿨 - 경계를 넘어서는 교육",
      },
    ],
    type: "website",
    locale: "ko_KR",
    siteName: "엽쌤스쿨",
  },
  twitter: {
    card: "summary_large_image",
    title: "엽쌤스쿨 | 경계를 넘어서는 교육",
    description:
      "교육, 개발, 그리고 집필까지. 끝없이 도전하는 에듀테크 크리에이터 엽쌤의 모든 것.",
    images: ["/images/og-ysschool.jpg"],
  },
  icons: {
    apple: "/icons/icon-192x192.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#1E3A8A",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://ysschool.vercel.app/#website",
      url: "https://ysschool.vercel.app",
      name: "엽쌤스쿨",
      description:
        "교육, 개발, 그리고 집필까지. 끝없이 도전하는 에듀테크 크리에이터 엽쌤의 교실 웹앱·수업 자료·연수 아카이브.",
      inLanguage: "ko-KR",
    },
    {
      "@type": "Person",
      "@id": "https://ysschool.vercel.app/#person",
      name: "김희엽 (엽쌤)",
      alternateName: "엽쌤",
      jobTitle: "초등학교 교사 · AI 중점학교 주무 · 수영부 감독교사 · 에듀테크 크리에이터 · 작가",
      affiliation: {
        "@type": "EducationalOrganization",
        name: "여수한려초등학교",
      },
      award: [
        "2026 INAI International AI Awards Silver Prize (Best AI Art)",
        "제6회 동북아역사재단 교양총서 독후감 공모전 성인부 장려상",
        "2024 수업혁신사례연구대회 전국 2등급 (교육부장관표창)",
        "제19·20회 예스24 어린이 독후감 대회 지도교사상 2년 연속 수상",
      ],
      knowsAbout: [
        "AI·디지털 교육",
        "독서인문교육",
        "바이브코딩 웹앱 개발",
        "발명영재교육",
        "데이터 기반 학생선수 지도",
      ],
      url: "https://ysschool.vercel.app",
      email: "mailto:gmlduqzhd@naver.com",
      sameAs: [
        "https://www.youtube.com/@yeopssam",
        "https://www.youtube.com/@acaraca_a",
        "https://youtube.com/@acappellaakaraka",
        "https://indischool.com/@user359088",
        "https://gmlduqzhd123-lab.github.io/YScode/",
      ],
    },
  ],
};

const themeInitScript = `(function(){try{localStorage.removeItem('lang');var s=localStorage.getItem('theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="scroll-smooth overflow-x-clip max-w-[100vw] w-full" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistMono.variable} antialiased overflow-x-clip max-w-[100vw] w-full`}
      >
        {/* 📲 앱 설치 도우미: 바로 설치 또는 기기별 설치 방법 안내 (InstallAppButton이 사용) */}
        <Script src="/ys-install.js" strategy="afterInteractive" />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[300] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-brand-navy focus:text-white focus:font-bold focus:text-sm focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-brand-sky"
        >
          본문 바로가기
        </a>
        <MotionProvider>
          <BgmProvider>
            <AdminProvider>
              <NewsBanner />
              <OfflinePwaManager />
              <SplashScreen />
              <OnboardingTour />
              <ScrollToTopOnMount />
              <ScrollProgressBar />
              <SearchModal />
              {children}
              <ClassroomFloatingHUD />
              <ScrollToTopButton />
              <MobileBottomNav />
              <ChatBot />
            </AdminProvider>
          </BgmProvider>
        </MotionProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
