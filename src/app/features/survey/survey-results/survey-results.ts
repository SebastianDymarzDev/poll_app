import { Component, computed, input, signal } from '@angular/core';
import { Survey, SurveyQuestion, SurveyResponse } from '../../../core/models/survey.model';
import { LETTERS } from '../../../shared/constants/letters';

/** Share of votes for a single option. */
interface OptionStat {
  id: string;
  letter: string;
  text: string;
  percent: number;
}

/** Result of a question, prepared for the template. */
interface QuestionStat {
  id: string;
  text: string;
  options: OptionStat[];
}

/** Displays the results of a survey as bars. */
@Component({
  selector: 'app-survey-results',
  templateUrl: './survey-results.html',
  styleUrl: './survey-results.scss',
})
export class SurveyResults {
  readonly survey = input.required<Survey>();
  readonly responses = input.required<SurveyResponse[]>();

  readonly hasAnswers = computed(() => this.responses().length > 0);
  /** Whether the results are expanded. Can only be toggled on small screens. */
  readonly open = signal(true);

  /** Result of every question. */
  readonly stats = computed(() =>
    this.survey().questions.map((question) => this.buildQuestionStat(question)),
  );

  /**
   * Calculates the share of each option in all votes for the question. The shares add up to
   * about 100 %, even if several options can be selected.
   *
   * @returns The question with the percentage of each option.
   */
  private buildQuestionStat(question: SurveyQuestion): QuestionStat {
    const votesByOption = this.countVotes(question.id);
    const totalVotes = [...votesByOption.values()].reduce((sum, votes) => sum + votes, 0);
    return {
      id: question.id,
      text: question.text,
      options: question.options.map((option, optionIndex) => ({
        id: option.id,
        letter: LETTERS[optionIndex],
        text: option.text,
        percent: this.toPercent(votesByOption.get(option.id) ?? 0, totalVotes),
      })),
    };
  }

  /**
   * Counts how often each option of a question was selected.
   *
   * @returns Number of votes, keyed by option id. Options without votes are missing.
   */
  private countVotes(questionId: string): Map<string, number> {
    const votesByOption = new Map<string, number>();
    for (const response of this.responses()) {
      for (const optionId of response.answers[questionId] ?? []) {
        votesByOption.set(optionId, (votesByOption.get(optionId) ?? 0) + 1);
      }
    }
    return votesByOption;
  }

  /**
   * Calculates a rounded percentage.
   *
   * @returns The percentage, 0 if there are no votes at all.
   */
  private toPercent(votes: number, totalVotes: number): number {
    return totalVotes ? Math.round((votes / totalVotes) * 100) : 0;
  }
}