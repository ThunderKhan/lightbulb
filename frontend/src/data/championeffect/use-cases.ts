import content from "./content.json";
export type Job = "all" | "sales" | "support" | "marketing" | "eng" | "hr";
const categories = {
  aws: "sales",
  klarna: "support",
  stripe: "eng",
  zapier: "marketing",
  taisei: "hr",
  randstad: "sales",
  nubank: "support",
  datadog: "eng",
  expedia: "marketing",
  amazonPharmacy: "support",
  morganStanley: "sales",
  spotify: "eng",
  coinbase: "support",
  siemens: "marketing",
  jnj: "hr",
} as const;
export const jobs: Job[] = [
  "all",
  "sales",
  "support",
  "marketing",
  "eng",
  "hr",
];
export const useCases = Object.entries(content.coachLanding.uses.pairs).map(
  ([key, value]) => ({
    key,
    job: categories[key as keyof typeof categories],
    ...value,
  }),
);
export function filterUseCases(job: Job) {
  return job === "all" ? useCases : useCases.filter((item) => item.job === job);
}
export function normalizeReelIndex(index: number, count: number) {
  return count > 0 ? ((index % count) + count) % count : 0;
}
