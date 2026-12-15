import { Injectable, signal } from '@angular/core';
import { Survey, SurveyAnswers, SurveyDraft, SurveyResponse } from '../models/survey.model';
import { MOCK_SURVEYS } from '../data/mock-surveys';

@Injectable({ providedIn: 'root' })
export class SurveyService {
  private readonly _surveys = signal<Survey[]>([]);
  private readonly _responses = signal<SurveyResponse[]>([]);
  private readonly _loading = signal(false);

  readonly surveys = this._surveys.asReadonly();
  readonly responses = this._responses.asReadonly();
  readonly loading = this._loading.asReadonly();

  /**
   * Lädt alle Umfragen. Später hier Supabase anbinden, z. B.:
   *   const { data, error } = await supabase.from('surveys').select('*');
   * und die Zeilen auf das Survey-Interface mappen (ends_at -> endsAt).
   * Die Komponenten bleiben dabei unverändert.
   */
  async load(): Promise<void> {
    if (this._surveys().length) return; // schon geladen
    this._loading.set(true);
    try {
      this._surveys.set(MOCK_SURVEYS);
    } finally {
      this._loading.set(false);
    }
  }

  getById(id: string): Survey | undefined {
    return this._surveys().find((s) => s.id === id);
  }

  responsesFor(surveyId: string): SurveyResponse[] {
    return this._responses().filter((r) => r.surveyId === surveyId);
  }

  /** Legt eine neue Umfrage an und gibt sie zurück. Später: insert in Supabase-Tabelle surveys. */
  async createSurvey(draft: SurveyDraft): Promise<Survey> {
    const id = crypto.randomUUID();
    const survey: Survey = {
      id,
      title: draft.title,
      category: draft.category,
      endsAt: draft.endsAt,
      description: draft.description,
      questions: draft.questions.map((q, qi) => ({
        id: `q${qi + 1}`,
        text: q.text,
        multiple: q.multiple,
        options: q.answers.map((text, ai) => ({ id: `q${qi + 1}-${ai}`, text })),
      })),
    };
    this._surveys.update((list) => [survey, ...list]);
    return survey;
  }

  /** Speichert eine Teilnahme. Später: insert in Supabase-Tabelle responses. */
  async submitResponse(surveyId: string, answers: SurveyAnswers): Promise<void> {
    this._responses.update((list) => [...list, { surveyId, answers }]);
  }
}