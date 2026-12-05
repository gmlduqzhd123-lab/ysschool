export default function MorningLoading() {
  return (
    <div
      className="min-h-screen w-full bg-[#0f291e] text-emerald-50 flex flex-col items-center justify-center gap-4"
      role="status"
      aria-label="아침 교실 데스크를 불러오는 중입니다"
    >
      <div className="font-mono font-black text-4xl sm:text-6xl tracking-wider text-amber-300/80 animate-pulse">
        --:--:--
      </div>
      <p className="text-sm font-semibold opacity-75">아침 교실 데스크를 준비하고 있어요...</p>
    </div>
  );
}
