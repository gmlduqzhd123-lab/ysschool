'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  X,
  Send,
  Bot,
  Power,
  Sparkles,
  ArrowRight,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { SITE_COUNTS } from '@/data/siteMeta';

const YSCODE_COUNT = SITE_COUNTS.yscodeApps;
const MATERIALS_COUNT = SITE_COUNTS.teachingMaterials;
const ACAPPELLA_COUNT = SITE_COUNTS.acappellaVideos;
const LIBRARY_COUNT = SITE_COUNTS.libraryKnowhow;
const EDUTOOLS_COUNT = SITE_COUNTS.eduTools;

interface Message {
  role: 'bot' | 'user';
  text: string;
  link?: { label: string; href: string };
}

interface QuickChip {
  id: string;
  label: string;
  icon: string;
  query: string;
  category: string;
}

const QUICK_CHIPS: QuickChip[] = [
  { id: 'games', label: `${SITE_COUNTS.learningGames}종 배움게임 추천`, icon: '🎮', query: `${SITE_COUNTS.learningGames}종 배움게임 추천해줘`, category: '게임' },
  { id: 'yscode', label: `개발 웹앱 ${YSCODE_COUNT}종`, icon: '💻', query: '엽쌤 개발 웹앱 알려줘', category: '개발' },
  { id: 'materials', label: `제작 수업 자료 ${MATERIALS_COUNT}종`, icon: '📂', query: '수업 자료 지도안 어디서 받아?', category: '자료' },
  { id: 'morning', label: '아침 교실 전자칠판', icon: '🌅', query: '아침 교실 데스크 어떻게 써?', category: '교실' },
  { id: 'meal', label: '오늘 학교 급식 식단', icon: '🍱', query: '학교 급식 어떻게 확인해?', category: '교실' },
  { id: 'books', label: `엽쌤 저서 ${SITE_COUNTS.publications}권 & 출판`, icon: '📖', query: '출간하신 책 어디서 사?', category: '저서' },
  { id: 'tools', label: '에듀테크 추천 도구함', icon: '🛠️', query: '추천 에듀테크 도구 알려줘', category: '자료' },
  { id: 'training', label: '연수 및 강의 섭외', icon: '✉️', query: '연수 강의 의뢰하고 싶어요', category: '연수' },
  { id: 'acappella', label: `아카펠라 영상 ${ACAPPELLA_COUNT}편`, icon: '🎤', query: '아카펠라 공연 보고 싶어', category: '공연' },
];

const faqData = [
  {
    keywords: ['수업자료', '수업 자료', '지도안', '활동지', 'hwp', 'ppt', '학습지'],
    answer: `국어·독서, 인문·토론, 에듀테크·AI, 예체능·통합, 학급 프로젝트까지 현장에서 바로 쓰는 제작 수업 자료 ${MATERIALS_COUNT}종(HWP·PDF·PPT·Canva·Padlet)을 무료로 받아보실 수 있어요! 📂\n\n📂 제작 수업 자료 ${MATERIALS_COUNT}종 보러가기 → /materials`,
  },
  {
    keywords: ['웹앱', 'yscode', '바이브코딩', '개발', '쇼케이스', '갤러리'],
    answer: `엽쌤이 직접 바이브코딩으로 제작한 교실·수업·학급경영·업무 자동화 웹앱 ${YSCODE_COUNT}종(YScode)을 설치 없이 브라우저에서 바로 실행할 수 있습니다! 💻\n\n💻 엽쌤 개발 웹앱 ${YSCODE_COUNT}종 열기 → /showcase#yscode`,
  },
  {
    keywords: ['게임', '학습게임', '미니게임', '배움', '100종', 'pin', '핀'], // count-literal-ok: 사용자 질문 매칭 키워드
    answer: `2022 개정 교육과정 교과서 단원별 ${SITE_COUNTS.learningGames}종 무설치 배움게임이 준비되어 있습니다! 학생들은 교실에서 3자리 PIN 번호만 입력하면 즉시 게임에 입장할 수 있어요. 🎮\n\n🎯 ${SITE_COUNTS.learningGames}종 배움게임 허브 바로가기 → /showcase#learning-games`,
  },
  {
    keywords: ['연수', '신청', '강의', '섭외', '의뢰', '컨설팅'],
    answer: '연수 및 강의 요청은 이메일(gmlduqzhd@naver.com) 또는 홈페이지 하단 연수 의뢰에서 양식을 원클릭 복사해 문의해주세요! 개념기반 탐구학습, AI·디지털 수업, 학생 책 쓰기 출판 등 다양한 주제의 교원 연수를 진행하고 있습니다. 😊\n\n📄 교원 연수 자료실 보기 → /training',
  },
  {
    keywords: ['책', '구매', '도서', '출판', '부크크', 'yes24', '저서'],
    answer: `엽쌤의 대표 저서 "고학년 독서인문교육, 독서미션으로 끝장내기" 및 학생 출판 프로젝트 도서 ${SITE_COUNTS.publications}권은 YES24, 교보문고, 부크크에서 만나보실 수 있습니다! 📚\n\n📖 저서 & 출판 도서 둘러보기 → /portfolio#publications`,
  },
  {
    keywords: ['아침', '교실', '데스크', '전자칠판', '모닝'],
    answer: '출근 후 3초 만에 전자칠판에 띄우는 교실 전용 데스크입니다! 실시간 대형 시계, 아침 칠판 알림판, 자습 타이머, 펜타토닉 힐링 BGM, 학생 추첨기까지 무광고·무설치로 제공됩니다. 🌅\n\n🖥️ 아침 교실 데스크 풀스크린 실행 → /morning',
  },
  {
    keywords: ['급식', '식단', '밥', '점심', '메뉴'],
    answer: 'NEIS(교육행정정보시스템) 공식 연동으로 전국 모든 초·중·고등학교의 오늘/내일 급식 메뉴와 알레르기 유발 정보를 실시간으로 큰 글씨로 확인할 수 있습니다! 🍱\n\n🍱 급식 확인하러 가기 → /morning',
  },
  {
    keywords: ['자작자작', '글쓰기', '플랫폼'],
    answer: '자작자작은 초등학생 맞춤형 AI 글쓰기 플랫폼으로, 400자 글쓰기부터 학생 책 출판까지 연계되는 엽쌤의 추천 도구입니다! ✍️\n\n🔧 에듀테크 서재 둘러보기 → /library#tools',
  },
  {
    keywords: ['에듀테크', '도구', '프로그램', '서재', '추천 앱'],
    answer: `원클릭 복사 프롬프트가 담긴 AI 실전 노하우 ${LIBRARY_COUNT}종과 무료·로그인 조건 필터·교실 QR 공유를 지원하는 추천 에듀테크 도구함 ${EDUTOOLS_COUNT}종을 모아두었습니다! 🛠️\n\n🔧 에듀테크 나눔 서재 열기 → /library#tools`,
  },
  {
    keywords: ['수영', '수영부', 'hallyoswim', '선수', '감독', '체전', 'step'],
    answer: '2026학년도 여수한려초 수영부 감독교사로 데이터 기반 STEP 지도 모형과 Hallyoswim 관리 앱을 운영했습니다! 전국소년체전 전남 대표 10명 선발(은1·동1), 교육감기 1위, 회장배·광양만배 계영 대회신기록 등 성과를 기록했습니다. 🏊\n\n🏊 수영부 감독 · STEP 연구 보기 → /portfolio#cv-swimming',
  },
  {
    keywords: ['아카펠라', '쇼츠', 'shorts', '노래', '공연', '아카라카', '음악'],
    answer: `전남초등아카펠라교육연구회 "아카라카"에서 2016년부터 ${SITE_COUNTS.acappellaStages}회 이상 무대에 섰습니다! 공연 실황과 최신 쇼츠 영상 ${ACAPPELLA_COUNT}편을 라이트박스로 바로 감상해보세요. 🎵\n\n🎤 아카펠라 공연·쇼츠 ${ACAPPELLA_COUNT}편 보기 → /portfolio#acappella`,
  },
  {
    keywords: ['발명', '영재', '특허'],
    answer: '2022년부터 여수교육지원청 발명교육센터 영재 강사로 인문발명·발명실습을 지도하며, 대한민국 창의력 챔피언 대회 은3·동3팀, 창의도전페스티벌 참가팀 전원 수상 등을 함께했습니다! 💡\n\n🏆 교육 활동 및 발자취 보기 → /portfolio#cv',
  },
  {
    keywords: ['수상', '상', '표창', '실적', 'inai', '동북아'],
    answer: '2026 INAI International AI Awards 은상(Best AI Art), 제6회 동북아역사재단 독후감 공모전 장려상, 2024 수업혁신사례연구대회 전국 2등급(교육부장관표창), 예스24 2년 연속 지도교사상 등 주요 수상 내역을 확인하실 수 있습니다! 🏆\n\n🏅 수상 내역 보기 → /portfolio#hall-of-fame',
  },
  {
    keywords: ['프롬프트', 'ai', '인공지능', '놀이터'],
    answer: '초등학생도 쉽고 재미있게 배우는 AI 프롬프트 놀이터에서 프롬프트 작성법을 미션으로 익혀보세요! 🤖\n\n🎯 AI 프롬프트 놀이터 → /playground',
  },
  {
    keywords: ['안녕', '반갑', '하이', 'hello', 'hi'],
    answer: `반갑습니다! 엽쌤스쿨에 오신 것을 환영해요! 🎉 ${SITE_COUNTS.learningGames}종 배움게임, 개발 웹앱 ${YSCODE_COUNT}종, 수업 자료 ${MATERIALS_COUNT}종, 연수 안내 등 무엇이든 물어보세요!`,
  },
  {
    keywords: ['감사', '고마', '수고', '최고'],
    answer: '방문해주셔서 감사합니다! 선생님과 학생들의 즐거운 학교생활을 언제나 응원합니다. 더 궁금한 점이 있으시면 편하게 말씀해 주세요! 😄',
  },
];

interface BotAnswer {
  text: string;
  link?: { label: string; href: string };
}

function parseAnswer(answer: string): BotAnswer {
  const match = answer.match(/\n\n([^\n]+?)\s*→\s*(\/[^\s]*)\s*$/);
  if (!match) return { text: answer };
  return {
    text: answer.slice(0, match.index).trimEnd(),
    link: { label: match[1].trim(), href: match[2] },
  };
}

function findAnswer(input: string): BotAnswer {
  const lower = input.toLowerCase();
  for (const faq of faqData) {
    if (faq.keywords.some(kw => lower.includes(kw.toLowerCase()))) {
      return parseAnswer(faq.answer);
    }
  }
  return {
    text: '좋은 질문이네요! 😊 더 구체적인 상담이나 자료 요청은 이메일(gmlduqzhd@naver.com)로 남겨주시면 엽쌤이 확인 후 친절히 답변드리겠습니다!',
    link: { label: '📧 연수 및 협업 문의 바로가기', href: '/#contact' },
  };
}

export default function ChatBot() {
  const pathname = usePathname();
  const isMorningDesk = pathname?.startsWith('/morning');
  const [isEnabled, setIsEnabled] = useState(true);
  const [dimmedOnScroll, setDimmedOnScroll] = useState(false);

  useEffect(() => {
    if (isMorningDesk) return;
    let lastY = window.scrollY;
    let stopTimer: ReturnType<typeof setTimeout> | null = null;

    const handleScroll = () => {
      const currY = window.scrollY;
      if (currY > lastY + 12 && currY > 120) {
        setDimmedOnScroll(true);
      } else if (currY < lastY - 8) {
        setDimmedOnScroll(false);
      }
      lastY = currY;
      if (stopTimer) clearTimeout(stopTimer);
      stopTimer = setTimeout(() => setDimmedOnScroll(false), 650);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (stopTimer) clearTimeout(stopTimer);
    };
  }, [isMorningDesk]);
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'bot',
      text: '안녕하세요! 에듀테크 크리에이터 엽쌤 안내봇입니다 🤖\n아래 추천 질문을 누르시거나 궁금한 내용을 편하게 물어보세요!',
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollState = () => {
    if (chipsRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = chipsRef.current;
      setCanScrollLeft(scrollLeft > 2);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 4);
    }
  };

  const handleChipsScroll = (direction: 'left' | 'right') => {
    if (chipsRef.current) {
      const distance = 160;
      chipsRef.current.scrollBy({
        left: direction === 'left' ? -distance : distance,
        behavior: 'smooth',
      });
      setTimeout(checkScrollState, 200);
    }
  };

  const handleChipsWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (chipsRef.current && e.deltaY !== 0) {
      chipsRef.current.scrollLeft += e.deltaY;
      checkScrollState();
    }
  };

  // 메시지 스크롤 자동 이동
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      checkScrollState();
    }
  }, [messages, isTyping, isOpen]);

  const handleDisable = () => {
    setIsOpen(false);
    setIsEnabled(false);
  };

  const handleEnable = () => {
    setIsEnabled(true);
    setIsOpen(true);
  };

  const handleReset = () => {
    setMessages([
      {
        role: 'bot',
        text: '안녕하세요! 에듀테크 크리에이터 엽쌤 안내봇입니다 🤖\n아래 추천 질문을 누르시거나 궁금한 내용을 편하게 물어보세요!',
      },
    ]);
  };

  const handleSend = (text?: string) => {
    const msg = text || input.trim();
    if (!msg || isTyping) return;

    const userMsg: Message = { role: 'user', text: msg };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // 실제 타이핑 느낌의 부드러운 딜레이 (450ms)
    setTimeout(() => {
      const answer = findAnswer(msg);
      setMessages(prev => [...prev, { role: 'bot', ...answer }]);
      setIsTyping(false);
    }, 450);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // 모바일 하단바 등 외부에서 챗봇 열기 이벤트 수신
  useEffect(() => {
    const handleOpenChatbot = () => {
      setIsEnabled(true);
      setIsOpen((prev) => !prev);
    };
    window.addEventListener('open-chatbot', handleOpenChatbot);
    return () => window.removeEventListener('open-chatbot', handleOpenChatbot);
  }, []);

  if (isMorningDesk) return null;

  return (
    <>
      {/* 챗봇 다시 켜기 버튼 (비활성화 상태일 때) */}
      <AnimatePresence>
        {!isEnabled && (
          <motion.button
            type="button"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            whileHover={{ scale: 1.1 }}
            onClick={handleEnable}
            className="fixed bottom-[4.25rem] left-3 sm:bottom-6 sm:left-6 z-40 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-200/90 dark:bg-slate-700/90 backdrop-blur-md text-slate-500 dark:text-slate-400 shadow-md flex items-center justify-center cursor-pointer hover:bg-slate-300 dark:hover:bg-slate-600 hover:text-brand-navy dark:hover:text-brand-sky transition-all group"
            aria-label="채팅봇 다시 켜기"
            title="채팅봇 켜기"
          >
            <Power className="w-4 h-4" />
            <span className="hidden sm:inline absolute left-full ml-2 px-2.5 py-1 rounded-lg bg-slate-800 dark:bg-slate-600 text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              챗봇 켜기
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* 플로팅 챗봇 버튼 (모바일에서는 글씨 가림 방지를 위해 컴팩트 원형 아이콘, 데스크톱에서는 라벨 포함) */}
      <AnimatePresence>
        {isEnabled && !isOpen && (
          <motion.button
            type="button"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className={`fixed bottom-[4.25rem] left-3 sm:bottom-6 sm:left-6 z-40 w-11 h-11 sm:w-auto sm:h-auto sm:px-4 sm:py-3 rounded-full bg-gradient-to-r from-brand-navy via-indigo-600 to-sky-500 text-white shadow-lg shadow-blue-900/25 flex items-center justify-center sm:gap-2.5 cursor-pointer hover:shadow-sky-500/40 transition-all border border-white/25 ${
              dimmedOnScroll ? 'max-sm:opacity-45 max-sm:scale-90' : ''
            }`}
            aria-label="엽쌤 AI 안내봇 열기"
          >
            <div className="relative flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
              <span className="absolute -top-1 -right-1 w-2 h-2 sm:w-2.5 sm:h-2.5 bg-amber-400 rounded-full animate-ping" />
              <span className="absolute -top-1 -right-1 w-2 h-2 sm:w-2.5 sm:h-2.5 bg-amber-400 rounded-full" />
            </div>
            <span className="hidden sm:inline text-sm font-extrabold tracking-tight">
              엽쌤 안내봇
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* 챗봇 대화창 */}
      <AnimatePresence>
        {isEnabled && isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.92 }}
            className="fixed bottom-[4.25rem] left-3 right-3 sm:bottom-6 sm:left-6 sm:right-auto z-50 sm:w-[390px] h-[520px] sm:h-[580px] max-h-[calc(100dvh-5.5rem)] sm:max-h-[85dvh] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200/90 dark:border-slate-800 flex flex-col overflow-hidden backdrop-blur-xl"
            role="dialog"
            aria-label="엽쌤 AI 안내봇"
          >
            {/* 상단 헤더 */}
            <div className="bg-gradient-to-r from-brand-navy via-indigo-700 to-sky-600 p-4 flex items-center justify-between shrink-0 shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/25 shadow-inner">
                  <Bot className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-white font-extrabold text-sm tracking-tight">엽쌤 AI 안내봇</p>
                    <span className="px-1.5 py-0.5 rounded-full bg-emerald-400/25 text-emerald-200 text-[10px] font-bold">LIVE</span>
                  </div>
                  <p className="text-white/80 text-[11px]">무설치 교실자료 & 섭외 빠른 안내</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  className="p-1.5 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="대화 초기화"
                  title="대화 초기화"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleDisable}
                  className="p-1.5 rounded-xl text-white/80 hover:text-amber-200 hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="채팅봇 숨기기"
                  title="챗봇 숨기기"
                >
                  <Power className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="채팅창 닫기"
                  title="닫기"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* 메시지 영역 */}
            <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3.5" aria-live="polite">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-3 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line shadow-sm ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-xs font-medium'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-xs border border-slate-200/60 dark:border-slate-700/60'
                    }`}
                  >
                    {msg.text}

                    {/* 추천 링크 액션 버튼 */}
                    {msg.link && (
                      <div className="mt-3 pt-2.5 border-t border-slate-200/60 dark:border-slate-700/60">
                        <Link
                          href={msg.link.href}
                          onClick={() => setIsOpen(false)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-md transition-all group/btn"
                        >
                          <span>{msg.link.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                        </Link>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* 답변 작성 중 애니메이션 */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-100 dark:bg-slate-800 rounded-2xl px-4 py-2.5 rounded-bl-xs flex items-center gap-1 border border-slate-200/60 dark:border-slate-700/60">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* 원클릭 추천 퀵 칩 섹션 */}
            <div className="px-3 pt-2 pb-2 bg-slate-50/90 dark:bg-slate-800/80 border-t border-slate-200/80 dark:border-slate-800 shrink-0">
              <div className="flex items-center justify-between mb-1.5 px-0.5">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 truncate">
                    자주 묻는 질문 퀵 추천:
                  </span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 font-normal hidden sm:inline">
                    (마우스 휠/스크롤 이동)
                  </span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleChipsScroll('left')}
                    disabled={!canScrollLeft}
                    className="p-1 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 disabled:opacity-25 transition-all cursor-pointer disabled:cursor-not-allowed"
                    title="이전 퀵 추천 보기"
                    aria-label="이전 퀵 추천"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChipsScroll('right')}
                    disabled={!canScrollRight}
                    className="p-1 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 disabled:opacity-25 transition-all cursor-pointer disabled:cursor-not-allowed"
                    title="다음 퀵 추천 보기"
                    aria-label="다음 퀵 추천"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* 칩 가로 스크롤 영역 */}
              <div className="relative">
                <div
                  ref={chipsRef}
                  onScroll={checkScrollState}
                  onWheel={handleChipsWheel}
                  className="flex gap-1.5 overflow-x-auto pb-1 scroll-smooth overscroll-x-contain select-none"
                  style={{
                    scrollbarWidth: 'thin',
                  }}
                >
                  {QUICK_CHIPS.map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => handleSend(chip.query)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-[11px] font-bold whitespace-nowrap shadow-xs transition-all hover:scale-[1.02] active:scale-95 cursor-pointer shrink-0"
                    >
                      <span>{chip.icon}</span>
                      <span>{chip.label}</span>
                    </button>
                  ))}
                </div>

                {/* 우측 추가 컨텐츠 그라데이션 페이드 힌트 */}
                {canScrollRight && (
                  <div
                    onClick={() => handleChipsScroll('right')}
                    className="absolute right-0 top-0 bottom-1 w-6 bg-gradient-to-l from-slate-100 dark:from-slate-800 to-transparent pointer-events-none"
                  />
                )}
              </div>
            </div>

            {/* 메시지 입력창 */}
            <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 shrink-0">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="궁금한 내용을 편하게 입력하세요..."
                  aria-label="안내봇에게 보낼 메시지"
                  className="flex-1 min-w-0 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-500/40 border border-transparent focus:border-blue-500/50 transition-all"
                />
                <button
                  type="button"
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isTyping}
                  aria-label="메시지 보내기"
                  className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white flex items-center justify-center transition-all cursor-pointer shrink-0 disabled:opacity-40 disabled:cursor-not-allowed shadow-md"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
