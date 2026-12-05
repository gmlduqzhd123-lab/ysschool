// ========== 에듀테크 나눔 서재 데이터 ==========

export type KnowhowScenario =
  | 'quick-prep'
  | 'admin-eval'
  | 'media-design'
  | 'student-coding';

export interface LibraryPrompt {
  label: string;
  prompt: string;
}

export interface LibraryItem {
  id: number;
  title: string;
  tool: string;
  toolColor: string; // 배지 색상 클래스
  category: string; // 카테고리 태그
  scenario: KnowhowScenario;
  difficulty: '입문' | '중급' | '심화';
  timeRequired: string;
  costTag: '완전 무료' | '교육용 무료' | '부분 유료';
  toolUrl: string;
  toolSiteLabel?: string;
  relatedToolId?: string;
  prompts: LibraryPrompt[];
  content: string; // 구조화된 상세 노하우 (🎯/💡/🌟/📌/⚠️ 섹션 자동 파싱)
}

export const KNOWHOW_SCENARIOS: {
  id: KnowhowScenario;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: 'quick-prep',
    label: '5분 수업·퀴즈 준비',
    shortLabel: '수업·퀴즈',
    description: '수업 직전 발표자료·요약·퀴즈·출처 검색을 빠르게 준비할 때',
  },
  {
    id: 'admin-eval',
    label: '세특·루브릭·공문 단축',
    shortLabel: '평가·업무',
    description: '루브릭·피드백·가정통신문·회의록 등 교사 행정 업무를 줄일 때',
  },
  {
    id: 'media-design',
    label: '삽화·안내장·BGM·영상',
    shortLabel: '디자인·미디어',
    description: '학습지 삽화·안내장·수업 타이머 음악·AI 성우 더빙을 만들 때',
  },
  {
    id: 'student-coding',
    label: '학생 참여 AI·코딩 체험',
    shortLabel: 'AI·코딩 체험',
    description: '학생과 함께 웹앱·머신러닝·블록코딩을 체험 수업으로 운영할 때',
  },
];

export const libraryData: LibraryItem[] = [
  {
    id: 1,
    tool: 'Antigravity & Cursor AI',
    toolColor: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
    category: '코딩·체험',
    scenario: 'student-coding',
    difficulty: '중급',
    timeRequired: '15분',
    costTag: '부분 유료',
    toolUrl: 'https://cursor.com',
    toolSiteLabel: 'Cursor 공식 사이트',
    prompts: [
      {
        label: '학급용 단일 HTML 웹앱 생성',
        prompt:
          '초등학교 교실 전자칠판에서 사용할 랜덤 발표자·모둠 뽑기 웹앱을 만들어줘. HTML, CSS, JavaScript만 사용해서 단일 파일로 만들고, 버튼을 누르면 룰렛이 돌아가는 애니메이션과 효과음을 넣어줘. 큰 글씨와 밝은 색감으로 디자인해줘.',
      },
      {
        label: '기능 단계별 고도화 요청',
        prompt:
          '방금 만든 웹앱에 1) 이미 뽑힌 번호 제외 토글, 2) 전체 화면 버튼, 3) 학급 명단 자동 저장(localStorage) 기능을 순서대로 추가해줘.',
      },
    ],
    title: '프롬프트 몇 줄로 학급용 미니 웹앱 뚝딱 만들기',
    content: `AI 코딩 도구를 활용하면 코딩 경험이 없어도 학급 운영에 유용한 미니 웹앱을 빠르게 만들 수 있습니다.

🎯 핵심 프롬프트 작성법
• "초등학교 교실에서 사용할 랜덤 메뉴 추천기를 만들어줘"처럼 목적과 대상을 명확히 설명하세요.
• "HTML, CSS, JavaScript만 사용해서 하나의 파일로 만들어줘"라고 기술 제약을 걸면 배포가 간편합니다.
• "버튼을 누르면 룰렛이 돌아가는 애니메이션을 넣어줘"처럼 구체적인 동작을 묘사하세요.

💡 실전 팁
• Cursor AI에서는 Cmd+K로 인라인 편집이 가능해 세부 수정이 빠릅니다.
• Antigravity는 에이전트 대화형으로 진행되므로, 한 번에 다 요청하지 말고 단계별로 기능을 추가하고 브라우저에서 바로 확인하세요.
• 완성된 파일을 GitHub Pages나 Vercel에 올리면 학생들이 QR코드로 바로 접속할 수 있습니다.

⚠️ 주의사항
• 학생 실명·연락처 등 개인정보가 소스코드에 하드코딩되지 않도록 주의하세요.
• 생성된 코드는 반드시 교사가 직접 실행해 보고 동작과 오타를 검증한 뒤 수업에 활용하세요.`,
  },
  {
    id: 2,
    tool: 'NotebookLM',
    toolColor: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
    category: '수업자료',
    scenario: 'quick-prep',
    difficulty: '입문',
    timeRequired: '5분',
    costTag: '완전 무료',
    toolUrl: 'https://notebooklm.google.com',
    toolSiteLabel: 'NotebookLM 열기',
    relatedToolId: 'notebooklm',
    prompts: [
      {
        label: '교과서 PDF → 형성평가 O/X·객관식 생성',
        prompt:
          '업로드한 단원 자료만을 근거로 초등 5학년 눈높이의 형성평가 5문항(O/X 3문항, 4지선다 2문항)을 만들고, 각 문항의 정답과 한 줄 해설을 표로 정리해줘.',
      },
      {
        label: '학부모 주간학습 안내 요약',
        prompt:
          '이번 주 학습 자료의 핵심 개념 3가지를 학부모 가정통신문에 넣을 수 있도록 다정하고 쉬운 문체로 200자 이내로 요약해줘.',
      },
    ],
    title: '교과서·연수 PDF로 나만의 수업 요약 봇 & 퀴즈 생성기 만들기',
    content: `Google NotebookLM에 교과서 PDF, 교육과정 문서, 연수 자료를 업로드하면, 업로드한 자료만을 근거로 출처 인용과 함께 답변하는 맞춤형 수업 비서가 됩니다.

🎯 활용 단계
1단계: NotebookLM에 접속하여 새 노트북을 생성합니다.
2단계: 교과서 PDF, 연수 자료, 유튜브 강의 링크, 구글 문서 등을 소스로 업로드합니다. (최대 50개)
3단계: "이 자료에서 5학년 수학 핵심 개념 10가지를 요약해줘"처럼 질문하고 각주 번호를 눌러 원문 위치를 확인합니다.

💡 수업 활용 아이디어
• 형성평가 문항 자동 생성: 단원 PDF 기반으로 O/X·객관식·서술형 문제를 1분 만에 추출
• 마인드맵(Mind Map) 시각화: 복잡한 단원 구조를 한눈에 보는 개념도로 자동 생성해 전자칠판 도입 자료로 활용
• 학생 수준별 재설명: "이 개념을 초등 4학년이 이해할 수 있는 일상 비유 2가지로 바꿔줘"

🌟 한국어 오디오 개요(팟캐스트) & 복습
• 스튜디오 탭의 '오디오 개요' 기능으로 한국어 2인 팟캐스트 형태의 요약 음성을 생성할 수 있습니다.
• 출퇴근길에 방대한 연수 자료나 2022 개정 교육과정 총론을 귀로 복습하기에 탁월합니다.`,
  },
  {
    id: 3,
    tool: 'Suno AI & Canva',
    toolColor: 'bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300',
    category: '영상·음성',
    scenario: 'media-design',
    difficulty: '입문',
    timeRequired: '10분',
    costTag: '교육용 무료',
    toolUrl: 'https://suno.com',
    toolSiteLabel: 'Suno AI 열기',
    relatedToolId: 'suno',
    prompts: [
      {
        label: 'Suno 수업 타이머 BGM (가사 없음)',
        prompt:
          'cheerful elementary school classroom timer music, upbeat acoustic ukulele and marimba, bright cozy mood, instrumental, no lyrics',
      },
      {
        label: '우리 반 학급송 가사 초안 (ChatGPT/Suno)',
        prompt:
          '초등학교 5학년 우리 반 친구들이 아침 조회 시간에 신나게 따라 부를 수 있는 밝은 동요풍 학급송 가사를 1절과 후렴구로 만들어줘. 핵심 키워드: 배려, 도전, 웃음, 함께 성장.',
      },
    ],
    title: '수업용 타이머 BGM 작곡 & Canva로 학급 안내장 디자인하기',
    content: `Suno AI로 세상에 하나뿐인 수업 BGM·학급송을 만들고, Canva로 전문 디자이너급 학급 안내장과 포스터를 제작할 수 있습니다.

🎯 Suno AI 음악 만들기
• Instrumental(가사 없음) 스위치를 켜고 분위기(cheerful, calm, lo-fi)와 악기(piano, ukulele, marimba)를 지정하면 수업 집중용 BGM이 완성됩니다.
• 학생들과 직접 지은 학급 규칙·동시를 가사로 넣으면 아이들이 열광하는 '우리 반 공식 노래'를 2분 만에 작곡할 수 있습니다.

💡 Canva 활용 팁
• Canva에서 "학교 안내장", "독서 신문"을 검색하면 수백 개의 검증된 한국어 템플릿이 나옵니다.
• Magic Design 기능으로 핵심 문구만 입력하면 레이아웃과 배색을 자동으로 잡아줍니다.
• 학급 마스코트 이미지를 함께 넣어 브랜드 키트를 만들어 두면 1년 내내 통일감 있는 학급 디자인이 가능합니다.

⚠️ 저작권·계정 안내
• Suno AI 무료 플랜은 비상업적 교실·교육 목적으로 활용하세요. (유튜브 수익화 등 상업 이용 불가)
• Canva 교육용(Canva for Education): 교사 인증(@korea.kr 또는 재직증명서)으로 유료 프리미엄 기능을 100% 무료로 사용할 수 있습니다.`,
  },
  {
    id: 4,
    tool: 'Claude Code',
    toolColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    category: '코딩·체험',
    scenario: 'student-coding',
    difficulty: '중급',
    timeRequired: '1차시',
    costTag: '부분 유료',
    toolUrl: 'https://claude.ai',
    toolSiteLabel: 'Claude 열기',
    prompts: [
      {
        label: '초등 눈높이 에러 설명 튜터',
        prompt:
          '너는 초등학교 6학년 학생에게 코딩을 가르치는 다정한 선생님이야. 아래 에러 메시지를 읽고 1) 무엇이 잘못됐는지 일상생활 비유로 설명해줘, 2) 고치는 방법을 3단계로 알려줘, 3) 비슷한 실수를 예방하는 체크리스트 1가지를 알려줘.\n\n[에러 메시지 붙여넣기]',
      },
      {
        label: '코드 리딩 만화 대사 변환',
        prompt:
          '아래 HTML/JavaScript 코드가 어떤 순서로 움직이는지 초등학생이 이해하기 쉽게 캐릭터 대화(만화 대사) 형식으로 6줄 이내로 설명해줘.',
      },
    ],
    title: '바이브 코딩 동아리에서 학생 눈높이로 에러 설명하기',
    content: `Claude를 활용하면 초등학생들이 코딩하다 만나는 낯선 영어 에러 메시지를 쉽고 친근한 일상 비유로 설명해 줄 수 있습니다.

🎯 에러 비유 설명 실전 예시
• SyntaxError → "문장 끝에 마침표를 빼먹은 것과 같아요! 컴퓨터 언어도 약속된 기호가 꼭 필요하거든요."
• IndentationError → "줄 맞추기가 어긋났어요. 공책에 문단 들여쓰기를 맞춘 것처럼 칸을 똑같이 맞춰 주세요!"
• NameError → "친구 이름을 오타로 불러서 아무도 대답하지 못하는 상황이에요."

💡 동아리 운영 팁
• 학생이 에러가 날 때마다 바로 정답 코드를 복붙하기보다, 먼저 '왜 틀렸는지 비유로 물어보기' 규칙을 세우면 자기주도 디버깅 역량이 크게 자랍니다.
• 매 차시 마지막 5분에 "오늘 내가 고친 버그 1가지"를 3줄 코딩 일기로 정리하게 해보세요.

⚠️ 주의사항
• 초등학생의 AI 직접 사용 시 학교 정보통신윤리 지침과 연령 기준을 확인하고, 저·중학년은 교사 계정으로 전자칠판에서 함께 프롬프트를 입력하는 공동 탐구 방식을 권장합니다.`,
  },
  {
    id: 5,
    tool: 'Gamma',
    toolColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    category: '수업자료',
    scenario: 'quick-prep',
    difficulty: '입문',
    timeRequired: '5분',
    costTag: '부분 유료',
    toolUrl: 'https://gamma.app',
    toolSiteLabel: 'Gamma 열기',
    relatedToolId: 'gamma',
    prompts: [
      {
        label: '초등 교과 발표 슬라이드 초안',
        prompt:
          '2022 개정 교육과정 초등 5학년 사회 — 조선시대 신분 제도와 백성들의 생활 모습을 주제로 8장짜리 수업 프레젠테이션을 만들어줘. 도입 질문 1장, 핵심 개념 4장, 모둠 토의 미션 2장, 확인 퀴즈 1장 구성으로 해줘.',
      },
      {
        label: '연수·학부모 총회 안내 자료',
        prompt:
          '초등학교 학부모 공개수업 및 1학기 학급 경영 안내 프레젠테이션 7장을 만들어줘. 학급 철학, 독서·AI 수업 방향, 소통 채널, 자주 묻는 질문(FAQ)을 포함해줘.',
      },
    ],
    title: 'AI로 5분 만에 수업 프레젠테이션 완성하기',
    content: `Gamma는 프롬프트 한 줄이나 기존 문서 붙여넣기만으로 프레젠테이션, 학습 카드, 웹페이지를 자동 생성해 주는 AI 슬라이드 도구입니다.

🎯 수업 프레젠테이션 제작 흐름
1단계: '새로 만들기 → 텍스트 붙여넣기 또는 생성' 선택 후 출력 언어를 한국어로 지정합니다.
2단계: 카드 수(7~10장)와 텍스트 밀도(간결하게)를 고른 뒤 아웃라인을 먼저 수정합니다.
3단계: 수업 분위기에 맞는 테마를 선택하면 이미지·도표까지 자동 배치된 슬라이드가 완성됩니다.

💡 실전 꿀팁
• '텍스트 붙여넣기'에 교과서 지도서 요약본을 넣으면 할루시네이션(오류) 없이 정확한 슬라이드를 만들 수 있습니다.
• 슬라이드 안의 그림이 어색하면 이미지를 클릭 → AI 이미지 재생성으로 교실 분위기에 맞게 즉시 교체하세요.
• PPTX / PDF / Google Slides로 내보내기가 가능해 인터넷이 불안정한 교실에서도 안전하게 발표할 수 있습니다.

🌟 동료 교사와 수업 나눔
• Gamma 공유 링크를 보내면 학년 동료 교사가 클릭 한 번으로 복제(Duplicate)해 자기 반에 맞게 수정할 수 있습니다.`,
  },
  {
    id: 6,
    tool: 'ChatGPT',
    toolColor: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
    category: '학급경영·평가',
    scenario: 'admin-eval',
    difficulty: '입문',
    timeRequired: '5분',
    costTag: '부분 유료',
    toolUrl: 'https://chatgpt.com',
    toolSiteLabel: 'ChatGPT 열기',
    relatedToolId: 'chatgpt',
    prompts: [
      {
        label: '성취기준 기반 4단계 평가 루브릭 생성',
        prompt:
          '성취기준 [6국01-02] "의견을 제시하고 함께 조정하며 토의한다."를 바탕으로 초등 6학년용 평가 루브릭을 표로 만들어줘. 수준은 "매우 잘함 / 잘함 / 보통 / 노력 필요" 4단계로 나누고, 각 단계마다 교사가 수업 중 관찰할 수 있는 구체적 행동 지표를 2개씩 넣어줘.',
      },
      {
        label: '성장 중심 학생 피드백 & 세특 초안',
        prompt:
          '아래 관찰 키워드를 바탕으로 초등 생활기록부 교과학습발달상황 문구 초안 3가지 버전을 작성해줘. 명사형 종결(~함, ~임)을 사용하고, 사실 기반의 구체적 성장 과정이 드러나게 써줘. (실명 제외)\n\n[성취기준/관찰 키워드 입력]',
      },
    ],
    title: '성취기준 기반 평가 루브릭 & 피드백 문구 자동 생성',
    content: `ChatGPT를 활용하면 2022 개정 교육과정 성취기준에 맞춘 평가 루브릭과 학생 개별 성장 피드백 초안을 체계적으로 작성할 수 있습니다.

🎯 루브릭·피드백 작성 핵심 전략
• 반드시 성취기준 코드와 원문을 함께 입력해야 교육과정에서 벗어나지 않는 정확한 평가 요소가 나옵니다.
• "추상적 칭찬 대신 교실에서 관찰 가능한 행동 동사로 써줘"라는 조건을 걸면 실전 채점에 바로 쓸 수 있는 표가 만들어집니다.

💡 학기말 업무 단축 아이디어
• 같은 성취기준에 대해 상·중·하 수준별 피드백 예시를 미리 5세트 뽑아두고, 학생별 실제 관찰 사례를 반영해 다듬으면 작성 시간이 절반 이하로 줄어듭니다.
• 학부모 상담 전 "토의에 적극적이나 경청이 아쉬운 학생을 위한 긍정적 격려 멘트 3가지"처럼 어조를 다듬는 용도로도 탁월합니다.

⚠️ 주의사항 (개인정보·기재요령 필수)
• 학생 실명, 학번, 학교명, 가족 사항 등 개인정보는 절대 AI에 입력하지 마세요. (가명 A, B 사용)
• AI 생성 문구는 반드시 초안으로만 활용하고, 학교별 생활기록부 기재 요령과 교사의 실제 관찰에 맞게 최종 수정하세요.`,
  },
  {
    id: 7,
    tool: 'Gemini',
    toolColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
    category: '수업자료',
    scenario: 'quick-prep',
    difficulty: '입문',
    timeRequired: '10분',
    costTag: '완전 무료',
    toolUrl: 'https://gemini.google.com',
    toolSiteLabel: 'Gemini 열기',
    relatedToolId: 'gemini',
    prompts: [
      {
        label: '2022 개정 교육과정 주제 통합 6차시 설계',
        prompt:
          '2022 개정 교육과정 초등 5학년 1학기 국어·사회·미술을 연계해 "우리 마을 문화유산 알리기" 주제로 6차시 프로젝트 수업을 설계해줘. 차시별 학습 목표, 핵심 활동, 활용 에듀테크, 과정 중심 평가 방법을 마크다운 표로 정리해줘.',
      },
      {
        label: '나만의 교실 도우미 Gem(맞춤 봇) 지침',
        prompt:
          '너는 초등 5학년 담임교사를 돕는 2022 개정 교육과정 전문 수업 설계 코치야. 내가 단원명과 차시를 말하면 1) 학생 호기심을 여는 도입 발문 3개, 2) 모둠 협력 활동 1개, 3) 3분 정리 퀴즈 2문제를 항상 깔끔한 표로 제안해줘.',
      },
    ],
    title: 'Google Gemini로 교육과정 재구성 & 주제 통합 수업 설계',
    content: `Google Gemini는 Google 검색·Workspace(문서·스프레드시트·드라이브)와 자연스럽게 연동되어, 여러 교과를 묶는 프로젝트 수업 설계와 최신 교육 자료 정리에 강력합니다.

🎯 교실 활용 핵심 포인트
• 멀티모달 이미지 분석: 교과서 페이지나 학생 활동지(개인정보 가림)를 찍어 올려 "이 단원의 핵심 개념 3가지와 오개념 포인트를 짚어줘"라고 요청할 수 있습니다.
• 맞춤 Gem(젬) 만들기: 자주 쓰는 수업 지도안 양식이나 학급 톤앤매너를 Gem으로 저장해 두면 매번 긴 프롬프트를 다시 칠 필요가 없습니다.

💡 Google Workspace 연계 팁
• 답변 하단의 'Google 문서로 내보내기'·'Sheets로 내보내기' 버튼 한 번으로 수업 계획표와 루브릭 표를 드라이브에 즉시 저장할 수 있습니다.
• 학년 초 교육과정 재구성 협의 시 성취기준 목록을 넣고 주제별 클러스터링 초안을 뽑아 논의의 출발점으로 활용해 보세요.

📌 Google Workspace for Education
• 교육청·학교 Google 계정을 사용 중이라면 관리자 설정에 따라 데이터 보호가 적용된 환경에서 안전하게 활용할 수 있습니다.`,
  },
  {
    id: 8,
    tool: 'Padlet',
    toolColor: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
    category: '수업자료',
    scenario: 'quick-prep',
    difficulty: '입문',
    timeRequired: '5분',
    costTag: '부분 유료',
    toolUrl: 'https://padlet.com',
    toolSiteLabel: 'Padlet 열기',
    relatedToolId: 'padlet',
    prompts: [
      {
        label: 'Padlet Magic Padlet 보드 자동 설계',
        prompt:
          '초등 5학년 독서 토론 수업용 패들렛 보드: 책 제목, 인상 깊은 문장, 나의 질문, 친구에게 추천하는 이유 4개 섹션으로 구성해줘.',
      },
      {
        label: '패들렛 학생 의견 AI 요약 정리',
        prompt:
          '아래는 우리 반 학생들이 패들렛에 올린 환경 보호 아이디어 목록이야. 비슷한 의견끼리 3~4개 주제로 묶고, 각 주제의 대표 의견과 다음 차시 실천 과제 1개씩을 정리해줘.',
      },
    ],
    title: 'Padlet으로 실시간 협업 수업 & AI 기반 토론 운영하기',
    content: `Padlet은 별도 학생 로그인 없이 QR코드만으로 전 학급이 실시간 아이디어를 모으고 댓글로 토의·토론할 수 있는 디지털 협업 보드입니다.

🎯 수업 유형별 레이아웃 세팅
• 브레인스토밍: '벽(Wall)' 또는 '섹션별 열(Columns)' → 모둠별·주제별 포스트잇 수합
• 토의·토론 수업: '스트림(Stream)' → 찬반 의견과 근거를 시간순으로 확인하며 댓글 반박
• 조사학습: '지도(Map)' → 우리 고장 문화유산이나 세계 여러 나라 조사 결과를 지도 핀으로 표시
• 역사·과정 정리: '타임라인(Timeline)' → 사건 순서나 과학 실험 단계를 가로 흐름으로 배열

💡 AI 기능 & 교실 안전 세팅
• Magic Padlet 기능으로 주제와 학년만 입력하면 섹션 구조와 예시 카드가 포함된 수업 보드가 자동 생성됩니다.
• 설정에서 '승인 필요(Moderation)' 또는 '자동 안전 필터'를 켜두면 부적절한 게시물이나 장난 글을 사전에 차단할 수 있습니다.

📌 무료 계정 운영 꿀팁
• 무료 계정은 활성 보드 3개까지 지원하므로, 단원이 끝나면 PDF·이미지로 아카이빙 저장한 뒤 보드를 보관·비우기 하여 재활용하세요.`,
  },
  {
    id: 9,
    tool: 'GPT Image · Imagen · Midjourney',
    toolColor: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
    category: '수업자료',
    scenario: 'media-design',
    difficulty: '입문',
    timeRequired: '5분',
    costTag: '부분 유료',
    toolUrl: 'https://gemini.google.com',
    toolSiteLabel: 'Gemini 이미지 생성',
    relatedToolId: 'gemini',
    prompts: [
      {
        label: '교과 학습지·포스터용 일러스트 공식',
        prompt:
          '따뜻한 동화책 수채화 스타일, 한국 초등학생들이 교실 도서관에서 밝게 웃으며 책을 읽는 장면, 파스텔 톤 자연광, 깔끔한 여백, 교육용 독서 포스터 삽화, 텍스트 없이 그려줘.',
      },
      {
        label: '사회·국어 수업용 역사/이야기 장면 삽화',
        prompt:
          '부드러운 교과서 삽화 스타일, 조선시대 장터에서 물건을 사고파는 정겨운 풍경, 전통 한복과 초가집 디테일, 밝고 교육적인 분위기, 16:9 가로 비율.',
      },
    ],
    title: 'AI 이미지 생성으로 수업 자료 & 학습지 삽화 직접 만들기',
    content: `최신 AI 이미지 생성 도구(ChatGPT GPT Image, Gemini Imagen, Midjourney 등)를 활용하면 저작권 걱정 없이 수업에 딱 맞는 학습지 삽화와 시각 자료를 30초 만에 만들 수 있습니다.

🎯 교육용 이미지 프롬프트 4요소 공식
• [화풍/스타일] + [구체적 대상과 행동] + [분위기/색감] + [비율/용도]
• 예: "심플한 흑백 컬러링 선화 스타일, 광합성 과정을 보여주는 해바라기와 태양, 초등 과학 학습지용, 흰 배경"
• 한글 글자가 이미지 안에 들어가야 할 때는 ChatGPT 이미지 생성이나 Canva 편집을 병행하면 깨짐 없이 깔끔합니다.

💡 교과별 수업 활용 아이디어
• 국어: 학생이 쓴 창작 동화의 핵심 장면을 삽화로 만들어 학급 전자책 표지로 활용
• 사회: 역사 속 장면 재현 이미지를 보며 "그림 속 인물들이 어떤 대화를 나눌까?" 말풍선 채우기
• 영어: 상황별 대화 장면 카드를 통일된 그림체로 제작해 말하기 역할극 자료로 활용

⚠️ AI 이미지 윤리 교육
• 학생들에게 AI 이미지는 '실제 사진'이 아닌 생성된 그림임을 명확히 안내하고, 수업 자료 하단에 "AI 생성 이미지" 출처를 표기하는 습관을 길러 주세요.
• 실존 인물이나 학생 얼굴 사진을 무단으로 합성·변형하는 활동은 금지하세요.`,
  },
  {
    id: 10,
    tool: 'Google Workspace',
    toolColor: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
    category: '학급경영·평가',
    scenario: 'admin-eval',
    difficulty: '중급',
    timeRequired: '10분',
    costTag: '교육용 무료',
    toolUrl: 'https://docs.google.com/forms',
    toolSiteLabel: 'Google 설문 열기',
    relatedToolId: 'google-classroom',
    prompts: [
      {
        label: '구글 시트 자동 분석 수식 요청',
        prompt:
          'Google Sheets에서 B2:B26에 학생 점수(100점 만점)가 있을 때, 1) 학급 평균, 2) 80점 이상 인원수, 3) 60점 미만 보충학습 대상자를 자동으로 표시하는 수식과 조건부 서식 설정 순서를 초보자도 따라 하게 알려줘.',
      },
    ],
    title: 'Google 설문·스프레드시트로 자동 채점 & 학습 데이터 분석',
    content: `Google 설문지(Forms)와 스프레드시트(Sheets)를 조합하면 별도 유료 프로그램 없이도 자동 채점 형성평가와 학급 학습 데이터 대시보드를 만들 수 있습니다.

🎯 자동 채점 퀴즈 3단계 세팅
1단계: Google 설문지 → 설정 → '퀴즈로 만들기'를 활성화합니다.
2단계: 각 문항에 정답과 배점을 지정하고, 오답 시 보여줄 '정답 해설'과 참고 링크를 입력합니다.
3단계: '제출 직후 성적 공개'를 켜두면 학생이 즉시 스스로 오답을 확인하고 재도전할 수 있습니다.

💡 스프레드시트 데이터 분석
• 응답 탭의 'Sheets에 연결'을 클릭하면 학생별·문항별 응답이 실시간으로 누적됩니다.
• AVERAGE, COUNTIF 함수와 조건부 서식을 걸어 정답률이 낮은 문항이나 보충 지도가 필요한 학생을 한눈에 포착하세요.

🌟 학부모 상담 & 학년 협의 활용
• 월별 형성평가 추이를 꺾은선 그래프로 시각화하면 학부모 상담 시 객관적인 성장 근거 자료로 신뢰도를 높일 수 있습니다.`,
  },
  {
    id: 11,
    tool: 'Kahoot & 띵커벨 AI',
    toolColor: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
    category: '수업자료',
    scenario: 'quick-prep',
    difficulty: '입문',
    timeRequired: '5분',
    costTag: '부분 유료',
    toolUrl: 'https://kahoot.com',
    toolSiteLabel: 'Kahoot 열기',
    relatedToolId: 'kahoot',
    prompts: [
      {
        label: '교실 퀴즈 배틀용 10문항 일괄 생성',
        prompt:
          '초등 5학년 과학 "산과 염기" 단원 복습용 4지선다 퀴즈 10문항을 만들어줘. 제한 시간 20초 안에 풀 수 있게 보기는 짧게 쓰고, 엑셀/스프레드시트로 Kahoot·띵커벨에 바로 업로드할 수 있는 표 형식(질문, 보기1~4, 정답번호)으로 정리해줘.',
      },
    ],
    title: 'AI 퀴즈 자동 생성으로 게이미피케이션 수업 운영하기',
    content: `Kahoot, 띵커벨 등 교실 퀴즈 플랫폼의 AI 생성·엑셀 일괄 업로드 기능을 활용하면 단원 핵심 퀴즈를 5분 만에 완성해 수업 몰입도를 확 끌어올릴 수 있습니다.

🎯 빠른 퀴즈 제작 2가지 방법
• 플랫폼 내 AI 생성: 주제나 수업 PDF를 업로드해 초안을 뽑은 뒤 초등 어휘 수준에 맞게 보기만 다듬기
• ChatGPT/Gemini + 엑셀 일괄 등록: 프롬프트로 10문항 표를 한 번에 생성해 템플릿에 복붙하면 가장 빠르고 정확합니다.

💡 수업 단계별 게이미피케이션 운영법
• 도입(5분): 전시 학습 확인 3문항으로 교실 분위기 환기 및 선수학습 점검
• 정리(5분): 오늘 배운 핵심 개념 확인으로 종이 형성평가 대체
• 단원 마무리: 개인 순위 경쟁보다 '모둠 협력전' 또는 '가장 많이 성장한 팀' 시상을 곁들이면 하위권 학생의 이탈을 막을 수 있습니다.

📌 꿀팁
• 오답률이 40% 이상 나온 문항 2~3개만 다음 차시 도입 퀴즈로 재출제하면 완전학습 효과가 극대화됩니다.`,
  },
  {
    id: 12,
    tool: 'Scratch & 엔트리 + AI',
    toolColor: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300',
    category: '코딩·체험',
    scenario: 'student-coding',
    difficulty: '중급',
    timeRequired: '1차시',
    costTag: '완전 무료',
    toolUrl: 'https://playentry.org',
    toolSiteLabel: '엔트리 열기',
    relatedToolId: 'entry',
    prompts: [
      {
        label: '교과 연계 블록코딩 프로젝트 기획',
        prompt:
          '초등 5학년 실과·과학 융합 수업에서 엔트리(또는 스크래치)로 2차시 안에 완성할 수 있는 환경 보호 게임 아이디어 3가지를 제안해줘. 각 아이디어마다 필요한 오브젝트, 핵심 블록 개념(변수·조건·반복), 단계별 제작 순서를 초등 눈높이로 정리해줘.',
      },
      {
        label: '블록코딩 디버깅 도우미',
        prompt:
          '학생이 엔트리에서 캐릭터 점프 기능을 만들었는데 바닥 아래로 계속 떨어져. 초등학생이 스스로 원인을 찾고 고칠 수 있도록 질문 형태의 힌트 3단계와 올바른 블록 조립 순서를 알려줘.',
      },
    ],
    title: 'Scratch·엔트리 + AI 조합으로 창의 코딩 수업 업그레이드',
    content: `Scratch와 엔트리(Entry) 블록 코딩 수업에 AI 아이디에이션·디버깅 코치를 결합하면, 아이들이 막혀서 포기하지 않고 끝까지 나만의 작품을 완성할 수 있습니다.

🎯 AI × 블록코딩 3단계 수업 설계
• 1단계(기획): AI와 브레인스토밍하여 교과 주제에 맞는 프로젝트 아이디어와 순서도(알고리즘) 작성
• 2단계(구현): 엔트리/스크래치로 직접 블록 조립 — 막히는 동작은 블록 단위 힌트 요청
• 3단계(발표·회고): 친구 작품을 체험하고 "내가 추가한 창의적 기능 1가지" 공유

💡 학년별 추천 프로젝트
• 3~4학년: 나만의 전자 그림책, 구구단 퀴즈 봇, 우리 반 소개 애니메이션
• 5~6학년: 분리배출 미니게임, AI 모델 연동 스마트 분류기, 인터랙티브 환경 캠페인 포스터

📌 수업 운영 팁
• 첫 시간에 완성작 데모를 1분만 먼저 보여주고, 기본 뼈대 프로젝트(템플릿)를 배포하면 수준 차가 큰 학급에서도 모든 학생이 성취감을 얻습니다.`,
  },
  {
    id: 13,
    tool: 'Luma AI & CapCut',
    toolColor: 'bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-900/40 dark:text-fuchsia-300',
    category: '영상·음성',
    scenario: 'media-design',
    difficulty: '중급',
    timeRequired: '20분',
    costTag: '부분 유료',
    toolUrl: 'https://www.capcut.com',
    toolSiteLabel: 'CapCut 열기',
    prompts: [
      {
        label: '1분 학급 브이로그·프로젝트 기록 대본',
        prompt:
          '초등학교 5학년 "우리 반 1학기 독서·프로젝트 성장 기록" 1분짜리 학급 영상 대본을 써줘. 오프닝(10초) - 활동 하이라이트 3장면(35초) - 학부모님께 전하는 감사 엔딩(15초)으로 나누고 자막 문구와 어울리는 BGM 분위기를 함께 적어줘.',
      },
    ],
    title: 'AI 영상 편집으로 수업 기록 & 학급 브이로그 만들기',
    content: `CapCut의 AI 자동 자막·하이라이트 편집과 Luma AI 3D 스캔을 활용하면, 영상 편집이 처음인 선생님도 20분 만에 감동적인 수업 기록 영상과 학급 브이로그를 완성할 수 있습니다.

🎯 CapCut 핵심 AI 편집 기능
• 자동 자막(Auto Captions): 수업 발표나 학급 영상을 올리면 한국어 자막을 자동 생성해 오타만 빠르게 다듬으면 끝!
• 템플릿 기반 1분 쇼츠: 현장체험학습·운동회 사진 10장만 고르면 비트에 맞춰 컷 편집과 전환 효과가 자동 적용됩니다.

🌟 Luma AI 3D 스캔 활용
• 학생들이 만든 지점토·만들기 입체 작품을 스마트폰으로 빙 둘러 촬영해 3D 모델로 기록하면, 부서질 걱정 없는 온라인 학급 박물관을 열 수 있습니다.

⚠️ 초상권 및 공유 안전 수칙
• 학생 얼굴이 나오는 영상은 반드시 학기 초 학부모 영상·사진 활용 동의 여부를 확인한 뒤 제작하세요.
• 공개 범위는 반드시 '일부 공개(링크 공유)' 또는 학급 소통 앱(하이클래스·클래스팅 등) 내부로 제한하고, 비동의 학생은 모자이크·스티커로 보호하세요.`,
  },
  {
    id: 14,
    tool: 'Whisper & Clova Note',
    toolColor: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
    category: '학급경영·평가',
    scenario: 'admin-eval',
    difficulty: '입문',
    timeRequired: '5분',
    costTag: '완전 무료',
    toolUrl: 'https://clovanote.naver.com',
    toolSiteLabel: '클로바노트 열기',
    relatedToolId: 'clovanote',
    prompts: [
      {
        label: '회의 녹음 전사본 → 깔끔한 회의록 요약',
        prompt:
          '아래 교직원/학년 협의회 음성 전사본을 읽고 1) 핵심 안건, 2) 결정된 사항, 3) 담당자별 후속 조치(체크리스트), 4) 다음 협의 일정 순으로 공문 첨부용 회의록을 깔끔하게 정리해줘.',
      },
    ],
    title: 'AI 음성 인식으로 수업 녹음 자동 전사 & 회의록 작성',
    content: `네이버 클로바노트(Clova Note)와 Whisper 음성 인식 도구를 활용하면 학년 협의회, 연수 강의, 자신의 공개수업을 녹음하고 몇 분 만에 텍스트와 핵심 요약본으로 바꿀 수 있습니다.

🎯 도구별 특징
• 클로바노트(Clova Note): 한국어 인식률과 화자 분리(참석자 구분)가 뛰어나며 무료 월 300분·AI 요약 기능 제공
• Whisper(OpenAI): 다국어 정확도가 높아 영어 말하기 발표 녹음 전사나 로컬 처리에 유용

💡 교사 업무 & 수업 성찰 활용
• 협의회 회의록 자동화: 녹음 → 클로바노트 전사 → AI 요약으로 회의록 작성 시간 80% 절감
• 나의 수업 발문 분석: 본인 수업을 녹음·전사한 뒤 "교사 발화 비율과 열린 질문 비율을 분석해 줘"로 전문적학습공동체 수업 성찰 자료 제작
• 학생 구술·인터뷰 평가: 모둠 인터뷰를 녹음해 전사본을 바탕으로 기사문 작성 활동으로 연계

⚠️ 개인정보·녹음 동의 주의
• 협의회나 수업 녹음 전 반드시 참석자(또는 학부모)에게 녹음 목적을 알리고 동의를 구하세요. 민감한 학생 상담 내용은 클라우드 업로드에 각별히 주의하세요.`,
  },
  {
    id: 15,
    tool: '뤼튼 (Wrtn)',
    toolColor: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
    category: '학급경영·평가',
    scenario: 'admin-eval',
    difficulty: '입문',
    timeRequired: '5분',
    costTag: '완전 무료',
    toolUrl: 'https://wrtn.ai',
    toolSiteLabel: '뤼튼 열기',
    relatedToolId: 'wrtn',
    prompts: [
      {
        label: '다정하고 명확한 가정통신문 초안',
        prompt:
          '초등학교 5학년 학부모님께 보내는 현장체험학습 안내 가정통신문을 작성해줘. 일시: 10월 15일(목), 장소: 경주 역사유적지, 준비물과 안전 수칙을 포함하고, 한자어를 줄여 다문화 가정 학부모님도 이해하기 쉬운 따뜻하고 명확한 문체로 써줘.',
      },
      {
        label: '학교 행사 계획서 공문 초안',
        prompt:
          '초등학교 교내 독서 축제 행사 계획서를 공문 개조식(1. 목적 / 가. ~ / 1) ~) 양식으로 작성해줘. 운영 일시, 대상, 부스 프로그램 4가지, 안전 관리 계획, 기대 효과를 포함해줘.',
      },
    ],
    title: '뤼튼으로 가정통신문·공문 초안 작성 & 업무 자동화',
    content: `뤼튼(Wrtn)은 한국어 맥락과 국내 문서 표현에 강점을 지닌 무료 AI 포털로, 가정통신문·주간학습안내·행사 계획서 초안 작성 시간을 크게 줄여 줍니다.

🎯 가정통신문 & 학부모 안내 작성
• 학년, 행사 일정, 핵심 안내사항만 적고 "따뜻하면서도 중요한 날짜·준비물은 글머리표로 강조해 줘"라고 요청하면 바로 배포 가능한 초안이 나옵니다.
• "다문화 가정 학부모를 위해 쉬운 한국어 버전과 영어·베트남어·중국어 번역본도 함께 만들어 줘"로 학급 소통의 벽을 낮출 수 있습니다.

💡 공문·계획서 양식 통일 팁
• 지난해 공문(민감 정보 삭제)을 붙여넣고 "이 문서의 개조식 형식과 어투를 유지하면서 올해 내용으로 바꿔줘"라고 요청하면 학교 양식에 딱 맞는 초안이 작성됩니다.

⚠️ 보안 주의사항
• 학생 실명, 생년월일, 연락처, 가정환경, 성적 등 개인정보는 절대 입력하지 마세요.
• 공문 및 가정통신문은 반드시 학교 규정과 사실관계를 교사가 최종 검토한 뒤 결재·발송하세요.`,
  },
  {
    id: 16,
    tool: 'Bing Image Creator · 미리캔버스',
    toolColor: 'bg-lime-100 text-lime-700 dark:bg-lime-900/40 dark:text-lime-300',
    category: '수업자료',
    scenario: 'media-design',
    difficulty: '입문',
    timeRequired: '5분',
    costTag: '완전 무료',
    toolUrl: 'https://www.bing.com/images/create',
    toolSiteLabel: 'Image Creator 열기',
    relatedToolId: 'miricanvas',
    prompts: [
      {
        label: '학급 마스코트 캐릭터 스티커 생성',
        prompt:
          '귀여운 아기 펭귄 마스코트 캐릭터, 노란 책가방을 메고 연필을 들고 밝게 웃는 모습, 깔끔한 2D 벡터 스티커 스타일, 순백색 배경, 초등학교 학급 캐릭터용.',
      },
      {
        label: '교실 코너 환경판 일러스트',
        prompt:
          '숲속 아늑한 도서관에서 다람쥐와 토끼 친구들이 함께 책을 읽는 따뜻한 파스텔 수채화 일러스트, 초등 교실 독서 코너 게시용, 텍스트 없음.',
      },
    ],
    title: '무료 AI 이미지로 학급 캐릭터 & 교실 환경 꾸미기',
    content: `Microsoft Bing Image Creator와 미리캔버스 AI 기능을 활용하면 별도 유료 결제 없이도 우리 반만의 마스코트, 환경판 삽화, 칭찬 스티커를 손쉽게 제작할 수 있습니다.

🎯 학급 환경 구성 활용 아이디어
• 학년 초 학급 마스코트 투표: 아이들과 캐릭터 특징을 모아 AI로 후보 4종을 생성 → 투표로 우리 반 공식 마스코트 선정!
• 교실 코너 표지판: 독서 코너, 과학 탐구 코너, 분리배출 안내판에 통일된 화풍의 삽화를 넣어 교실 분위기 업그레이드
• 생일 축하 카드 & 칭찬 쿠폰: 흰 배경("pure white background, sticker style")으로 생성해 미리캔버스·캔바에서 배경 제거 후 바로 인쇄

💡 실패 없는 프롬프트 팁
• 추상적인 "동물" 대신 "연필을 들고 공부하는 아기 다람쥐"처럼 구체적인 소품과 표정을 넣으세요.
• 이미지 속 글자가 깨지지 않도록 "텍스트 없음(no text)" 조건을 붙이고, 글자는 미리캔버스·캔바에서 깔끔한 한글 폰트로 직접 얹는 것이 가장 완성도가 높습니다.`,
  },
  {
    id: 17,
    tool: 'Perplexity AI',
    toolColor: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
    category: '연구·검색',
    scenario: 'quick-prep',
    difficulty: '입문',
    timeRequired: '5분',
    costTag: '부분 유료',
    toolUrl: 'https://www.perplexity.ai',
    toolSiteLabel: 'Perplexity 열기',
    relatedToolId: 'perplexity',
    prompts: [
      {
        label: '교육 연구·연수용 출처 기반 통계 검색',
        prompt:
          '최근 3년간 대한민국 초등학교 AI·디지털 활용 수업 효과성에 관한 국내 학술 논문 및 교육부·KERIS 보고서 핵심 결과 5가지를 요약하고, 각 항목마다 원문 출처 링크를 표기해줘.',
      },
      {
        label: '사회·과학 토론 팩트체크 자료 수집',
        prompt:
          '초등 6학년 사회 "플라스틱 일회용품 규제" 찬반 토론을 위해 통계청·환경부 등 공신력 있는 기관 자료를 근거로 찬성 근거 3가지와 반대 근거 3가지를 출처와 함께 정리해줘.',
      },
    ],
    title: '출처 검증된 교육 통계 & 학술 논문 실시간 검색 노하우',
    content: `Perplexity AI는 일반 챗봇과 달리 실시간 웹·학술 문서를 검색해 답변 문장마다 각주 번호와 원문 출처 링크를 함께 제공하는 인용 기반 AI 검색 엔진입니다.

🎯 교원 연구·연수 발표 자료 수집
• 연구대회 보고서나 연수 PPT를 준비할 때 통계 수치의 출처가 명확해야 합니다. Perplexity에서 검색 포커스를 'Academic(학술)'으로 전환하면 논문·공공 보고서 위주로 자료를 찾아줍니다.
• 2022 개정 교육과정 성취기준 변화, OECD 교육 지표 비교 등을 빠르게 교차 탐색하기 좋습니다.

💡 학생 디지털 리터러시(팩트체크) 수업
• 가짜 뉴스 판별 수업에서 "AI 답변을 그대로 믿지 않고, 각주 [1][2] 링크를 눌러 원문 기관이 신뢰할 만한지 확인하기" 활동을 진행해 보세요.

⚠️ 주의사항
• 인용 링크가 달려 있더라도 AI가 수치를 요약하는 과정에서 맥락이 바뀔 수 있으므로, 공식 보고서·연수 자료 인용 전에는 반드시 각주 원문을 직접 열어 수치를 확인하세요.`,
  },
  {
    id: 18,
    tool: 'Canva Magic Studio',
    toolColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
    category: '수업자료',
    scenario: 'media-design',
    difficulty: '입문',
    timeRequired: '5분',
    costTag: '교육용 무료',
    toolUrl: 'https://www.canva.com',
    toolSiteLabel: 'Canva 열기',
    relatedToolId: 'canva',
    prompts: [
      {
        label: 'Canva 매직 디자인 수업 카드뉴스 요청',
        prompt:
          '초등학교 5학년 학생들을 위한 "안전한 AI 사용 5계명" 교실 게시용 인포그래픽 포스터, 밝고 친근한 파스텔 블루 톤, 아이콘 중심의 깔끔한 구성',
      },
    ],
    title: '터치 한 번으로 그림·글자 분리 & 지우개 마법 — 학습지 리마스터',
    content: `Canva 교육용 계정에서 무료로 쓸 수 있는 Magic Studio AI 기능을 활용하면, 낡은 스캔 학습지나 사진 속 불필요한 글자·얼룩을 3초 만에 깔끔하게 리마스터할 수 있습니다.

🎯 교사 필수 3대 매직 도구
1. 매직 지우개(Magic Eraser): 교과서 삽화나 이전 학습지의 말풍선 글자·낙서를 붓으로 문질러 감쪽같이 삭제합니다.
2. 매직 그랩(Magic Grab) & 텍스트 잡기: 이미지 속 캐릭터나 한글 텍스트만 쏙 분리해 위치를 옮기거나 글자 내용을 바로 수정합니다.
3. 매직 확장(Magic Expand): 세로로 찍은 체험학습 사진이나 정사각형 삽화를 A4 가로 학습지·배너 비율로 자연스럽게 배경 연장합니다.

💡 수업 아이디어
• 만화 말풍선 비우기 학습지: 교과서·동화 삽화의 대사를 매직 지우개로 비우고 "내가 주인공이라면?" 상상 대화 쓰기 활동지로 즉시 변환!

⚠️ 주의사항
• 저작권이 있는 상용 교재·교과서 이미지는 교육 목적의 수업 범위 내에서만 제한적으로 활용하고, 외부 공개 배포는 지양하세요.`,
  },
  {
    id: 19,
    tool: 'Typecast & 클로바더빙',
    toolColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    category: '영상·음성',
    scenario: 'media-design',
    difficulty: '중급',
    timeRequired: '10분',
    costTag: '부분 유료',
    toolUrl: 'https://clovadubbing.naver.com',
    toolSiteLabel: '클로바더빙 열기',
    relatedToolId: 'clovadubbing',
    prompts: [
      {
        label: '역사 인물 가상 라디오 낭독 대본 (AI 성우용)',
        prompt:
          '초등 5학년 사회 수업 도입용(40초 분량)으로 이순신 장군이 명량해전을 앞두고 병사들에게 들려주는 결연하고 따뜻한 독백 대본을 써줘. AI 성우가 자연스럽게 끊어 읽을 수 있도록 쉼표와 짧은 문장으로 구성해줘.',
      },
    ],
    title: '동화 구연 & 역사 인물 감정 더빙 — AI 성우 오디오북 제작',
    content: `네이버 클로바더빙과 Typecast(타입캐스트)를 활용하면 연령·성별·감정(기쁨, 결연함, 슬픔)이 담긴 생생한 AI 성우 음성을 만들어 수업 도입과 온작품 읽기 몰입도를 확 높일 수 있습니다.

🎯 교과별 오디오 콘텐츠 활용
• 사회(역사): 역사 속 인물의 가상 인터뷰나 편지 낭독 음원을 틀어 주며 단원 도입
• 국어(온작품 읽기): 해설자·할머니·어린이 등 등장인물별로 다른 AI 성우를 매칭해 라디오 드라마 오디오북 제작
• 영어: 원어민 성우 음성을 0.8배속·1.0배속 두 버전으로 저장해 수준별 섀도잉 듣기 자료 제공

💡 자연스러운 음성 연출 팁
• 문장 중간에 쉼표(,)와 줄바꿈(휴지)을 적절히 배치하면 기계음 느낌이 확 줄어들고 실제 성우 같은 호흡이 살아납니다.
• MP3로 내려받아 아침 전자칠판 안내 방송이나 QR코드 오디오북 활동지에 붙여 보세요.`,
  },
  {
    id: 20,
    tool: 'Teachable Machine',
    toolColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
    category: '코딩·체험',
    scenario: 'student-coding',
    difficulty: '입문',
    timeRequired: '1차시',
    costTag: '완전 무료',
    toolUrl: 'https://teachablemachine.withgoogle.com',
    toolSiteLabel: '티처블 머신 열기',
    relatedToolId: 'teachable-machine',
    prompts: [
      {
        label: '1차시 AI 분리배출 체험 수업 활동지 질문',
        prompt:
          '초등 5~6학년이 Google 티처블 머신으로 "페트병·알루미늄 캔·종이팩" 분류 AI 모델을 직접 학습시킨 뒤 탐구할 성찰 질문 4가지를 만들어줘. 데이터 편향(특정 각도만 찍었을 때의 오인식)과 데이터 품질의 중요성을 스스로 깨닫게 구성해줘.',
      },
    ],
    title: '초등학생도 10분 만에 만드는 분리배출 AI 비전 머신러닝',
    content: `Google 티처블 머신(Teachable Machine)은 로그인이나 코딩 없이 브라우저와 웹캠만으로 초등학생이 직접 인공지능 분류 모델을 학습시켜 보는 최고의 노코드 AI 체험 도구입니다.

🎯 교실 머신러닝 3단계 실습 (1차시 완성)
1단계 (데이터 수집): 클래스를 3개(페트병, 알루미늄 캔, 종이팩) 만들고, 웹캠으로 각 물건을 다양한 각도·거리에서 40~50장씩 촬영합니다.
2단계 (모델 학습): '모델 학습시키기' 버튼을 클릭하면 브라우저 안에서 10~20초 만에 딥러닝 모델이 학습됩니다.
3단계 (실시간 테스트 & 편향 탐구): 새로운 물건을 비춰 인식 확률을 확인하고, "왜 손이 같이 찍히면 잘못 인식할까?" 데이터 편향의 원리를 탐구합니다.

💡 엔트리(Entry) · 마이크로비트 연동 확장
• 학습된 모델을 내보내기(공유 링크 생성)하여 엔트리 '인공지능 모델 불러오기'에 붙이면, "AI가 캔을 인식하면 안내 멘트와 분리수거함이 열리는 스마트 쓰레기통" 프로젝트로 확장됩니다.

⚠️ 개인정보 안내
• 학생 얼굴을 촬영하는 모델 실습 시에는 클라우드에 업로드하지 않고 로컬 브라우저 내에서만 테스트한 뒤 탭을 닫아 데이터를 남기지 않도록 지도하세요.`,
  },
];
