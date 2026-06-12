import { Check } from "lucide-react";
import type { ChoiceQuestion } from "../questions";

/* 선택형 질문. 선택 강조는 그린(신호용) 대신 밝은 중립 채움(흰색)으로. */
export function ChoiceField({
  question,
  value,
  onSelect,
}: {
  question: ChoiceQuestion;
  value?: string;
  onSelect: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      {question.choices.map((choice) => {
        const selected = value === choice.value;
        return (
          <button
            key={choice.value}
            type="button"
            onClick={() => onSelect(choice.value)}
            aria-pressed={selected}
            className={`flex items-center justify-between gap-3 rounded-2xl px-5 py-4 text-left transition-colors ${
              selected
                ? "bg-foreground text-canvas"
                : "bg-surface-mid text-foreground hover:bg-surface-card"
            }`}
          >
            <span className="flex flex-col gap-0.5">
              <span className="text-[16px] font-bold">{choice.label}</span>
              {choice.hint && (
                <span
                  className={`text-[13px] ${
                    selected ? "text-canvas/60" : "text-muted"
                  }`}
                >
                  {choice.hint}
                </span>
              )}
            </span>
            {selected && <Check className="h-5 w-5 shrink-0" strokeWidth={2.5} aria-hidden />}
          </button>
        );
      })}
    </div>
  );
}
