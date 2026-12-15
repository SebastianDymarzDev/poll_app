import { Component, computed, input, signal } from '@angular/core';
import { Survey, SurveyResponse } from '../../../core/models/survey.model';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

interface OptionStat {
  id: string;
  letter: string;
  text: string;
  percent: number;
}

interface QuestionStat {
  id: string;
  text: string;
  options: OptionStat[];
}

@Component({
  selector: 'app-survey-results',
  templateUrl: './survey-results.html',
  styleUrl: './survey-results.scss',
})
export class SurveyResults {
  readonly survey = input.required<Survey>();
  readonly responses = input.required<SurveyResponse[]>();

  readonly hasAnswers = computed(() => this.responses().length > 0);
  /** Nur mobil schaltbar (Button ist auf Desktop ausgeblendet). */
  readonly open = signal(true);

  /**
   * Prozent je Option = Stimmen für die Option / alle Stimmen der Frage.
   * So ergeben die Werte einer Frage zusammen 100 %, auch bei Mehrfachauswahl (wie im Design).
   */
  readonly stats = computed<QuestionStat[]>(() => {
    const responses = this.responses();
    return this.survey().questions.map((q) => {
      const counts = new Map<string, number>();
      for (const r of responses) {
        for (const optionId of r.answers[q.id] ?? []) {
          counts.set(optionId, (counts.get(optionId) ?? 0) + 1);
        }
      }
      const total = [...counts.values()].reduce((sum, n) => sum + n, 0);
      return {
        id: q.id,
        text: q.text,
        options: q.options.map((o, i) => ({
          id: o.id,
          letter: LETTERS[i],
          text: o.text,
          percent: total ? Math.round(((counts.get(o.id) ?? 0) / total) * 100) : 0,
        })),
      };
    });
  });
}