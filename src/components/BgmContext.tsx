'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
  ReactNode,
} from 'react';

interface BgmContextType {
  isPlaying: boolean;
  volume: number;
  toggleBgm: () => void;
  playBgm: () => Promise<void>;
  pauseBgm: () => void;
  setVolume: (vol: number) => void;
  title: string;
}

const DEFAULT_VOLUME = 0.2; // 사이트 첫 접속 시 기본 볼륨 20%
const OUTPUT_GAIN_SCALE = 0.5; // 실제 오디오 출력 게인 계수 (UI 표시는 유지하되 실제 소리 크기를 50% 수준으로 감쇄)

function toActualAudioVolume(uiVolume: number): number {
  return Math.max(0, Math.min(1, uiVolume * OUTPUT_GAIN_SCALE));
}

function getSavedOrInitialVolume(): number {
  if (typeof window === 'undefined') return DEFAULT_VOLUME;
  try {
    const savedVol = localStorage.getItem('ys_bgm_volume');
    if (savedVol !== null) {
      const parsed = parseFloat(savedVol);
      if (!isNaN(parsed) && parsed >= 0 && parsed <= 1) {
        return parsed;
      }
    }
  } catch {
    // localStorage 접근 불가 환경 예외 처리
  }
  return DEFAULT_VOLUME;
}

const BgmContext = createContext<BgmContextType>({
  isPlaying: false,
  volume: DEFAULT_VOLUME,
  toggleBgm: () => {},
  playBgm: async () => {},
  pauseBgm: () => {},
  setVolume: () => {},
  title: '엽쌤스쿨 배경음악',
});

export function BgmProvider({ children }: { children: ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // 1. 초기 볼륨 복원 및 오디오 요소 볼륨 동기화 (자동 재생 없이 클릭 시에만 재생해 초기 1.9MB 트래픽 및 교실 스피커 오출력 방지)
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const currentVol = getSavedOrInitialVolume();
      setVolumeState(currentVol);
      if (audioRef.current) {
        audioRef.current.volume = toActualAudioVolume(currentVol);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const setVolume = useCallback((val: number) => {
    const clamped = Math.max(0, Math.min(1, val));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = toActualAudioVolume(clamped);
    }
    try {
      localStorage.setItem('ys_bgm_volume', clamped.toString());
    } catch {
      // ignore
    }
  }, []);

  const playBgm = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      sessionStorage.removeItem('ys_bgm_disabled');
      audio.volume = toActualAudioVolume(volume);
      await audio.play();
      setIsPlaying(true);
    } catch (err) {
      console.warn('BGM 재생 실패:', err);
      setIsPlaying(false);
    }
  }, [volume]);

  const pauseBgm = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setIsPlaying(false);
    try {
      sessionStorage.setItem('ys_bgm_disabled', 'true');
    } catch {
      // ignore
    }
  }, []);

  const toggleBgm = useCallback(() => {
    if (isPlaying) {
      pauseBgm();
    } else {
      playBgm();
    }
  }, [isPlaying, pauseBgm, playBgm]);

  return (
    <BgmContext.Provider
      value={{
        isPlaying,
        volume,
        toggleBgm,
        playBgm,
        pauseBgm,
        setVolume,
        title: '엽쌤스쿨 배경음악',
      }}
    >
      {/* 전역 지속 오디오 엘리먼트 (사용자 클릭 시 온디맨드 로드·재생) */}
      <audio
        ref={(el) => {
          audioRef.current = el;
          if (el) {
            el.volume = toActualAudioVolume(getSavedOrInitialVolume());
          }
        }}
        src="/audio/bgm.mp3"
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />
      {children}
    </BgmContext.Provider>
  );
}

export function useBgm() {
  return useContext(BgmContext);
}
