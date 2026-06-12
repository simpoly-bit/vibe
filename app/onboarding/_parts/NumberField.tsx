import type { NumberQuestion } from "../questions";

/* 숫자 입력형 질문 — 큰 입력 + 단위. 범위 밖이면 담백한 인라인 안내. */
export function NumberField({
  question,
  value,
  onChange,
  error,
}: {
  question: NumberQuestion;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className={`flex items-baseline gap-2 rounded-xl border bg-surface-mid px-5 py-4 transition-colors ${
          error ? "border-error" : "border-faint focus-within:border-brand"
        }`}
      >
        <input
          type="text"
          inputMode="numeric"
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9.]/g, ""))}
          placeholder={question.placeholder}
          autoFocus
          aria-label={question.title}
          aria-invalid={Boolean(error)}
          className="w-full bg-transparent text-[32px] font-bold tracking-tight text-foreground outline-none placeholder:text-faint"
        />
        <span className="shrink-0 text-[18px] font-bold text-muted">
          {question.unit}
        </span>
      </div>
      {error && <p className="px-1 text-[13px] text-error">{error}</p>}
    </div>
  );
}
