"use client";

import { Agentation } from "agentation";

/* 개발 모드에서만 렌더되는 Agentation 주석 도구.
   AI 코딩 에이전트가 화면에 실시간 주석을 달 수 있게 한다(클라이언트·데스크톱 전용).
   프로덕션 빌드에서는 NODE_ENV 분기로 제거된다. */
export function AgentationDev() {
  if (process.env.NODE_ENV !== "development") return null;
  return <Agentation />;
}
