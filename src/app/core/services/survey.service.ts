import { Injectable, signal } from '@angular/core';
import {
  Survey,
  SurveyAnswers,
  SurveyDraft,
  SurveyQuestion,
  SurveyQuestionDraft,
  SurveyResponse,
} from '../models/survey.model';
import { MOCK_SURVEYS } from '../data/mock-surveys';

/** Provides surveys and their responses. Data is kept in memory and lost on reload. */
@Injectable({ providedIn: 'root' })
export class SurveyService {
  private readonly _surveys = signal<Survey[]>([]);
  private readonly _responses = signal<SurveyResponse[]>([]);
  private readonly _loading = signal(false);

  readonly surveys = this._surveys.asReadonly();
  readonly responses = this._responses.asReadonly();
  readonly loading = this._loading.asReadonly();

  /** Loads all surveys. Does nothing if they are already loaded. */
  async load(): Promise<void> {
    if (this._surveys().length) return;
    this._loading.set(true);
    try {
      this._surveys.set(MOCK_SURVEYS);
    } finally {
      this._loading.set(false);
    }
  }

  /**
   * Finds a survey by its id.
   *
   * @returns The survey, or `undefined` if it does not exist.
   */
  getById(id: string): Survey | undefined {
    return this._surveys().find((survey) => survey.id === id);
  }

  /**
   * Collects the responses submitted for a survey.
   *
   * @returns All responses of the given survey, empty if there are none.
   */
  responsesFor(surveyId: string): SurveyResponse[] {
    return this._responses().filter((response) => response.surveyId === surveyId);
  }

  /**
   * Creates a survey from a draft and adds it to the top of the list.
   *
   * @param draft Validated input of the create form.
   * @returns The created survey including its generated ids.
   */
  async createSurvey(draft: SurveyDraft): Promise<Survey> {
    const survey: Survey = {
      id: crypto.randomUUID(),
      title: draft.title,
      category: draft.category,
      endsAt: draft.endsAt,
      description: draft.description,
      questions: draft.questions.map((question, index) => this.createQuestion(question, index)),
    };
    this._surveys.update((surveys) => [survey, ...surveys]);
    return survey;
  }

  /**
   * Converts a drafted question and generates the ids for it and its options.
   *
   * @param draft Question from the create form.
   * @param questionIndex Position of the question within the survey, starting at 0.
   * @returns The question including its generated ids.
   */
  private createQuestion(draft: SurveyQuestionDraft, questionIndex: number): SurveyQuestion {
    const id = `question-${questionIndex + 1}`;
    return {
      id,
      text: draft.text,
      multiple: draft.multiple,
      options: draft.answers.map((answerText, answerIndex) => ({
        id: `${id}-answer-${answerIndex}`,
        text: answerText,
      })),
    };
  }

  /**
   * Stores one participation.
   *
   * @param surveyId Id of the answered survey.
   * @param answers Selected option ids, keyed by question id.
   */
  async submitResponse(surveyId: string, answers: SurveyAnswers): Promise<void> {
    this._responses.update((responses) => [...responses, { surveyId, answers }]);
  }
}