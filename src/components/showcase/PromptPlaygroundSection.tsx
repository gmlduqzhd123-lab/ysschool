'use client';

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  RotateCcw,
  Send,
  Lightbulb,
  Bot,
  Maximize2,
  ExternalLink,
  Copy,
  Check,
  Award,
  Download,
  Wand2,
  Target,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import Link from 'next/link';

// ========== 6단계 교과 맞춤형 프롬프트 레벨 데이터 ==========
export interface LevelData {
  id: number;
  title: string;
  subjectBadge: string;
  subtitle: string;
  emoji: string;
  badPrompt: string;
  badAiReply: string;
  templateParts: string[];
  blanks: number;
  hints: string[];
  tip: string;
  buildGoodAiReply: (answers: string[]) => string;
}

export const promptLevels: LevelData[] = [
  {
    id: 1,
    title: '구체적으로 말하기',
    subjectBadge: '🎨 미술 · 창작',
    subtitle: '모호한 요청에 색깔·모양·스타일을 더해 원하는 결과를 얻어보자!',
    emoji: '🎨',
    badPrompt: '강아지 그려줘',
    badAiReply:
      '평범한 강아지 1마리를 단순한 선으로 그렸어요. 배경도 비어 있고 어떤 느낌인지 알기 어려워요.',
    templateParts: ['', ' 모자를 쓴 ', ' 강아지를 ', ' 스타일로 그려줘'],
    blanks: 3,
    hints: ['빨간', '귀여운', '3D 애니메이션'],
    tip: '💡 AI에게 색깔, 표정, 화풍처럼 눈에 보이는 단서를 구체적으로 알려주면 결과물이 확 달라져요!',
    buildGoodAiReply: (a) =>
      `✨ [${a[2]}] 화풍으로 완성했어요! 선명한 "${a[0]}" 모자를 쓰고 반짝이는 눈빛을 한 "${a[1]}" 강아지가 밝은 조명 아래 웃고 있는 생생한 일러스트가 생성되었습니다.`,
  },
  {
    id: 2,
    title: '역할 부여하기',
    subjectBadge: '🎭 코딩 · 설명',
    subtitle: 'AI에게 전문가 역할을 주면 눈높이에 맞춰 친절하게 답해줘요!',
    emoji: '🎭',
    badPrompt: '파이썬 알려줘',
    badAiReply:
      '파이썬은 1991년 귀도 반 로섬이 발표한 인터프리터 기반 고급 객체지향 프로그래밍 언어이며 동적 타이핑을 지원합니다...',
    templateParts: [
      '너는 10년 차 ',
      '이야. 초등학생이 이해하기 쉽게 ',
      '로 파이썬 기초를 설명해 줘.',
    ],
    blanks: 2,
    hints: ['초등 코딩 선생님', '요리 레시피 비유'],
    tip: '💡 "너는 ~야"라고 역할을 정해주면 어려운 전문 용어 대신 내 눈높이에 딱 맞는 말투로 답해줘요!',
    buildGoodAiReply: (a) =>
      `👨‍🏫 안녕! 10년 차 "${a[0]}"으로 알려줄게! 파이썬은 마치 "${a[1]}"와 같아. 순서를 한 줄씩 차근차근 적어두면 컴퓨터가 그대로 맛있는 결과를 만들어 준단다!`,
  },
  {
    id: 3,
    title: '조건 걸기',
    subjectBadge: '⚙️ 바이브코딩 · 규칙',
    subtitle: '길이·규칙·형식 조건을 걸면 딱 필요한 만큼 깔끔하게 받을 수 있어요!',
    emoji: '⚙️',
    badPrompt: '게임 코드 짜줘',
    badAiReply:
      '350줄짜리 복잡한 영문 코드를 출력했습니다. 설명이 없어 어디를 고쳐야 할지 막막해요.',
    templateParts: [
      '',
      '로 움직이는 간단한 미로 찾기 게임 코드를 작성해 줘. 단, 코드는 ',
      '줄 이내로 짧게 작성하고 각 줄에 ',
      '을 달아줘.',
    ],
    blanks: 3,
    hints: ['화살표 키', '50', '쉬운 한글 주석'],
    tip: '💡 "단, ~해줘"라고 제한 조건을 붙이면 길고 복잡한 답 대신 바로 쓸 수 있는 깔끔한 결과를 얻어요!',
    buildGoodAiReply: (a) =>
      `💻 요청하신 조건대로 완성했어요! "${a[0]}" 입력으로 캐릭터가 이동하며, 전체 길이는 ${a[1]}줄 이내로 줄이고 초보자도 이해할 수 있게 "${a[2]}"을(를) 모든 핵심 줄에 달아두었습니다.`,
  },
  {
    id: 4,
    title: '출력 형식 정하기',
    subjectBadge: '📊 사회 · 과학 탐구',
    subtitle: '긴 줄글 대신 표·퀴즈·요약처럼 한눈에 보이는 형식을 요청해보자!',
    emoji: '📊',
    badPrompt: '물의 순환 설명해줘',
    badAiReply:
      '지구의 물은 태양 에너지에 의해 증발하고 대기 중에서 응결하여 구름을 형성한 뒤 강수 현상을 통해 지표로 내려와 다시 바다로 흘러가는 순환을 반복합니다...',
    templateParts: [
      '초등 4학년 과학 \'물의 순환\' 과정을 ',
      '로 한눈에 정리하고, 마지막에 반 친구들과 풀 수 있는 ',
      '를 만들어 줘.',
    ],
    blanks: 2,
    hints: ['3단계 비교 표', 'OX 퀴즈 3문제'],
    tip: '💡 "표로 정리해 줘", "3줄 요약", "퀴즈 3문제"처럼 결과 모양을 지정하면 발표·공부 자료로 바로 쓸 수 있어요!',
    buildGoodAiReply: (a) =>
      `📋 요청한 "${a[0]}" 형식으로 [1단계 증발 → 2단계 응결 → 3단계 강수]를 깔끔히 정리했어요! 아래에는 수업 시간에 바로 활용할 수 있는 "${a[1]}"과 정답 해설도 함께 준비했습니다.`,
  },
  {
    id: 5,
    title: '예시 보여주기',
    subjectBadge: '📖 국어 · 독서 글쓰기',
    subtitle: '원하는 말투나 예시를 하나만 보여줘도 AI가 내 스타일을 따라해요!',
    emoji: '📖',
    badPrompt: '독후감 고쳐줘',
    badAiReply:
      '본 도서는 주인공의 내면적 성장을 심도 있게 고찰하며 현대 사회에 깊은 시사점을 제공한다. (어른 보고서 같은 딱딱한 문체)',
    templateParts: [
      '내 독후감을 초등학생다운 따뜻한 말투로 다듬어 줘. 예를 들어 \'재밌었다\' 대신 \'',
      '\'처럼 ',
      '을 살려 줘.',
    ],
    blanks: 2,
    hints: ['가슴이 두근거렸다', '생생한 감정 표현'],
    tip: '💡 "예를 들어 ~처럼"이라고 본보기(Few-shot)를 하나만 보여주면 AI가 내 목소리와 느낌을 그대로 살려줘요!',
    buildGoodAiReply: (a) =>
      `✍️ 내 목소리가 살아있는 독후감으로 다듬었어요! "${a[0]}" 예시처럼 "${a[1]}"을(를) 문장 곳곳에 자연스럽게 녹여 어른 말투가 아닌 나만의 따뜻한 글로 완성했습니다.`,
  },
  {
    id: 6,
    title: 'AI 팩트체크 & 윤리',
    subjectBadge: '🛡️ 디지털 시민성',
    subtitle: 'AI도 거짓 정보(환각)를 만들 수 있어요. 사실 확인과 출처를 꼭 요청해보자!',
    emoji: '🛡️',
    badPrompt: '이순신 장군 이야기 알려줘',
    badAiReply:
      '이순신 장군은 명량해전에서 12척의 배와 비밀 잠수함을 사용해 1,000척을 물리쳤습니다. (사실과 거짓이 뒤섞인 오류 답변!)',
    templateParts: [
      '이순신 장군의 ',
      ' 이야기를 초등학생 눈높이로 알려 줘. 단, ',
      '과 전해 내려오는 이야기를 구분하고 불확실한 내용은 ',
      '해 줘.',
    ],
    blanks: 3,
    hints: ['명량해전', '역사적 사실', '출처 확인 필요 표시'],
    tip: '💡 AI 답변을 그대로 믿지 않고 사실/의견 구분과 출처 확인을 요청하는 것이 똑똑한 AI 시민의 핵심 습관이에요!',
    buildGoodAiReply: (a) =>
      `🔎 "${a[0]}"에 대해 검증된 "${a[1]}"(1597년, 13척의 판옥선, 난중일기 기록)을 먼저 정리했어요. 전해 내려오는 이야기는 따로 구분하고, 추가 검증이 필요한 부분은 "${a[2]}"로 안전하게 안내했습니다.`,
  },
];

// ========== 자유 프롬프트 조립소 블록 ==========
const SANDBOX_BLOCKS = {
  role: ['초등 친절한 선생님', '어린이 과학자', '동화 작가', '역사 해설가', '바이브코딩 멘토'],
  topic: ['독서 토론 질문 만들기', '분수 쉽게 이해하기', '환경 보호 포스터 문구', '우리 지역 역사 발표', '교실 미니게임 아이디어'],
  audience: ['초등 1~2학년', '초등 3~4학년', '초등 5~6학년', '학급 친구들 발표용'],
  format: ['3줄 핵심 요약', '한눈에 보는 비교 표', 'OX 퀴즈 5문제', '대화형 이야기', '단계별 체크리스트'],
  constraint: ['어려운 한자어 빼고 쉽게', '재미있는 비유 1개 포함', '사실과 출처 꼭 구분해서', '300자 이내로 간결하게'],
};

const AI_EXTERNAL_TOOLS = [
  { name: 'ChatGPT 열기', url: 'https://chatgpt.com/', color: 'bg-emerald-600 hover:bg-emerald-700' },
  { name: 'Gemini 열기', url: 'https://gemini.google.com/', color: 'bg-blue-600 hover:bg-blue-700' },
  { name: '뤼튼 열기', url: 'https://wrtn.ai/', color: 'bg-indigo-600 hover:bg-indigo-700' },
];

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    return true;
  } catch {
    return false;
  }
}

// ========== 수료증 PNG 생성 (오프라인 100% 지원 Canvas) ==========
function downloadCertificatePng(studentName: string, className: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 840;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 배경 그라데이션
  const bg = ctx.createLinearGradient(0, 0, 1200, 840);
  bg.addColorStop(0, '#0f1d3d');
  bg.addColorStop(0.5, '#1e3a8a');
  bg.addColorStop(1, '#0f172a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1200, 840);

  // 내부 카드
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(48, 48, 1104, 744, 32);
  ctx.fill();

  // 골드 이중 테두리
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(72, 72, 1056, 696, 22);
  ctx.stroke();

  ctx.strokeStyle = '#fde68a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(86, 86, 1028, 668, 16);
  ctx.stroke();

  // 상단 뱃지
  ctx.fillStyle = '#1e3a8a';
  ctx.font = '700 24px "Pretendard", "Malgun Gothic", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('YSSCHOOL · AI PROMPT PLAYGROUND', 600, 155);

  // 제목
  ctx.fillStyle = '#0f172a';
  ctx.font = '900 58px "Pretendard", "Malgun Gothic", sans-serif';
  ctx.fillText('주니어 프롬프트 엔지니어 수료증', 600, 240);

  // 구분선
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(420, 275);
  ctx.lineTo(780, 275);
  ctx.stroke();

  // 수여자 정보
  if (className.trim()) {
    ctx.fillStyle = '#475569';
    ctx.font = '700 28px "Pretendard", "Malgun Gothic", sans-serif';
    ctx.fillText(className.trim(), 600, 355);
  }

  ctx.fillStyle = '#1e3a8a';
  ctx.font = '900 62px "Pretendard", "Malgun Gothic", sans-serif';
  ctx.fillText(studentName.trim() || '멋진 탐험가', 600, 435);

  // 본문
  ctx.fillStyle = '#334155';
  ctx.font = '600 26px "Pretendard", "Malgun Gothic", sans-serif';
  ctx.fillText('위 학생은 엽쌤스쿨 AI 프롬프트 놀이터 6단계 미션', 600, 520);
  ctx.fillText('(구체성 · 역할 · 조건 · 형식 · 예시 · 팩트체크)을 모두 완주하여', 600, 562);
  ctx.fillText('똑똑하고 책임감 있는 AI 활용 역량을 인증합니다.', 600, 604);

  // 날짜 및 서명
  const today = new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  ctx.fillStyle = '#64748b';
  ctx.font = '600 22px "Pretendard", "Malgun Gothic", sans-serif';
  ctx.fillText(today, 600, 678);

  ctx.fillStyle = '#0f172a';
  ctx.font = '800 28px "Pretendard", "Malgun Gothic", sans-serif';
  ctx.fillText('엽쌤스쿨 (ysschool.vercel.app)', 600, 725);

  const link = document.createElement('a');
  link.download = `AI프롬프트수료증_${(studentName.trim() || '학생').replace(/\s+/g, '_')}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

// ========== 클릭 가능한 6단계 진행 바 ==========
function ProgressBar({
  currentLevel,
  completedIds,
  onSelectLevel,
}: {
  currentLevel: number;
  completedIds: number[];
  onSelectLevel: (idx: number) => void;
}) {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400 mb-3 px-1">
        <span>원하는 레벨을 클릭해 자유롭게 이동할 수 있어요</span>
        <span className="text-amber-600 dark:text-amber-400 font-extrabold">
          완료 {completedIds.length} / {promptLevels.length}
        </span>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {promptLevels.map((lv, i) => {
          const isDone = completedIds.includes(lv.id);
          const isCurrent = i === currentLevel;
          return (
            <button
              key={lv.id}
              type="button"
              onClick={() => onSelectLevel(i)}
              className={`flex flex-col items-center gap-1 p-2.5 rounded-2xl border transition-all cursor-pointer ${
                isCurrent
                  ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-400 dark:border-amber-500 shadow-sm scale-[1.03]'
                  : isDone
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700 hover:border-emerald-400'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <span className="text-xl sm:text-2xl leading-none">
                {isDone ? '⭐' : lv.emoji}
              </span>
              <span
                className={`text-[11px] font-extrabold ${
                  isCurrent
                    ? 'text-amber-700 dark:text-amber-300'
                    : isDone
                      ? 'text-emerald-700 dark:text-emerald-300'
                      : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Lv.{lv.id}
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-full hidden sm:block">
                {lv.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ========== 빈칸 채우기 레벨 (실시간 파워 게이지 + Before/After 비교 + 복사) ==========
function PromptLevel({
  level,
  isLast,
  onComplete,
}: {
  level: LevelData;
  isLast: boolean;
  onComplete: () => void;
}) {
  const [answers, setAnswers] = useState<string[]>(Array(level.blanks).fill(''));
  const [isChecking, setIsChecking] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showHints, setShowHints] = useState<boolean[]>(Array(level.blanks).fill(false));
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const checkTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (checkTimerRef.current) clearTimeout(checkTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const updateAnswer = (index: number, value: string) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const toggleHint = (index: number) => {
    setShowHints((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const applyHint = (index: number) => {
    updateAnswer(index, level.hints[index]);
    setShowHints((prev) => {
      const next = [...prev];
      next[index] = false;
      return next;
    });
  };

  const applyAllHints = () => {
    setAnswers([...level.hints]);
    setShowHints(Array(level.blanks).fill(false));
  };

  const trimmedAnswers = answers.map((a) => a.trim());
  const allFilled = trimmedAnswers.every((a) => a.length > 0);
  const meaningfulCount = trimmedAnswers.filter((a) => a.length >= 2).length;
  const filledCount = trimmedAnswers.filter((a) => a.length > 0).length;
  const powerScore = Math.round(
    ((filledCount / level.blanks) * 60) + ((meaningfulCount / level.blanks) * 40)
  );
  const stars = powerScore >= 90 ? 3 : powerScore >= 55 ? 2 : powerScore > 0 ? 1 : 0;

  const buildPrompt = () => {
    let result = '';
    for (let i = 0; i < level.templateParts.length; i++) {
      result += level.templateParts[i];
      if (i < level.blanks) {
        result += trimmedAnswers[i] || '___';
      }
    }
    return result;
  };

  const handleSubmit = () => {
    if (!allFilled || isChecking) return;
    setIsChecking(true);
    checkTimerRef.current = setTimeout(() => {
      setIsChecking(false);
      setIsSuccess(true);
    }, 650);
  };

  const handleCopyPrompt = async () => {
    const ok = await copyText(buildPrompt());
    if (ok) {
      setCopiedPrompt(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedPrompt(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.3 }}
    >
      {/* 레벨 헤더 */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold mb-3">
          <span>{level.subjectBadge}</span>
        </div>
        <div className="text-4xl sm:text-5xl mb-2">{level.emoji}</div>
        <h3 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white mb-1.5">
          Level {level.id}: {level.title}
        </h3>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 break-keep">
          {level.subtitle}
        </p>
      </div>

      {/* 나쁜 프롬프트 */}
      <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-2xl p-4 sm:p-5 mb-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-base">😕</span>
          <span className="font-bold text-red-600 dark:text-red-400 text-xs sm:text-sm">
            아쉬운 질문 (Before)
          </span>
        </div>
        <p className="text-base sm:text-lg font-bold text-red-700 dark:text-red-300 pl-6">
          &ldquo;{level.badPrompt}&rdquo;
        </p>
      </div>

      {/* 빈칸 채우기 영역 */}
      <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-4 sm:p-6 mb-4">
        <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-base">🚀</span>
            <span className="font-bold text-emerald-700 dark:text-emerald-400 text-xs sm:text-sm">
              똑똑한 질문으로 바꿔보자! (After)
            </span>
          </div>
          {!isSuccess && (
            <button
              type="button"
              onClick={applyAllHints}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-900/40 hover:bg-amber-200 dark:hover:bg-amber-800/60 text-amber-700 dark:text-amber-300 text-[11px] font-bold transition-colors cursor-pointer"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>예시 자동 채우기</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-base sm:text-lg font-medium text-slate-700 dark:text-slate-200 leading-loose pl-1 sm:pl-6">
          &ldquo;
          {level.templateParts.map((part, i) => (
            <span key={i} className="inline-flex items-center gap-1 flex-wrap">
              <span>{part}</span>
              {i < level.blanks && (
                <span className="relative inline-flex items-center gap-1">
                  <input
                    type="text"
                    value={answers[i]}
                    onChange={(e) => updateAnswer(i, e.target.value)}
                    placeholder={`빈칸 ${i + 1}`}
                    aria-label={`Level ${level.id} 빈칸 ${i + 1}`}
                    disabled={isSuccess}
                    className="inline-block w-32 sm:w-40 px-2.5 py-1.5 text-center text-sm sm:text-base font-bold rounded-xl border-2 border-dashed border-amber-400 dark:border-amber-500 bg-white dark:bg-slate-800 text-amber-700 dark:text-amber-300 placeholder:text-amber-300 dark:placeholder:text-amber-600 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 dark:focus:ring-amber-800 focus:outline-none transition-all disabled:opacity-60"
                  />
                  {!isSuccess && (
                    <button
                      type="button"
                      onClick={() => toggleHint(i)}
                      className="flex-shrink-0 p-1.5 rounded-full bg-amber-100 dark:bg-amber-900/50 hover:bg-amber-200 dark:hover:bg-amber-800 text-amber-600 dark:text-amber-400 transition-colors cursor-pointer"
                      title="힌트 보기"
                      aria-label={`빈칸 ${i + 1} 힌트 보기`}
                    >
                      <Lightbulb className="w-4 h-4" />
                    </button>
                  )}
                  <AnimatePresence>
                    {showHints[i] && (
                      <motion.div
                        initial={{ opacity: 0, y: -5, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -5, scale: 0.9 }}
                        className="absolute -top-10 left-0 z-10"
                      >
                        <button
                          type="button"
                          onClick={() => applyHint(i)}
                          className="bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-xl shadow-lg hover:bg-amber-600 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          💡 {level.hints[i]}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </span>
              )}
            </span>
          ))}
          &rdquo;
        </div>
      </div>

      {/* 실시간 프롬프트 파워 게이지 */}
      <div className="mb-4 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
        <div className="flex items-center justify-between text-xs font-bold mb-1.5">
          <span className="text-slate-600 dark:text-slate-300">
            프롬프트 파워 게이지 {'★'.repeat(stars)}{'☆'.repeat(3 - stars)}
          </span>
          <span className={powerScore >= 90 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}>
            {powerScore}점
          </span>
        </div>
        <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              powerScore >= 90
                ? 'bg-gradient-to-r from-emerald-400 to-teal-500'
                : 'bg-gradient-to-r from-amber-400 to-orange-500'
            }`}
            style={{ width: `${powerScore}%` }}
          />
        </div>
        {allFilled && meaningfulCount < level.blanks && !isSuccess && (
          <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>빈칸에 2글자 이상 구체적인 단어를 넣으면 AI 답변이 훨씬 더 정확해져요!</span>
          </p>
        )}
      </div>

      {/* 완성 프롬프트 미리보기 & 원클릭 복사 */}
      {allFilled && (
        <div className="bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 rounded-2xl p-4 sm:p-5 mb-4">
          <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sky-500" />
              <span className="font-bold text-sky-700 dark:text-sky-300 text-xs sm:text-sm">
                내가 완성한 프롬프트
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-slate-700 border border-sky-200 dark:border-sky-700 text-xs font-bold text-sky-700 dark:text-sky-300 transition-colors cursor-pointer"
            >
              {copiedPrompt ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedPrompt ? '복사 완료!' : '프롬프트 복사'}</span>
            </button>
          </div>
          <p className="text-sm sm:text-base font-semibold text-sky-900 dark:text-sky-100 leading-relaxed break-keep">
            &ldquo;{buildPrompt()}&rdquo;
          </p>
        </div>
      )}

      {/* 팁 */}
      <p className="text-center text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-6 bg-slate-100 dark:bg-slate-800/60 rounded-xl px-4 py-2.5 break-keep">
        {level.tip}
      </p>

      {/* 전송 및 Before/After AI 응답 비교 결과 */}
      <div className="flex flex-col items-center">
        <AnimatePresence mode="wait">
          {isChecking ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center gap-2 py-4"
            >
              <div className="w-10 h-10 border-4 border-amber-200 border-t-amber-500 rounded-full animate-spin" />
              <p className="text-amber-600 dark:text-amber-400 font-bold text-sm">
                AI 응답을 비교 생성하는 중...
              </p>
            </motion.div>
          ) : isSuccess ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full space-y-5"
            >
              {/* Before / After AI 답변 비교 카드 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-red-600 dark:text-red-400 mb-2">
                    <span>😕</span>
                    <span>Before · 아쉬운 질문의 AI 답변</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed break-keep">
                    {level.badAiReply}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-sky-50 dark:from-emerald-950/40 dark:to-sky-950/40 border-2 border-emerald-300 dark:border-emerald-700 shadow-sm">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 dark:text-emerald-300 mb-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>After · 내 프롬프트의 AI 답변</span>
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 leading-relaxed break-keep">
                    {level.buildGoodAiReply(trimmedAnswers)}
                  </p>
                </div>
              </div>

              {/* 실제 AI에 붙여넣어 써보기 + 다음 레벨 버튼 */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {AI_EXTERNAL_TOOLS.map((tool) => (
                    <a
                      key={tool.name}
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => void copyText(buildPrompt())}
                      className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-white text-xs font-bold transition-colors ${tool.color}`}
                      title="프롬프트를 자동 복사하고 새 창으로 열기"
                    >
                      <span>{tool.name}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={onComplete}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white font-extrabold text-base px-7 py-3 rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer"
                >
                  <span>{isLast ? '수료증 받기 🏆' : `Level ${level.id + 1} 도전!`}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!allFilled}
              className={`flex items-center gap-2 font-extrabold text-base px-8 py-3.5 rounded-2xl shadow-lg transition-all duration-300 ${
                allFilled
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white hover:shadow-xl hover:scale-[1.02] cursor-pointer'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed'
              }`}
            >
              <Send className="w-4 h-4" />
              <span>Before / After AI 답변 비교하기 🚀</span>
            </button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ========== 자유 프롬프트 조립소 (샌드박스) ==========
function FreePromptSandbox() {
  const [role, setRole] = useState(SANDBOX_BLOCKS.role[0]);
  const [topic, setTopic] = useState(SANDBOX_BLOCKS.topic[0]);
  const [audience, setAudience] = useState(SANDBOX_BLOCKS.audience[2]);
  const [format, setFormat] = useState(SANDBOX_BLOCKS.format[1]);
  const [constraint, setConstraint] = useState(SANDBOX_BLOCKS.constraint[0]);
  const [customDetail, setCustomDetail] = useState('');
  const [copied, setCopied] = useState(false);

  const assembledPrompt = [
    role ? `너는 ${role}이야.` : '',
    audience && topic ? `${audience} 학생을 위해 '${topic}' 내용을 도와줘.` : topic ? `'${topic}'에 대해 알려줘.` : '',
    customDetail.trim() ? `세부 내용: ${customDetail.trim()}` : '',
    format ? `출력 형식은 ${format}으로 정리해 줘.` : '',
    constraint ? `단, ${constraint} 작성해 줘.` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const checklist = [
    { label: '역할', ok: Boolean(role) },
    { label: '대상', ok: Boolean(audience) },
    { label: '주제', ok: Boolean(topic) },
    { label: '출력 형식', ok: Boolean(format) },
    { label: '조건·윤리', ok: Boolean(constraint) },
  ];
  const score = checklist.filter((c) => c.ok).length * 20;

  const handleCopy = async () => {
    const ok = await copyText(assembledPrompt);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
      <div className="text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 text-violet-700 dark:text-violet-300 text-xs font-extrabold mb-2">
          <Wand2 className="w-3.5 h-3.5" />
          <span>블록을 눌러 나만의 프롬프트 만들기</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
          🧩 자유 프롬프트 조립소
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          5가지 핵심 블록을 조합하면 수업·숙제·발표에 바로 쓰는 황금 프롬프트가 완성됩니다.
        </p>
      </div>

      {/* 5단계 블록 선택 */}
      <div className="space-y-4">
        {([
          { label: '1. 역할 (Role)', items: SANDBOX_BLOCKS.role, value: role, setter: setRole, color: 'bg-blue-600 text-white' },
          { label: '2. 대상 (Audience)', items: SANDBOX_BLOCKS.audience, value: audience, setter: setAudience, color: 'bg-emerald-600 text-white' },
          { label: '3. 교과·주제 (Topic)', items: SANDBOX_BLOCKS.topic, value: topic, setter: setTopic, color: 'bg-amber-500 text-white' },
          { label: '4. 출력 형식 (Format)', items: SANDBOX_BLOCKS.format, value: format, setter: setFormat, color: 'bg-violet-600 text-white' },
          { label: '5. 조건·윤리 (Rule)', items: SANDBOX_BLOCKS.constraint, value: constraint, setter: setConstraint, color: 'bg-rose-600 text-white' },
        ] as const).map((group) => (
          <div key={group.label}>
            <p className="text-xs font-extrabold text-slate-600 dark:text-slate-300 mb-2">
              {group.label}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => {
                const active = group.value === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => group.setter(active ? '' : item)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                      active
                        ? `${group.color} border-transparent shadow-sm`
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div>
          <label htmlFor="sandbox-custom-detail" className="block text-xs font-extrabold text-slate-600 dark:text-slate-300 mb-1.5">
            6. 내 생각·세부 주제 직접 추가 (선택)
          </label>
          <input
            id="sandbox-custom-detail"
            type="text"
            value={customDetail}
            onChange={(e) => setCustomDetail(e.target.value)}
            placeholder="예: 여수 이순신 광장 현장체험학습 보고서, 5학년 2학기 국어 단원 등..."
            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>
      </div>

      {/* 조립된 프롬프트 + 체크리스트 */}
      <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-xs font-extrabold text-sky-300">✨ 완성된 나만의 프롬프트</span>
          <div className="flex items-center gap-1.5 flex-wrap">
            {checklist.map((c) => (
              <span
                key={c.label}
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  c.ok ? 'bg-emerald-500/25 text-emerald-300' : 'bg-white/10 text-slate-400'
                }`}
              >
                {c.ok ? '✓' : '·'} {c.label}
              </span>
            ))}
            <span className="ml-1 text-xs font-black text-amber-300">{score}점</span>
          </div>
        </div>

        <p className="text-sm sm:text-base leading-relaxed font-medium text-slate-100 bg-white/10 rounded-xl p-4 break-keep">
          {assembledPrompt || '위 블록을 하나 이상 선택해 프롬프트를 조립해보세요!'}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!assembledPrompt}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-extrabold text-xs sm:text-sm transition-colors cursor-pointer disabled:opacity-40"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? '클립보드에 복사됨!' : '프롬프트 복사하기'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-1.5">
            {AI_EXTERNAL_TOOLS.map((tool) => (
              <a
                key={tool.name}
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => assembledPrompt && void copyText(assembledPrompt)}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-white text-xs font-bold transition-colors ${tool.color}`}
                title="프롬프트 자동 복사 후 새 창 열기"
              >
                <span>{tool.name}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ========== 메인 컴포넌트 ==========
interface PromptPlaygroundSectionProps {
  showHeroHeader?: boolean;
}

export default function PromptPlaygroundSection({
  showHeroHeader = true,
}: PromptPlaygroundSectionProps) {
  const [mode, setMode] = useState<'mission' | 'sandbox'>('mission');
  const [currentLevel, setCurrentLevel] = useState(0);
  const [completedIds, setCompletedIds] = useState<number[]>([]);
  const [showCertificate, setShowCertificate] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [studentClass, setStudentClass] = useState('');

  const handleLevelComplete = useCallback(() => {
    const lvId = promptLevels[currentLevel].id;
    setCompletedIds((prev) => (prev.includes(lvId) ? prev : [...prev, lvId]));
    if (currentLevel >= promptLevels.length - 1) {
      setShowCertificate(true);
    } else {
      setCurrentLevel((prev) => prev + 1);
    }
  }, [currentLevel]);

  const handleRestart = () => {
    setCurrentLevel(0);
    setCompletedIds([]);
    setShowCertificate(false);
  };

  return (
    <div className="space-y-8">
      {/* Intro Header Card */}
      {showHeroHeader && (
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-500 via-orange-600 to-indigo-900 text-white p-6 sm:p-10 shadow-xl border border-amber-400/30">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-yellow-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 border border-white/30 text-xs font-bold text-amber-100">
                <Bot className="w-3.5 h-3.5" />
                <span>6단계 미션 · Before/After 비교 · 자유 조립소 · 수료증</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
                AI 프롬프트 놀이터
              </h2>
              <p className="text-amber-100 text-sm sm:text-base leading-relaxed break-keep">
                구체성·역할·조건·출력 형식·예시·팩트체크까지{' '}
                <strong className="text-yellow-300">6가지 프롬프트 핵심 원칙</strong>을
                Before/After AI 답변 비교와 자유 조립소로 재미있게 익혀보세요!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
              <Link
                href="/playground"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white text-slate-900 font-extrabold text-sm hover:bg-amber-50 transition-all shadow-lg active:scale-95 cursor-pointer"
              >
                <Maximize2 className="w-4 h-4 text-orange-600" />
                <span>전체화면 새 창</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* 모드 전환 탭: 6단계 미션 vs 자유 프롬프트 조립소 */}
      <div className="max-w-3xl mx-auto px-2 sm:px-4">
        <div className="flex items-center justify-center gap-2.5 mb-6 flex-wrap">
          <button
            type="button"
            onClick={() => setMode('mission')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
              mode === 'mission'
                ? 'bg-brand-navy dark:bg-brand-sky text-white dark:text-slate-900 shadow-md'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <Target className="w-4 h-4" />
            <span>6단계 미션 챌린지</span>
            <span className="px-1.5 py-0.5 rounded-md bg-white/20 text-[10px]">
              {completedIds.length}/{promptLevels.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMode('sandbox')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
              mode === 'sandbox'
                ? 'bg-violet-600 text-white shadow-md'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <Wand2 className="w-4 h-4" />
            <span>자유 프롬프트 조립소</span>
            <span className="px-1.5 py-0.5 rounded-md bg-violet-500/20 text-violet-700 dark:text-violet-300 text-[10px]">
              실전
            </span>
          </button>

          {completedIds.length === promptLevels.length && mode === 'mission' && !showCertificate && (
            <button
              type="button"
              onClick={() => setShowCertificate(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-extrabold shadow-md cursor-pointer"
            >
              <Award className="w-4 h-4" />
              <span>수료증 보기</span>
            </button>
          )}
        </div>

        {mode === 'sandbox' ? (
          <FreePromptSandbox />
        ) : (
          <>
            <ProgressBar
              currentLevel={currentLevel}
              completedIds={completedIds}
              onSelectLevel={(idx) => {
                setShowCertificate(false);
                setCurrentLevel(idx);
              }}
            />

            <AnimatePresence mode="wait">
              {showCertificate ? (
                /* 6단계 완주 수료증 발급 카드 */
                <motion.div
                  key="certificate"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border-2 border-amber-300 dark:border-amber-600 p-6 sm:p-10 text-center space-y-6"
                >
                  <div className="text-6xl">🏆</div>
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-extrabold mb-2">
                      6단계 프롬프트 미션 올 클리어!
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                      주니어 프롬프트 엔지니어 수료증
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 break-keep">
                      이름을 입력하면 교실 포트폴리오로 제출·인쇄할 수 있는 수료증 이미지(PNG)를 바로 저장할 수 있어요!
                    </p>
                  </div>

                  {/* 학생 이름 입력 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto text-left">
                    <div>
                      <label htmlFor="cert-class" className="block text-xs font-bold text-slate-500 mb-1">
                        학년·반 (선택)
                      </label>
                      <input
                        id="cert-class"
                        type="text"
                        value={studentClass}
                        onChange={(e) => setStudentClass(e.target.value)}
                        placeholder="예: 5학년 2반"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                      />
                    </div>
                    <div>
                      <label htmlFor="cert-name" className="block text-xs font-bold text-slate-500 mb-1">
                        학생 이름
                      </label>
                      <input
                        id="cert-name"
                        type="text"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder="예: 김한려"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                      />
                    </div>
                  </div>

                  {/* 수료증 실시간 미리보기 */}
                  <div className="max-w-lg mx-auto p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-brand-navy to-slate-900 text-white border-4 border-amber-400/80 shadow-xl">
                    <p className="text-[11px] font-bold tracking-widest text-sky-300 uppercase mb-1">
                      YSSCHOOL AI CERTIFICATE
                    </p>
                    <p className="text-lg sm:text-xl font-black mb-3">
                      주니어 프롬프트 엔지니어 수료증
                    </p>
                    {studentClass.trim() && (
                      <p className="text-xs text-slate-300">{studentClass.trim()}</p>
                    )}
                    <p className="text-2xl sm:text-3xl font-black text-amber-300 my-1">
                      {studentName.trim() || '멋진 탐험가'}
                    </p>
                    <p className="text-xs text-slate-200 leading-relaxed mt-2 break-keep">
                      구체성 · 역할 · 조건 · 출력 형식 · 예시 · 팩트체크 6단계 과정을 모두 완주하였습니다.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => downloadCertificatePng(studentName, studentClass)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-sm shadow-lg cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>수료증 이미지 저장 (PNG)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('sandbox')}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm cursor-pointer"
                    >
                      <Wand2 className="w-4 h-4" />
                      <span>자유 조립소 해보기</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleRestart}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-sm cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>처음부터 다시</span>
                    </button>
                    {!showHeroHeader && (
                      <Link
                        href="/showcase"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-sm"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>에듀테크 쇼케이스</span>
                      </Link>
                    )}
                  </div>
                </motion.div>
              ) : (
                <div
                  key={`level-${currentLevel}`}
                  className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-200 dark:border-slate-800 p-6 sm:p-10"
                >
                  <PromptLevel
                    level={promptLevels[currentLevel]}
                    isLast={currentLevel >= promptLevels.length - 1}
                    onComplete={handleLevelComplete}
                  />
                </div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </div>
  );
}
