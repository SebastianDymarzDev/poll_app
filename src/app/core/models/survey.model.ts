export interface SurveyOption {
  id: string;
  text: string;
}

export interface SurveyQuestion {
  id: string;
  text: string;
  /** true: mehrere Antworten möglich, false: genau eine. */
  multiple: boolean;
  options: SurveyOption[];
}

export interface Survey {
  id: string;
  title: string;
  category: string;
  /** ISO-Datum, z. B. "2026-12-15T23:59:59Z", oder null ohne Enddatum. In Supabase später Spalte ends_at (timestamptz, nullable). */
  endsAt: string | null;
  description: string;
  questions: SurveyQuestion[];
}

/** Eine abgeschickte Teilnahme: Frage-ID -> gewählte Options-IDs. */
export type SurveyAnswers = Record<string, string[]>;

export interface SurveyResponse {
  surveyId: string;
  answers: SurveyAnswers;
}

export type SurveyStatus = 'active' | 'past';

export function getSurveyStatus(survey: Survey, now = new Date()): SurveyStatus {
  if (!survey.endsAt) return 'active'; // ohne Enddatum immer aktiv
  return new Date(survey.endsAt).getTime() > now.getTime() ? 'active' : 'past';
}

/** Sortierung nach Enddatum, Umfragen ohne Enddatum ans Ende. */
export function compareByEndsAt(a: Survey, b: Survey): number {
  if (!a.endsAt) return b.endsAt ? 1 : 0;
  if (!b.endsAt) return -1;
  return a.endsAt.localeCompare(b.endsAt);
}

/** Feste Kategorien aus Figma (Create survey). */
export const SURVEY_CATEGORIES = [
  'Team Activities',
  'Health & Wellness',
  'Gaming & Entertainment',
  'Education & Learning',
  'Lifestyle & Preferences',
  'Technology & Innovation',
] as const;

/** Eingaben aus dem Create-Formular. */
export interface SurveyDraft {
  title: string;
  category: string;
  endsAt: string | null;
  description: string;
  questions: { text: string; multiple: boolean; answers: string[] }[];
}