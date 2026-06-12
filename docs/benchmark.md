# 벤치마크 리서치 — 핏메이트(FitMate)

> Vibe UX · benchmark-research 산출물
> 조사일: 2026-06-12
> 기반: docs/idea.md

## 한 줄 요약
다이어트 앱 시장은 ① 칼로리·식단 기록의 정밀함(인아웃·Simple·MacroFactor)과 ② 친구·그룹의 소셜 동기부여(BetterTogether·제때)로 양분돼 있지만, **"최소 입력 → 개인화 목표 → 추이 진단 → '나와 비슷한 조건의 사람들' 속 내 위치"** 를 한 화면에서 깔끔하게 보여주는 곳은 비어 있다.

## 경쟁·참고 서비스 한눈에 보기

### 직접 경쟁 (Direct)
| # | 서비스 | URL | 한 줄 포지셔닝 | 타깃 | 가격 |
|---|--------|-----|--------------|------|------|
| 1 | 인아웃 (InOut) | [apps.apple.com](https://apps.apple.com/kr/app/id1599210729) | AI 다이어트 코치 + 식단·운동·체중 기록 올인원, 다이어트 배틀/그룹 랭킹 | 국내 다이어트 기록 1위(140만 DL, '24.3 기준) 일반 사용자 | 무료 + 인앱결제(별도 확인 필요) |
| 2 | 제때 | [apps.apple.com](https://apps.apple.com/kr/app/id6502585057) | **같은 성별·몸무게·생활 패턴끼리 묶이는** 다이어트 그룹/매칭 | 함께·소셜로 동기를 얻으려는 전체 이용가 | 무료 + 인앱(₩500~₩3,700) |
| 3 | 체중 메이트 | [Google Play](https://play.google.com/store/apps/details?id=com.kthdd.weightMate) | 체중·눈바디·식단·운동을 빠르게 기록, 기간별 변화 그래프 | 간편 기록·추이 확인이 핵심인 사용자 | 무료(인앱 추정) |
| 4 | BetterTogether | [bettertogether-app.com](https://www.bettertogether-app.com/) | 친구·가족·동료와 그룹 챌린지 + 리더보드로 함께 감량 | 친구/가족/직장 그룹, 전 연령 | 무료 + 프리미엄(별도 확인 필요) |
| 5 | Simple (AI Weight Loss) | [simple.life](https://simple.life/) | "Simplify the way you lose weight" — AI 코치 Avo™가 계획을 실시간 조정 | 글로벌 일반 사용자 | 무료 티어 + 구독제 |

### 간접 경쟁·대체재 / 참고 레퍼런스
| # | 서비스 | URL | 왜 참고하는가 | 겹치는 지점 |
|---|--------|-----|--------------|------------|
| 1 | 인바디 앱 | (idea.md 출발점) | 우리가 "복잡해서 불편하다"고 정의한 바로 그 대상. 데이터는 많지만 위계가 없음 | 신체 데이터 기록·추이 |
| 2 | 사이즈잇 | [apps.apple.com](https://apps.apple.com/kr/app/id1513882131) | **연령별 평균 사이즈와 비교**해 건강상태를 알려줌 → 또래 비교의 단순 버전 | 또래 비교 |
| 3 | MacroFactor | [macrofactor.com](https://macrofactor.com/macrofactor/) | 실제 체중 추이를 역산해 **목표를 주간 자동 보정**하는 적응형 알고리즘 | 개인화 목표·추이 기반 진단 |
| 4 | Noom | [noom.com](https://www.noom.com/lose-weight/) | 심리·행동과학 기반 코칭으로 "왜·어떻게"를 설명하는 진단형 접근 | 진단·동기부여 |

## 핵심 기능 비교
핏메이트 idea.md의 6개 핵심 기능을 기준축으로 둔 비교.

| 기능/측면 | 인아웃 | 제때 | 체중 메이트 | Simple/MacroFactor | 핏메이트(우리) |
|----------|--------|------|------------|--------------------|--------------|
| 가벼운 온보딩(최소 입력) | △ 기록 항목 많음 | ○ 프로필 매칭용 입력 | ◎ 체중 위주로 가벼움 | △ 설문 길다 | **◎ 최소만 친근하게** |
| 개인화 목표+달성일 제안 | ○ 추천 칼로리 | △ | ✕ | ◎ 적응형 보정(MF) | **◎ 목표+날짜 제안** |
| 생활 습관 추천 | ○ AI 코치 | △ 퀘스트 | ✕ | ◎ | **○ 운동·식단 실천 항목** |
| 간편 기록 | △ 항목 많음 | ○ | ◎ | ○ | **◎ 빠른 재방문 기록** |
| 추이 시각화 + 진단 | ○ 그래프+AI | △ | ○ 그래프만 | ◎ 진단형 | **◎ 추이+'잘 가는지' 진단** |
| 또래 비교(나이·체중) | ○ 그룹 배틀/랭킹 | ◎ 조건 매칭 그룹 | ✕ | ✕ | **◎ 비슷한 조건 속 내 위치** |
| 정보 위계(깔끔함) | ✕ 정보 과다 | ○ | ○ | ○ | **◎ 스포티파이형 위계** |

(◎ 강함 / ○ 있음 / △ 약함·부분 / ✕ 없음)

## 관찰 — 잘하는 점 / 아쉬운 점
- **인아웃**: 기록·AI 코치·그룹 배틀까지 다 갖춘 국내 1위. / 다 담은 만큼 입력·화면이 무겁고, "내가 봐야 할 것만" 골라 보기 어렵다 — 핏메이트가 풀려는 정보 과부하 문제를 그대로 안고 있다.
- **제때**: "같은 조건끼리 묶는" 또래 매칭이 우리 또래 비교와 가장 가까운 발상. / 다만 **소셜(채팅·친구)** 중심이라, 혼자 조용히 "내 위치만" 확인하려는 사람에겐 부담. 데이터 비교가 아니라 커뮤니티가 핵심.
- **체중 메이트**: 가벼운 기록과 기간별 그래프는 깔끔. / 목표 제안·진단·또래 비교가 없어 "기록장"에 머문다.
- **BetterTogether**: 리더보드·그룹 챌린지의 소셜 동기부여가 명확. / 아는 사람과의 경쟁이라, "익명의 비슷한 조건 사람들과의 비교"와는 다르다. 개인화 목표 진단은 약함.
- **MacroFactor/Simple**: 추이 기반 목표 자동 보정·AI 진단이 강점(우리 진단 기능의 벤치마크). / 또래 비교가 전혀 없고, 칼로리·매크로 추적이 무거워 "가볍게 시작"과 거리가 멀다.

## 참고 이미지
| 파일 | 무엇인지 | 출처 |
|------|----------|------|
| images/01.webp | BetterTogether 메인 대시보드(주간 목표·스토리) | [bettertogether-app.com](https://www.bettertogether-app.com/wp-content/uploads/2024/09/Home-with-Story315.png.webp) |
| images/02.png | BetterTogether 로고 | [bettertogether-app.com](https://www.bettertogether-app.com/wp-content/uploads/2024/10/BT-Full-Color-Small@2x-8.png) |

## 우리의 차별 프레이밍 ← 이 리서치의 결론
경쟁은 둘 중 하나에 치우쳐 있다 — **(A) 기록·칼로리의 정밀함**(인아웃·MacroFactor·Simple)이거나 **(B) 친구·그룹의 소셜 동기부여**(제때·BetterTogether). 둘 다 핏메이트가 정의한 핵심 불편(정보 과부하, 시작 피로, "잘 가고 있나"에 대한 명확한 진단 부재)을 충분히 풀지 못한다.

- **빈틈/기회:** "최소 입력 → 개인화 목표 → 추이 진단 → **익명의 비슷한 조건 사람들 사이 내 위치**"를 *한 화면에서 깔끔하게* 보여주는 곳이 없다. 또래 비교는 있어도 소셜(채팅/친구) 형태(제때·BetterTogether)이거나, 진단·목표는 있어도 무거운 기록형(MacroFactor·Simple)이다.
- **우리의 자리(포지셔닝):** **"기록하는 앱이 아니라, 내가 잘 가고 있는지 한눈에 진단해주는 다이어트 대시보드."** 인바디의 데이터를 스포티파이의 정보 위계로 다시 짠 버전.
- **차별 포인트:**
  1. **가볍게 시작 + 강한 진단** — 최소 입력으로 시작하되, "잘 가는 중/이걸 보완하자"는 진단을 또렷하게. (가벼움은 체중메이트, 진단은 MacroFactor — 둘을 합치는 자리)
  2. **소셜 없는 또래 비교** — 친구·채팅 없이 "나와 비슷한 조건의 사람들 속 내 위치"만 익명·데이터로. 동기부여는 얻되 소셜 피로는 없게.

## 출처
- [밀리그램 - App Store](https://apps.apple.com/kr/app/id1514163957)
- [인아웃 - App Store](https://apps.apple.com/kr/app/id1599210729)
- [제때 - 친구와 함께하는 다이어트 - App Store](https://apps.apple.com/kr/app/id6502585057)
- [체중 메이트 - Google Play](https://play.google.com/store/apps/details?id=com.kthdd.weightMate)
- [사이즈잇 - App Store](https://apps.apple.com/kr/app/id1513882131)
- [BetterTogether](https://www.bettertogether-app.com/)
- [Simple](https://simple.life/)
- [Noom](https://www.noom.com/lose-weight/)
- [MacroFactor](https://macrofactor.com/macrofactor/)
