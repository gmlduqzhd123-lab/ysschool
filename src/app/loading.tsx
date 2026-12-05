export default function Loading() {
  return (
    <div
      className="min-h-[70vh] pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto animate-pulse"
      role="status"
      aria-label="화면을 불러오는 중입니다"
    >
      <div className="h-7 w-40 rounded-full bg-slate-200 dark:bg-slate-800 mb-4" />
      <div className="h-11 w-2/3 max-w-lg rounded-2xl bg-slate-200 dark:bg-slate-800 mb-3" />
      <div className="h-5 w-full max-w-2xl rounded-xl bg-slate-200/80 dark:bg-slate-800/80 mb-10" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="h-56 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="h-5 w-20 rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="h-6 w-3/4 rounded-xl bg-slate-200 dark:bg-slate-800" />
              <div className="h-4 w-full rounded-lg bg-slate-100 dark:bg-slate-800/70" />
            </div>
            <div className="h-10 w-full rounded-xl bg-slate-100 dark:bg-slate-800/80" />
          </div>
        ))}
      </div>
      <span className="sr-only">불러오는 중...</span>
    </div>
  );
}
