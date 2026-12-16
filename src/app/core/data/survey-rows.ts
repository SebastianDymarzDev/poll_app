import { Survey, SurveyAnswers, SurveyQuestion, SurveyResponse } from '../models/survey.model';

/** Row of the table `surveys`. */
export interface SurveyRow {
  id: string;
  title: string;
  category: string;
  description: string;
  ends_at: string | null;
  questions: SurveyQuestion[];
}

/** Row of the table `responses`. */
export interface ResponseRow {
  id: string;
  survey_id: string;
  answers: SurveyAnswers;
}

/**
 * Converts a database row into a survey.
 *
 * @returns The survey as used in the app.
 */
export function toSurvey(row: SurveyRow): Survey {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    description: row.description,
    endsAt: row.ends_at,
    questions: row.questions,
  };
}

/**
 * Converts a database row into a response.
 *
 * @returns The response as used in the app.
 */
export function toResponse(row: ResponseRow): SurveyResponse {
  return { id: row.id, surveyId: row.survey_id, answers: row.answers };
}