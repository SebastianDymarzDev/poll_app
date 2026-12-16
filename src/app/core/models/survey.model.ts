/** A selectable answer of a question. */
export interface SurveyOption {
  id: string;
  text: string;
}

/** A question with its selectable options. */
export interface SurveyQuestion {
  id: string;
  text: string;
  /** Whether several options can be selected. */
  multiple: boolean;
  options: SurveyOption[];
}

/** A published survey. */
export interface Survey {
  id: string;
  title: string;
  category: string;
  /** End date as ISO string, `null` if the survey never ends. */
  endsAt: string | null;
  description: string;
  questions: SurveyQuestion[];
}

/** Selected option ids, keyed by question id. */
export type SurveyAnswers = Record<string, string[]>;

/** One submitted participation. */
export interface SurveyResponse {
  id: string;
  surveyId: string;
  answers: SurveyAnswers;
}

/** `past` once the end date has been reached, otherwise `active`. */
export type SurveyStatus = 'active' | 'past';

/**
 * Determines whether a survey is still running. Surveys without an end date are always active.
 *
 * @param survey Survey to check.
 * @param now Reference date, defaults to the current time.
 * @returns `active` or `past`.
 */
export function getSurveyStatus(survey: Survey, now = new Date()): SurveyStatus {
  if (!survey.endsAt) return 'active';
  return new Date(survey.endsAt).getTime() > now.getTime() ? 'active' : 'past';
}

/**
 * Compare function that sorts by end date, earliest first. Surveys without an end date come last.
 *
 * @returns A negative number if the first survey comes first, a positive number if the second one does, otherwise 0.
 */
export function compareByEndsAt(firstSurvey: Survey, secondSurvey: Survey): number {
  if (!firstSurvey.endsAt) return secondSurvey.endsAt ? 1 : 0;
  if (!secondSurvey.endsAt) return -1;
  return firstSurvey.endsAt.localeCompare(secondSurvey.endsAt);
}

/** Categories available when creating a survey. */
export const SURVEY_CATEGORIES = [
  'Team Activities',
  'Health & Wellness',
  'Gaming & Entertainment',
  'Education & Learning',
  'Lifestyle & Preferences',
  'Technology & Innovation',
] as const;

/** Question of a draft, its answers have no ids yet. */
export interface SurveyQuestionDraft {
  text: string;
  multiple: boolean;
  answers: string[];
}

/** Input of the create form, before ids are assigned. */
export interface SurveyDraft {
  title: string;
  category: string;
  endsAt: string | null;
  description: string;
  questions: SurveyQuestionDraft[];
}