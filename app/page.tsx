import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "./_components/Logo";
import { PreviewCards } from "./_components/landing/PreviewCards";

/* S001 — 랜딩(환영). "기록앱이 아니라 진단 대시보드"임을 전하고 가입 없이 온보딩으로 보낸다. */
export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between px-6 py-5 sm:px-10">
        <Logo />
        {/* 재방문자: 로그인 → S005 대시보드(기록 있음) */}
        <Link
          href="/dashboard"
          className="rounded-full bg-surface-mid px-4 py-2 text-[14px] font-bold text-foreground transition-transform hover:scale-[1.04]"
        >
          로그인
        </Link>
      </header>

      <main className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-10">
        <div className="mx-auto flex w-full max-w-[60rem] flex-col gap-10">
          <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
            <h1 className="text-balance text-[28px] font-normal leading-tight tracking-tight sm:text-[40px]">
              기록하는 앱 말고,
              <br />
              잘 가고 있는지 한눈에 확인하는
              <br />
              <span className="font-bold">다이어트 대시보드</span>
            </h1>

            <div className="flex flex-col items-center gap-3 sm:items-start">
              <Link
                href="/onboarding"
                className="label-track inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-[16px] font-bold text-on-brand transition-transform hover:scale-[1.04]"
              >
                30초 만에 내 목표 받기
                <ArrowRight className="h-5 w-5" strokeWidth={2.5} aria-hidden />
              </Link>
              <p className="text-[14px] text-muted">
                가입 없이 바로 · 나이/몸무게만
              </p>
            </div>
          </div>

          <PreviewCards />
        </div>
      </main>
    </div>
  );
}
