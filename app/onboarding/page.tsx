"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronLeft } from "lucide-react";
import { questions } from "./questions";
import { ProgressBar } from "./_parts/ProgressBar";
import { ChoiceField } from "./_parts/ChoiceField";
import { NumberField } from "./_parts/NumberField";

/* S002 — 온보딩 설문. 한 화면 한 질문씩, 진행 정도를 보여주며 6개를 받는다.
   마지막 답 후 → S003 목표 제안(/goal, 다음 스프린트). 더미 입력만 다룬다. */
export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const question = questions[step];
  const isLast = step === questions.length - 1;
  const value = answers[question.id] ?? "";

  const error = useMemo(() => {
    if (question.type !== "number" || value === "") return undefined;
    const n = Number(value);
    if (Number.isNaN(n) || n < question.min || n > question.max) {
      return `${question.min}~${question.max} 사이로 입력해 주세요`;
    }
    return undefined;
  }, [question, value]);

  const canProceed = value !== "" && !error;

  const setAnswer = (next: string) =>
    setAnswers((prev) => ({ ...prev, [question.id]: next }));

  const handleNext = () => {
    if (!canProceed) return;
    if (isLast) {
      router.push("/goal");
      return;
    }
    setStep((s) => s + 1);
  };

  const handleBack = () => {
    if (step === 0) {
      router.push("/");
      return;
    }
    setStep((s) => s - 1);
  };

  return (
    <div className="flex min-h-screen flex-col px-6 py-6 sm:px-10">
      <header className="mx-auto flex w-full max-w-[34rem] items-center gap-3">
        <button
          type="button"
          onClick={handleBack}
          aria-label="이전으로"
          className="-ml-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-mid hover:text-foreground"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={2.5} aria-hidden />
        </button>
        <div className="flex-1">
          <ProgressBar current={step + 1} total={questions.length} />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[34rem] flex-1 flex-col justify-center py-10">
        <h1 className="mb-8 text-[26px] font-bold leading-snug tracking-tight sm:text-[28px]">
          {question.title}
        </h1>

        {question.type === "choice" ? (
          <ChoiceField
            question={question}
            value={answers[question.id]}
            onSelect={(v) => {
              setAnswer(v);
              if (!isLast) setStep((s) => s + 1);
            }}
          />
        ) : (
          <NumberField
            question={question}
            value={value}
            onChange={setAnswer}
            error={error}
          />
        )}
      </main>

      <footer className="mx-auto flex w-full max-w-[34rem] flex-col items-center gap-4">
        <button
          type="button"
          onClick={handleNext}
          disabled={!canProceed}
          className={`label-track flex w-full items-center justify-center gap-2 rounded-full py-4 text-[16px] font-bold transition-transform ${
            canProceed
              ? "bg-brand text-on-brand hover:scale-[1.02]"
              : "cursor-not-allowed bg-surface-mid text-faint"
          }`}
        >
          {isLast ? "목표 보기" : "다음"}
          <ArrowRight className="h-5 w-5" strokeWidth={2.5} aria-hidden />
        </button>
        <p className="text-[14px] text-muted">언제든 바꿀 수 있어요</p>
      </footer>
    </div>
  );
}
