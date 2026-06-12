/* S002 온보딩 설문 — 목표 제안·또래 비교에 필요한 최소 정보 6개.
   순서: 성별 → 나이 → 키 → 현재 몸무게 → 활동량 → 목표 방향. */

export type ChoiceQuestion = {
  id: string;
  type: "choice";
  title: string;
  choices: { value: string; label: string; hint?: string }[];
};

export type NumberQuestion = {
  id: string;
  type: "number";
  title: string;
  unit: string;
  placeholder: string;
  min: number;
  max: number;
};

export type Question = ChoiceQuestion | NumberQuestion;

export const questions: Question[] = [
  {
    id: "gender",
    type: "choice",
    title: "성별이 어떻게 되세요?",
    choices: [
      { value: "female", label: "여성" },
      { value: "male", label: "남성" },
    ],
  },
  {
    id: "age",
    type: "number",
    title: "나이가 어떻게 되세요?",
    unit: "세",
    placeholder: "29",
    min: 14,
    max: 100,
  },
  {
    id: "height",
    type: "number",
    title: "키가 어떻게 되세요?",
    unit: "cm",
    placeholder: "172",
    min: 120,
    max: 220,
  },
  {
    id: "weight",
    type: "number",
    title: "지금 몸무게는 어떻게 되세요?",
    unit: "kg",
    placeholder: "72",
    min: 30,
    max: 200,
  },
  {
    id: "activity",
    type: "choice",
    title: "평소 활동량은 어떤가요?",
    choices: [
      { value: "low", label: "거의 안 움직여요", hint: "앉아서 보내는 시간이 길어요" },
      { value: "mid", label: "가볍게 움직여요", hint: "가끔 걷거나 가벼운 운동을 해요" },
      { value: "high", label: "활발하게 움직여요", hint: "자주 운동하거나 많이 걸어요" },
    ],
  },
  {
    id: "goal",
    type: "choice",
    title: "어떤 목표를 잡고 싶으세요?",
    choices: [
      { value: "lose", label: "체중을 줄이고 싶어요" },
      { value: "maintain", label: "지금 체중을 유지하고 싶어요" },
    ],
  },
];
