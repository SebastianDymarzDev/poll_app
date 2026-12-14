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
  /** ISO-Datum, z. B. "2026-12-15T23:59:59Z". In Supabase später Spalte ends_at (timestamptz). */
  endsAt: string;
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
  return new Date(survey.endsAt).getTime() > now.getTime() ? 'active' : 'past';
}