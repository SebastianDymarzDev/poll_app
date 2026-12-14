export interface Survey {
  id: string;
  title: string;
  category: string;
  /** ISO-Datum, z. B. "2026-12-15T23:59:59Z". In Supabase später Spalte ends_at (timestamptz). */
  endsAt: string;
}

export type SurveyStatus = 'active' | 'past';

export function getSurveyStatus(survey: Survey, now = new Date()): SurveyStatus {
  return new Date(survey.endsAt).getTime() > now.getTime() ? 'active' : 'past';
}