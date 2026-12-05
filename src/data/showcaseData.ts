// ========== 미니 웹앱 데이터 ==========
export type MiniAppUsageTag = '교과 학습' | '교실 놀이' | '쉬는 시간';

export interface MiniApp {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  techStack: string[];
  appUrl: string; // public/apps/ 내 HTML 파일 경로
  usageTag: MiniAppUsageTag;
  classroomTip: string;
}

export const miniAppsData: MiniApp[] = [
  {
    id: 1,
    title: '오늘 뭐 먹지? 🍔',
    description: '점심 메뉴 고민 끝! 랜덤으로 메뉴를 추천해주는 재미있는 룰렛 웹앱입니다.',
    thumbnail: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=600',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    appUrl: '/apps/random-menu.html?v=20260929-audit1',
    usageTag: '교실 놀이',
    classroomTip: '교직원 점심 메뉴 정하기나 학급 간식·보상 룰렛 활동에 바로 써보세요.',
  },
  {
    id: 2,
    title: '랜덤 조퇴 사유 뽑기 🎰',
    description: '1000가지의 기상천외한 조퇴 사유를 랜덤으로 뽑아보세요! 순전히 재미용입니다 😄',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=600',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    appUrl: '/apps/random-excuse.html?v=20260929-audit1',
    usageTag: '쉬는 시간',
    classroomTip: '국어 상상 글쓰기 도입(재미있는 변명 이어 쓰기) 아이스브레이킹으로 활용해보세요.',
  },
  {
    id: 3,
    title: '교육용 테트리스 (클래식) 🧱',
    description: '학생들과 함께 즐기는 교육용 테트리스 오리지널 에디션! 논리적 사고력과 공간 지각 능력을 키워보세요.',
    thumbnail: 'https://images.unsplash.com/photo-1640955014216-75201056c829?auto=format&fit=crop&q=80&w=600',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    appUrl: '/apps/tetris.html?v=20260929-audit1',
    usageTag: '교과 학습',
    classroomTip: '도형 회전·공간 감각 워밍업용 클래식 버전입니다 (퀴즈 강화판은 100종 게임 PIN 002).',
  },
  {
    id: 4,
    title: '가상 악력 측정기 💪',
    description: '10초 안에 스페이스바를 얼마나 빠르게 연타할 수 있을까? 6학년 평균을 돌파해보세요!',
    thumbnail: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=600',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    appUrl: '/apps/grip-test.html?v=20260929-audit1',
    usageTag: '교실 놀이',
    classroomTip: '체육 실내 활동이나 반 대항 10초 순발력 챌린지 기록 측정에 인기 만점입니다.',
  },
  {
    id: 5,
    title: '매쓰 서바이벌 (오리지널) 🌍',
    description: '수학 문제를 풀며 몬스터를 물리치는 서바이벌 게임! 맵·무기·아이템을 선택하고 성장하세요.',
    thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=600',
    techStack: ['HTML', 'CSS', 'Canvas', 'JavaScript'],
    appUrl: '/apps/math-survival.html?v=20260929-audit1',
    usageTag: '교과 학습',
    classroomTip: '사칙연산 반복 훈련용 오리지널 버전입니다 (3분 수업용 단원판은 100종 게임 PIN 001).',
  },
];

// ========== 에듀테크 갤러리 데이터 ==========
export type GalleryCategory = 'suno' | 'canva' | 'notebook' | 'padlet';

export interface SunoItem {
  id: number;
  title: string;
  artist: string;
  coverArt: string;
  audioUrl: string;
  description: string;
}

export interface CanvaItem {
  id: number;
  title: string;
  image: string;
  description: string;
}

export interface NotebookItem {
  id: number;
  title: string;
  summary: string;
  link: string;
  icon: string;
}

export const sunoData: SunoItem[] = [];

export const canvaData: CanvaItem[] = [];

export const notebookData: NotebookItem[] = [];

export interface PadletItem {
  id: number;
  title: string;
  description: string;
  link: string;
  thumbnail: string;
}

// The guide links to the original board without republishing the PDF or attachments.
export const padletData: PadletItem[] = [
  {
    id: 1,
    title: '2026. 학생 성장을 위한 수업-평가-기록',
    description: '2026. 8. 5. 연수자료. 개념기반 탐구학습·PBL, AI 활용 국어·독서 수업, 에듀테크, 교육과정, 학생 작가 프로젝트를 9개 자료 묶음으로 안내합니다. 안내 페이지에서 원본 패들렛으로 이동할 수 있습니다.',
    link: '/training/student-growth-2026',
    thumbnail: '/icons/icon-512x512.png',
  },
];
