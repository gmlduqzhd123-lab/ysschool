// ========== 경량 사이트 전역 메타·수치·내비게이션 모듈 ==========
// layout.tsx 전역 마운트 컴포넌트(Header, ChatBot, NewsBanner, OnboardingTour 등)가
// 대용량 데이터 배열(yscodeData, libraryData, teachingMaterialsData 등 160KB+)을
// 초기 번들에 끌어들이지 않도록 분리된 경량 모듈입니다.

export const SITE_COUNTS = {
  yscodeApps: 47,
  yscodeClassroomApps: 19,
  yscodeWorkApps: 12,
  learningGames: 100,
  teachingMaterials: 59,
  trainingMaterials: 943,
  libraryKnowhow: 20,
  eduTools: 27,
  publications: 14,
  acappellaVideos: 22,
  awards: 13,
  blogPosts: 24,
  lecturesAndStages: 112,
  acappellaStages: 85,
} as const;

export interface NavChild {
  name: string;
  href: string;
  description?: string;
  badge?: string;
  iconName?: string;
}

export interface NavItem {
  name: string;
  href?: string; // 직접 링크 (드롭다운이 없는 경우)
  children?: NavChild[]; // 드롭다운 메뉴
  highlight?: boolean; // 강조 버튼 스타일 (e.g. 연수 의뢰)
}

export const navLinks: NavItem[] = [
  {
    name: '엽쌤 소개',
    children: [
      {
        name: '프로필 & 발자취',
        href: '/portfolio#archive-tabs',
        description: '약력, 수상 내역, 수영부 STEP 연구 및 언론 보도',
        iconName: 'User',
      },
      {
        name: '출간 도서',
        href: '/portfolio#publications',
        description: `독서미션으로 끝장내기 등 공개 출간 ${SITE_COUNTS.publications}권`,
        iconName: 'Book',
      },
      {
        name: '아카펠라 활동',
        href: '/portfolio#acappella',
        description: `교사 아카펠라 그룹 아카라카 공연 영상 ${SITE_COUNTS.acappellaVideos}편`,
        iconName: 'Music',
      },
    ],
  },
  {
    name: '수업·학습 자료',
    children: [
      {
        name: '엽쌤 개발 웹앱 모음',
        href: '/showcase#yscode',
        description: `교직·수업·여가를 아우르는 ${SITE_COUNTS.yscodeApps}종 바이브코딩 웹앱 & AI 놀이터`,
        iconName: 'Code2',
        badge: `${SITE_COUNTS.yscodeApps}종`,
      },
      {
        name: '엽쌤 제작 수업 자료',
        href: '/materials',
        description: `국어·독서·인문·에듀테크 수업 지도안 & 활동지 ${SITE_COUNTS.teachingMaterials}종`,
        iconName: 'FileText',
        badge: `${SITE_COUNTS.teachingMaterials}종`,
      },
      {
        name: '아침 맞이 교실 데스크',
        href: '/morning',
        description: '전자칠판 전용 무광고 아침 시계·자습 타이머·알림판·BGM',
        iconName: 'Sparkles',
        badge: 'NEW',
      },
    ],
  },
  {
    name: '연수·연구 자료',
    children: [
      {
        name: '연수 강의안·자료실',
        href: '/training',
        description: 'AI·디지털선도·독서인문 연수 PPT 및 자료 940여 종',
        iconName: 'FileText',
      },
      {
        name: '에듀테크 나눔 서재',
        href: '/library',
        description: `AI 실전 노하우 ${SITE_COUNTS.libraryKnowhow}종 & 추천 도구함 ${SITE_COUNTS.eduTools}종`,
        iconName: 'BookOpen',
      },
      {
        name: '교육 이야기·블로그',
        href: '/blog',
        description: '디지털 수업 성찰과 에듀테크 교육 칼럼',
        iconName: 'PenTool',
      },
    ],
  },
  {
    name: '연수 의뢰',
    href: '/#contact',
    highlight: true,
  },
];
