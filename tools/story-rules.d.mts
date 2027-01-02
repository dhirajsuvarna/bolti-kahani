export interface StagePlan {
  english: string;
  script: string;
  confirmed?: boolean;
  letters: string;
  stages: { stage: number; joined?: 'doubled' | 'any'; adds: string[][] }[];
  leftOut?: Record<string, string>;
}
export interface Found {
  problems: string[];
  suggestions: string[];
}
export const SCRIPTS: Record<string, number>;
export function problemsInPlan(plan: StagePlan): string[];
export function checkStory(plan: StagePlan, story: unknown, options?: { draft?: boolean }): Found;
export function unitsOf(text: string): string[];
