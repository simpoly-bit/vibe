import { TrendingUp } from "lucide-react";

/* 랜딩 미리보기 3컷 — S005·S007의 실제 카드 언어를 축소 재사용한다. */

function PreviewCard({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-lg bg-surface p-4">
      <div className="h-[88px]">{children}</div>
      <span className="text-[12px] font-bold text-muted">{label}</span>
    </div>
  );
}

/* 목표선 추이 — 더미 추이 점이 목표선 아래로 내려가는 미니 차트 */
function MiniTrend() {
  return (
    <svg viewBox="0 0 160 88" className="h-full w-full" aria-hidden>
      {/* 목표선 (점선) */}
      <line
        x1="6"
        y1="20"
        x2="154"
        y2="64"
        stroke="var(--color-hairline)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      {/* 추이 라인 */}
      <polyline
        points="6,18 36,26 66,30 96,42 126,52 150,58"
        fill="none"
        stroke="var(--color-brand)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[
        [6, 18],
        [36, 26],
        [66, 30],
        [96, 42],
        [126, 52],
        [150, 58],
      ].map(([cx, cy], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={i === 5 ? 3.5 : 2.5}
          fill={i === 5 ? "var(--color-brand)" : "var(--color-foreground)"}
        />
      ))}
    </svg>
  );
}

/* 또래 속 내 위치 — 분포 막대 + 내 위치 마커 */
function MiniPeer() {
  const bars = [22, 38, 58, 80, 64, 46, 30];
  const myIndex = 4;
  return (
    <div className="flex h-full flex-col justify-end gap-2">
      <div className="flex h-[56px] items-end justify-between gap-1">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm"
            style={{
              height: `${h}%`,
              background:
                i === myIndex ? "var(--color-brand)" : "var(--color-surface-card)",
            }}
          />
        ))}
      </div>
      <span className="text-[11px] font-bold text-brand">상위 22%</span>
    </div>
  );
}

/* 잘 가는 중 진단 — 시그니처 on-track 신호 */
function MiniDiagnosis() {
  return (
    <div className="flex h-full flex-col justify-center gap-1.5">
      <span className="inline-flex items-center gap-1 text-[13px] font-bold text-brand">
        <TrendingUp className="h-4 w-4" strokeWidth={2.5} aria-hidden />
        잘 가는 중
      </span>
      <span className="text-[12px] leading-snug text-muted">
        목표선보다 살짝 앞서요.
        <br />
        이 속도면 충분해요.
      </span>
    </div>
  );
}

export function PreviewCards() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <PreviewCard label="목표선 추이">
        <MiniTrend />
      </PreviewCard>
      <PreviewCard label="또래 속 내 위치">
        <MiniPeer />
      </PreviewCard>
      <PreviewCard label="잘 가는 중 진단">
        <MiniDiagnosis />
      </PreviewCard>
    </div>
  );
}
