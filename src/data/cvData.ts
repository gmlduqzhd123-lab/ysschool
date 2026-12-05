export const careerHistory = [
  "2026. AI 중점학교 주무 · AI 디지털 활용 선도학교 주무 (여수한려초등학교)",
  "2026. 교내 AI 전문적학습공동체 회장 (AI 활용 수업 공동 설계·교내 연수·학생 바이브 코딩 지도)",
  "2026. AI·디지털 역량 교육주간 초등 운영 예시안 집필진 (시·도교육청 추천)",
  "2026. 여수한려초등학교 수영부 감독교사 (선수단 운영·기록 분석·STEP 맞춤 지도 연구)",
  "2026. 수업혁신사례연구대회 동료 교원 연구보고서·증거 자료 컨설팅",
  "2025. 여수한려초등학교 5학년 담임 · 연구부장 · 시지정 연구학교 주무 (글로-CAL 프로젝트)",
  "2025. 디지털 기반 학생 맞춤형 교육 선도학교 담당",
  "2025. 전라남도교육청교육연수원 우수강사 선정 및 출강",
  "2025. 수업혁신사례연구대회 전국대회 컨설턴트",
  "2025. 교육부 책열매 현장지원단 및 자문위원",
  "2025. 개정교육과정 실천 연구회 회원(여수교육지원청)",
  "2025. 돌산초등학교(도지정 수업혁신 연구학교) 협의체 위원",
  "2025. 아고라 순천 생활예술팀 공연단 (생활예술부문)",
  "(2024~현) 여수한려초등학교 교사",
  "(2024~현) 여수교육지원청 AI 디지털교과서 지원단 · AIDT 강사",
  "(2024~현) 전남교육청 에듀테크 현장지원단 2기 · 지식샘터 현장지원단",
  "(2024~현) 독서인문선도교실 선도교사 · AIEDAP 마스터교원",
  "2024. 교육부 교실혁명 선도교사",
  "2024. 한국에너지공과대학교(KENTEC) 미래교육 전문과정 이어짐교사 2기 (미네르바·AI 분야 강의)",
  "2024. 교육부 책열매 현장지원단",
  "(2022~현) 여수교육지원청 발명교육센터 영재 강사 (인문발명·발명실습)",
  "(2016~현) 전남초등아카펠라교육연구회 아카라카 바리톤·테너·보컬퍼커션 (총무 역임)",
  "(2016~2023) 여수안심초등학교 교사",
  "전남교육청 에듀테크 창의융합 동아리 · 인디스쿨 운영진 및 콘텐츠 개발팀",
  "미네르바 교육연구회 · 주도성 꿈틀 씨앗 연구회 · 마힘연구소 활동"
];

export interface ResearchItem {
  title: string;
  description: string;
  link?: string;
  badge?: string;
}

export const researchAchievements: ResearchItem[] = [
  {
    title: "2026. AI·디지털 역량 교육주간 초등 운영 예시안 집필 (시·도교육청 추천)",
    description: "5~6학년군 기준 5일 10차시 설계 — AI 답변의 출처·편향을 살피고 개인정보와 타인의 권리를 존중하는 디지털 생활 안내서 제작 수업",
    badge: "교육주간 집필진"
  },
  {
    title: "2026. 우수선수 육성 지도사례 연구대회 (보고서 작성 및 발표 심사)",
    description: "연구 주제: 데이터 기반 개인 맞춤형 훈련 프로그램 적용을 통한 초등 수영선수 경기력 향상 방안 (선수 21명·대표 사례 4명 STEP 지도 모형 적용)",
    badge: "수영부 지도 연구"
  },
  {
    title: "2024. 수업혁신사례 연구대회 (전국 2등급 · 교육부장관표창)",
    description: "연구 주제: 학생 주도형 A.S.M.R. 프로그램으로 맞춤형 국어과 역량 기르고 다 함께 행복한 미래 교실 만들기",
    badge: "전국 2등급"
  },
  {
    title: "2024. 자연관찰탐구방법 개선 연구대회 (3등급)",
    description: "연구 주제: 독서 토론 글쓰기를 통한 과학적 문해력 기르기",
    badge: "도 3등급"
  },
  {
    title: "2024. 과학교육방법개선 연구대회 (3등급 · 발명품 지도 분야)",
    description: "연구 주제: 일체형 인덕션 청소기 제작을 통한 학생 주도형 발명 교육의 실재",
    badge: "도 3등급"
  },
  {
    title: "2023. 독서인문실천사례 연구대회 (2등급 · 교육감표창)",
    description: "연구 주제: 나와 세상을 바꾸는 RM&W 독서인문교육",
    badge: "도 2등급"
  }
];

export const schoolResearch: ResearchItem[] = [
  {
    title: "2026. AI 중점학교 · AI 디지털 활용 선도학교 운영 (여수한려초 주무)",
    description: "교내 AI 전문적학습공동체 운영, 4학년 디지털 크리에이터·6학년 디지털 표현·5~6학년 AI 이음 동아리, 순천대 SW산학협력단 연계 및 학생 바이브 코딩 지도 (12월 11일 AI·디지털 성과 발표회 11개 학급·앱 20종·로봇 체험 기획)",
    badge: "운영 중"
  },
  {
    title: "2025. 지역역사연계 독서인문 선도학교 (시지정 연구학교 1년, 여수한려초 주무)",
    description: "연구 주제: 「글로-CAL 프로젝트를 통한 여수義 사랑 미래 인재 기르기」 — 전 학년 독서인문·학생 출판·수업 나눔·도서 전시 운영 및 디지털 기반 학생 맞춤형 교육 선도학교 병행",
    link: "https://padlet.com/gmlduqzhd12/2025-rlimw85xg5ced653",
    badge: "연구보고서 출간"
  },
  {
    title: "2027. AI 교수·학습 모델 특별시지정 연구학교 및 공동 교육자료전 준비",
    description: "AI 교수·학습 모델 특별시지정 연구학교 계획·발표 심사 준비 및 「땀방울 원정대」 활용 3인 공동 교육자료전 연구계획 수립",
    badge: "연구 준비"
  }
];

export const publicClasses = [
  "2025. 독서인문선도교실 교내 및 시·군 단위 공개수업(국어과 · 나만의 눈물 상자 등)",
  "2024. 대한민국 글로컬 미래교육박람회 미래교실 국어과 공동 공개수업 — '핵심 질문 만들고 작가와의 만남'(신기초 공동)",
  "2024. 제2차 전남교과교육연구회 도 단위 공개수업(국어과)",
  "2024. 독서인문선도교실 공개수업 (2회)",
  "2023. 제3차 전남교과교육연구회 도 단위 공개수업(실과)",
  "2023. 제4차 전남교과교육연구회 공개수업 지원(음악과)"
];

export const studentMentoring = [
  "2026. 여수한려초 수영부 감독교사 — 8개 대회 64건 입상(9월 보고서 기준) · 10개 대회 84건 입상(학생종합체육대회 포함), 전국소년체전 전남 대표 10명 선발(본대회 은1·동1), 회장배·광양만배 계영 대회신기록",
  "2025. 학생 책 출판기념회 · 선배 작가와의 만남 · 출판 사인회 · 연구학교 수업 나눔 및 도서 전시 운영",
  "2024. 자연관찰탐구대회 은상 · 과학탐구토론대회 동상 · 제45회 창의융합발명품경진대회 우수상 수상 지도",
  "2023·2024. 창의도전페스티벌 참가팀 전원 수상 지도",
  "2023. 대한민국 창의력 챔피언 대회 학생 32명 지도 — 은상 3팀 · 동상 3팀 수상",
  "2023. 제25회 전국학생통계활용대회 — 전남 1위 · 전국 은상(전국 4위) 지도",
  "2023. 제23회 불조심 어린이마당 — 전남 1위 · 전국 7위 지도",
  "2023. 예스24 전국 어린이 독후감 대회 학교 단체상 — 최우수상 (2021·2022년 단체 우수상)",
  "(2022~현) 여수교육지원청 발명교육센터 영재 지도 · 전남 발명 영상·이야기 글쓰기·만화 대회 지도",
  "(2022~2024) '나도 작가' · '학생 저자 되기' 프로젝트 및 창의융합인재양성프로젝트 운영 (학생 작품집 10권 출판 지도)"
];

export const commendations = [
  "2026. INAI International AI Awards 은상 (Silver Prize · Best AI Art — The Room That Learned to Listen)",
  "2026. 제6회 동북아역사재단 교양총서 독후감 공모전 성인부 장려상 (동북아역사재단 이사장 · 대상 도서 『학교는 늘었지만』)",
  "2025. 전라남도교육청교육연수원 우수강사 선정",
  "2024. 수업혁신사례연구대회 전국 2등급 (교육부장관표창)",
  "2024. 글로컬 미래교육 박람회 유공교원 표창 (교육감)",
  "2024. 제23회 전남학생발명 공모전 지도교사상 · 발명지도 유공교원 표창 (교육감)",
  "2024. 자연관찰탐구대회 우수 지도 표창",
  "2023. 독서인문교육 실천사례 연구대회 2등급 · 독서인문교육 활성화 기여 표창 (교육감)",
  "2023. 제22회 전남학생발명 공모전 우수 지도 표창 (교육감)",
  "2023. 제25회 전국학생통계활용대회 지도교사상 (통계청장)",
  "2023. 제23회 불조심 어린이마당 탁월 지도상 (교육감)",
  "2023. 초등 1급 정교사 자격연수 모범 표창 (전라남도교육연수원장)",
  "2022·2023. 제19·20회 예스24 어린이 독후감 대회 지도교사상 2년 연속 수상 (예스24 대표상)",
  "2022. 독서토론교육 유공교원 표창 (교육감)"
];

export const lecturesAndConsulting = [
  "2026. 교내 AI 활용 수업 공동 설계 연수 및 AI·디지털 성과 발표회(4~6학년 11개 학급·앱 20종·로봇 체험) 기획·운영",
  "2026. AI 활용 수업 설계 역량 강화 · 학생 성장을 위한 수업·평가·기록 · 학교자율시간 설계 교원 연수 출강",
  "2025·2026. 수업혁신사례연구대회 전국대회 컨설턴트 (동료 교원 연구보고서·증거 자료 검토 및 컨설팅)",
  "(2024~현) 찾아가는 연수·컨설팅 코디네이터 및 강사 (2022 개정 교육과정·학습자 주도성 수업 나눔 등 출강 다수)",
  "2025. 독서인문선도교실 우수사례 발표(전라남도교육청) 및 학생 작가 프로젝트 컨설팅(여수 2030 연구회)",
  "2024. 한국에너지공과대학교(KENTEC) 미래교육 전문과정 이어짐교사 2기 강의 (미네르바·AI 분야) 및 컨설팅",
  "2024. 생성형 AI를 활용한 독서인문교육 방법 연수 (한국에너지공과대학교)",
  "2024. 에듀테크 활용 미래교실 수업의 실제 (여수교육지원청) 및 2022 개정 교육과정 학습자 주도성 연수 (전남초등국어교육학회)",
  "2024. AI 디지털교과서(AIDT) 적용 교원 전달 연수 (예울초·여문초·여도초·신월초·미평초·무선초·송현초·시전초 등 다수)",
  "찾아가는 에듀테크·AI 활용 연수 및 학교 맞춤형 컨설팅 (진남여중·순천세빛중·도원초 등)"
];

export interface SwimmingHighlight {
  label: string;
  value: string;
  detail: string;
}

export const swimmingTeamData = {
  roleTitle: "2026학년도 여수한려초등학교 수영부 감독교사",
  summary:
    "선수단 운영, 대회 출전·인솔, 안전 관리, 학습·상담 지원 및 경기 기록 분석을 총괄하며, 직접 개발한 수영부 관리 웹앱(Hallyoswim)과 코치 협업을 통해 턴 이후 첫 스트로크 연결·구간 페이스 등 데이터 기반 맞춤 훈련을 운영했습니다.",
  appUrl: "https://hallyo.vercel.app/login",
  stats: [
    {
      label: "9월 연구보고서 집계",
      value: "8개 대회 64건 입상",
      detail: "금 33 · 은 21 · 동 10",
    },
    {
      label: "학생종합체육대회 포함",
      value: "10개 대회 84건 입상",
      detail: "금 47 · 은 25 · 동 12 (잠정 집계)",
    },
    {
      label: "전국소년체전 성과",
      value: "전남 대표 10명 선발",
      detail: "본대회 은 1 · 동 1 획득",
    },
    {
      label: "전국·도 대회 신기록",
      value: "계영 400m 4분 18초 37",
      detail: "회장배 여자초등부 종합 3위 · 광양만배 종합 2위",
    },
  ] as SwimmingHighlight[],
  majorResults: [
    "전국소년체육대회: 전남 대표 10명 선발, 본대회 은메달 1 · 동메달 1",
    "교육감기 수영대회: 전문선수부 종합 1위",
    "회장배 전국수영대회: 여자초등부 종합 3위 및 계영 400m 대회신기록(4분 18초 37)",
    "광양만배 수영대회: 여자초등부 종합 2위 및 계영 대회신기록 수립",
  ],
  stepModel: {
    researchTitle:
      "데이터 기반 개인 맞춤형 훈련 프로그램 적용을 통한 초등 수영선수 경기력 향상 방안",
    scope: "2026 우수선수 육성 지도사례 연구대회 보고서 작성·발표 심사 (선수 21명 · 대표 사례 4명)",
    steps: [
      { code: "S", name: "기록 진단", desc: "구간별 페이스·턴 이후 스트로크 등 경기 기록 분석" },
      { code: "T", name: "과제 선정", desc: "코치 협업을 통한 선수별 핵심 우선 과제 도출" },
      { code: "E", name: "맞춤 지도", desc: "개인별 훈련 프로그램 적용 및 학습·정서 지원" },
      { code: "P", name: "재확인", desc: "동일 기준 기록 재측정 및 다음 훈련 주기 피드백" },
    ],
    recordImprovements: [
      { event: "자유형 200m", delta: "4.19초 단축" },
      { event: "접영 100m", delta: "8.21초 단축" },
      { event: "자유형 100m", delta: "1.92초 단축" },
    ],
  },
  pressArticles: [
    {
      source: "여수타임즈",
      date: "2026. 11.",
      title: "광양시, 제11회 광양만배 유소년 전국수영대회 성료 — 여수한려초 여자초등부 준우승",
      url: "http://www.yeosutimes.com/news/29728",
    },
    {
      source: "호남교육신문",
      date: "2026. 09. 11.",
      title: "여수한려초 수영부, 전국 무대서 종합 3위…임지율 3관왕 · 계영 대회신기록",
      url: "https://www.ihopenews.com/news/articleView.html?idxno=256422",
    },
    {
      source: "전남광주교육통",
      date: "2026. 09. 11.",
      title: "여수한려초, 제75회 회장배 전국수영대회 여자초등부 종합 3위 쾌거",
      url: "https://www.jngjedu.kr/news/articleView.html?idxno=121008",
    },
    {
      source: "월드컬처뉴스",
      date: "2026. 06. 02.",
      title: "수영장 물 견디는 '글러브인어보틀', 학부모 입소문에 화답…여수한려초 수영부 후원 나서",
      url: "https://www.worldculture.news/news/articleView.html?idxno=12967",
    },
    {
      source: "전남일보",
      date: "2026. 05. 20.",
      title: "전남, 제55회 전국소년체전 38개 종목 출전 — 여수한려초 수영 기대주 활약",
      url: "https://www.jnilbo.com/news/articleView.html?idxno=90000036454",
    },
  ],
};

export interface AcappellaVideo {
  id: number;
  title: string;
  url: string;
  type: 'stage' | 'shorts';
  date?: string;
  venue?: string;
  isNew?: boolean;
}

export const acappellaData: AcappellaVideo[] = [
  // ========== 신규 추가: @acaraca_a 아카라카 쇼츠 라이브 (13편, 최신순) ==========
  {
    id: 10,
    title: '보헤미안 랩소디 (Bohemian Rhapsody) 라이브',
    url: 'https://www.youtube.com/shorts/EctWNXjwmSY',
    type: 'shorts',
    date: '2026.10',
    venue: '전남초등교원음악제 · 장흥문화예술회관',
    isNew: true,
  },
  {
    id: 11,
    title: '올드팝 메들리 라이브',
    url: 'https://www.youtube.com/shorts/0N0Tj6OOAIs',
    type: 'shorts',
    date: '2026.10',
    venue: '여수 문화의 달',
    isNew: true,
  },
  {
    id: 12,
    title: '그대 내 품에 라이브',
    url: 'https://www.youtube.com/shorts/VZoTRL7IysM',
    type: 'shorts',
    date: '2026.10',
    venue: '여수 문화의 달',
    isNew: true,
  },
  {
    id: 13,
    title: '보헤미안 랩소디 라이브',
    url: 'https://www.youtube.com/shorts/YTY9ieiZ_6o',
    type: 'shorts',
    date: '2026.10',
    venue: '여수 문화의 달',
    isNew: true,
  },
  {
    id: 14,
    title: '러브송 메들리 라이브',
    url: 'https://www.youtube.com/shorts/rNzRnqN0DKo',
    type: 'shorts',
    date: '2026.10',
    venue: '여수 문화의 달',
    isNew: true,
  },
  {
    id: 15,
    title: '보헤미안 랩소디 (Bohemian Rhapsody) 하이라이트',
    url: 'https://www.youtube.com/shorts/fZyHXECeye4',
    type: 'shorts',
    date: '2026.10',
    venue: '아카라카 아카펠라 라이브',
    isNew: true,
  },
  {
    id: 16,
    title: '뽀롱뽀롱 뽀로로 (노는 게 제일 좋아) 라이브',
    url: 'https://www.youtube.com/shorts/29RLIESjNS8',
    type: 'shorts',
    date: '2025.11',
    venue: '아카라카 무대 공연',
    isNew: true,
  },
  {
    id: 17,
    title: '단발머리 (조용필) 라이브',
    url: 'https://www.youtube.com/shorts/EavZk7RcPeo',
    type: 'shorts',
    date: '2025.11',
    venue: '아카라카 무대 공연',
    isNew: true,
  },
  {
    id: 18,
    title: '꼬마버스 타요 (얼른 타요) 라이브',
    url: 'https://www.youtube.com/shorts/Ui_nSqKE-VQ',
    type: 'shorts',
    date: '2025.11',
    venue: '아카라카 무대 공연',
    isNew: true,
  },
  {
    id: 19,
    title: '그대 내 품에 (유재하) 아카펠라',
    url: 'https://www.youtube.com/shorts/EW8Gnos_Nic',
    type: 'shorts',
    date: '2025.07',
    venue: '아카라카 아카펠라 라이브',
    isNew: true,
  },
  {
    id: 20,
    title: 'Speechless (알라딘 OST) 아카펠라',
    url: 'https://www.youtube.com/shorts/VnFYANEALqs',
    type: 'shorts',
    date: '2025.07',
    venue: '아카라카 아카펠라 라이브',
    isNew: true,
  },
  {
    id: 21,
    title: 'L-O-V-E 즉흥 아카펠라 라이브',
    url: 'https://www.youtube.com/shorts/Mn4AFtDtcvo',
    type: 'shorts',
    date: '2024.12',
    venue: '전남초등아카펠라교육연구회 · 여수',
    isNew: true,
  },
  {
    id: 22,
    title: '아카라카 여수 즉흥 하모니 라이브',
    url: 'https://www.youtube.com/shorts/FuLn4EISEuY',
    type: 'shorts',
    date: '2024.12',
    venue: '전남초등아카펠라교육연구회 · 여수',
    isNew: true,
  },

  // ========== 기존 무대 공연 풀영상 (9편) ==========
  {
    id: 1,
    title: '2024 한국아카펠라교육연구회 페스티벌',
    url: 'https://youtu.be/YuiAVXZRvCk',
    type: 'stage',
    date: '2024',
    venue: '한국아카펠라교육연구회',
  },
  {
    id: 2,
    title: '2024 수석교사 수업 나눔 한마당',
    url: 'https://youtu.be/W3RCAtpL6nc',
    type: 'stage',
    date: '2024',
    venue: '수석교사 수업 나눔 한마당',
  },
  {
    id: 3,
    title: '2024 순천 교장단 회의 식전 공연',
    url: 'https://www.youtube.com/watch?v=KmMNL_u6IRY',
    type: 'stage',
    date: '2024',
    venue: '순천 교장단 회의',
  },
  {
    id: 4,
    title: '2024 대한민국글로컬박람회 축하 공연',
    url: 'https://www.youtube.com/watch?v=mMn49UhsGXg',
    type: 'stage',
    date: '2024',
    venue: '대한민국글로컬미래교육박람회',
  },
  {
    id: 5,
    title: '제 17회 전남초등교원음악제',
    url: 'https://www.youtube.com/watch?v=nK5NRK15LXE',
    type: 'stage',
    date: '2024',
    venue: '전남초등교원음악제',
  },
  {
    id: 6,
    title: '제 16회 전남초등교원음악제',
    url: 'https://www.youtube.com/watch?v=VQ8EAzcwLBo',
    type: 'stage',
    date: '2023',
    venue: '전남초등교원음악제',
  },
  {
    id: 7,
    title: '2024 여수전문적학습공동체 나눔의 날 식전 공연',
    url: 'https://www.youtube.com/watch?v=HtwkKurwMzg',
    type: 'stage',
    date: '2024',
    venue: '여수전문적학습공동체',
  },
  {
    id: 8,
    title: '2024 순천전문적학습공동체 나눔의 날 식전 공연',
    url: 'https://www.youtube.com/watch?v=RlX5ErspczU',
    type: 'stage',
    date: '2024',
    venue: '순천전문적학습공동체',
  },
  {
    id: 9,
    title: '제1회 전남초등아카펠라교육페스티벌',
    url: 'https://www.youtube.com/watch?v=s7vIY_Rr3hI',
    type: 'stage',
    date: '2024',
    venue: '전남초등아카펠라교육페스티벌',
  },
];
