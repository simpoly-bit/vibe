/* 진행 정도 — 점(●●●○○○) + N / total. "곧 끝난다"는 안심을 준다. */
export function ProgressBar({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-1.5" aria-hidden>
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={`h-2 rounded-full transition-all ${
              i < current ? "w-6 bg-foreground" : "w-2 bg-hairline"
            }`}
          />
        ))}
      </div>
      <span className="text-[14px] font-bold text-muted">
        {current} / {total}
      </span>
    </div>
  );
}
