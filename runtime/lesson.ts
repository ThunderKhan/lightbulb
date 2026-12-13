export type Topic = "free-fall" | "gradient-descent";
export type Parameters = { massA: number; massB: number; height: number; rate: number; x: number; steps: number };
export type Phase = "reason" | "predict" | "experiment" | "explain" | "transfer" | "review";
export type Lesson = { topic: Topic; phase: Phase; parameters: Parameters; prediction: number | null; transfer: number | null; attempts: number; reasoning: string; explanation: string };
export type Action = { type: "reason" | "explain"; text: string } | { type: "predict" | "transfer"; answer: number } | { type: "set"; parameters: Parameters } | { type: "reset" | "observe" | "retry" | "end" };
export const defaults: Parameters = { massA: 1, massB: 10, height: 19.62, rate: .2, x: 3, steps: 8 };
export const parameterSpecs = {
  massA: ["Mass A (kg)", .1, 100, .1], massB: ["Mass B (kg)", .1, 100, .1],
  height: ["Height (m)", 0, 100, .01], rate: ["Learning rate η", 0, 1.5, .05],
  x: ["Initial x", -5, 5, .1], steps: ["Steps", 1, 20, 1],
} as const;
export const topics = {
  "free-fall": {
    title: "Do heavier objects fall faster?",
    concept: "Mass-independent acceleration in an ideal vacuum",
    prediction: "Two objects of different mass start at the same height. Which arrives first?",
    choices: ["The heavier object", "The lighter object", "Both together"],
    correct: 2,
    transfer: "On the same planet, a 2 kg object and a 50 kg object are released from rest at equal height in a vacuum. Which arrives first?",
    transferChoices: ["The 50 kg object", "Both together", "The 2 kg object"],
    transferCorrect: 1,
    explanation: "In this model, F = mg and F = ma, so acceleration is g regardless of mass. Air resistance is excluded.",
    next: "Compare equal-mass objects with different drag in air.",
  },
  "gradient-descent": {
    title: "What happens when a learning rate is too large?",
    concept: "Step-size stability for f(x) = x²",
    prediction: "Starting at x = 3 with learning rate 1, what happens?",
    choices: ["Loss decreases to zero", "x oscillates without decreasing loss", "x stays at 3"],
    correct: 1,
    transfer: "For f(x) = x², starting at x = −2 with learning rate 1.2, what happens over repeated steps?",
    transferChoices: ["The magnitude grows", "It stays at −2", "It converges to zero"],
    transferCorrect: 0,
    explanation: "The update is x ← (1−2η)x. If x is nonzero, 0 < η < 1 contracts the magnitude, η = 1 oscillates, and η > 1 expands it. η = 0 leaves x unchanged.",
    next: "Explore how curvature changes the stable learning-rate interval.",
  },
} as const;
export function initialLesson(topic: Topic): Lesson {
  return { topic, phase: "reason", parameters: { ...defaults }, prediction: null, transfer: null, attempts: 0, reasoning: "", explanation: "" };
}
export function validParameters(p: Parameters): boolean {
  return !!p && Object.keys(p).length === 6 && Object.entries(parameterSpecs).every(([key,[,min,max]]) => {
    const v = p[key as keyof Parameters];
    return typeof v === "number" && Number.isFinite(v) && v >= min && v <= max;
  }) && Number.isInteger(p.steps);
}
export function freeFall(height: number) {
  const time = Math.sqrt(2 * height / 9.81);
  return { time, velocity: 9.81 * time, displacement: height };
}
export function descent(rate: number, x: number, steps: number) {
  return Array.from({ length: steps + 1 }, (_, k) => {
    const value = x * (1 - 2 * rate) ** k;
    return { k, x: value, loss: value * value };
  });
}
export function reduceLesson(s: Lesson, a: Action): Lesson | null {
  if (a.type === "reason" && s.phase === "reason" && a.text.trim() && a.text.length <= 1000)
    return { ...s, reasoning: a.text.trim(), phase: "predict" };
  if (a.type === "predict" && s.phase === "predict" && Number.isInteger(a.answer) && a.answer >= 0 && a.answer < 3)
    return { ...s, prediction: a.answer, phase: "experiment", parameters: { ...defaults, rate: s.topic === "gradient-descent" ? 1 : defaults.rate } };
  if (a.type === "set" && s.phase === "experiment" && validParameters(a.parameters))
    return { ...s, parameters: { ...a.parameters } };
  if (a.type === "reset" && s.phase === "experiment")
    return { ...s, parameters: { ...defaults, rate: s.topic === "gradient-descent" ? 1 : defaults.rate } };
  if (a.type === "observe" && s.phase === "experiment") return { ...s, phase: "explain" };
  if (a.type === "explain" && s.phase === "explain" && a.text.trim() && a.text.length <= 1000)
    return { ...s, explanation: a.text.trim(), phase: "transfer" };
  if (a.type === "transfer" && s.phase === "transfer" && Number.isInteger(a.answer) && a.answer >= 0 && a.answer < 3)
    return { ...s, transfer: a.answer, attempts: s.attempts + 1, phase: "review" };
  if (a.type === "end" && s.phase !== "review") return { ...s, phase: "review" };
  if (a.type === "retry" && s.phase === "review" && s.transfer !== null && s.transfer !== topics[s.topic].transferCorrect && s.attempts < 5)
    return { ...s, transfer: null, phase: "experiment" };
  return null;
}
export function evidence(s: Lesson) {
  const t = topics[s.topic];
  return { concept: t.concept, predicted: s.prediction === null ? "Not answered" : t.choices[s.prediction],
    predictionCorrect: s.prediction === t.correct,
    transferred: s.transfer === null ? "Not assessed" : t.transferChoices[s.transfer],
    demonstrated: s.transfer !== null && s.transfer === t.transferCorrect,
    attempts: s.attempts, next: t.next };
}
