import { Component, computed, input, model, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Survey, SurveyAnswers, getSurveyStatus } from '../../../core/models/survey.model';
import { LETTERS } from '../../../shared/constants/letters';

/** Displays a survey and collects the answers. */
@Component({
  selector: 'app-survey-form',
  imports: [DatePipe],
  templateUrl: './survey-form.html',
  styleUrl: './survey-form.scss',
})
export class SurveyForm {
  readonly survey = input.required<Survey>();
  /** Whether the answers are being stored, which disables the submit button. */
  readonly submitting = input(false);
  readonly submitFailed = input(false);
  /** Message for users who have voted. Disables the form while it is set. */
  readonly voteMessage = input<string | null>(null);
  /** Emits the selected answers on submit. */
  readonly submitted = output<SurveyAnswers>();
  /** Emits when the close button is clicked, which is only visible on mobile. */
  readonly closed = output<void>();

  readonly letters = LETTERS;
  /** Current selection. Shared with the dialog, so the results can show a live preview. */
  readonly answers = model<SurveyAnswers>({});

  readonly isActive = computed(() => getSurveyStatus(this.survey()) === 'active');

  /** Whether the survey is active, not being submitted and every question has at least one answer. */
  readonly canSubmit = computed(() => {
    const answers = this.answers();
    return (
      this.isActive() &&
      !this.submitting() &&
      this.survey().questions.length > 0 &&
      this.survey().questions.every((question) => (answers[question.id] ?? []).length > 0)
    );
  });

  /**
   * Checks whether an option is selected.
   *
   * @returns `true` if the option is part of the current answers.
   */
  isChecked(questionId: string, optionId: string): boolean {
    return (this.answers()[questionId] ?? []).includes(optionId);
  }

  /**
   * Selects or deselects an option.
   *
   * @param questionId Id of the question.
   * @param optionId Id of the clicked option.
   * @param multiple Whether the question allows several options. If not, the previous selection is replaced.
   */
  toggle(questionId: string, optionId: string, multiple: boolean): void {
    this.answers.update((allAnswers) => {
      const currentSelection = allAnswers[questionId] ?? [];
      let nextSelection: string[];
      if (multiple) {
        nextSelection = currentSelection.includes(optionId)
          ? currentSelection.filter((selectedId) => selectedId !== optionId)
          : [...currentSelection, optionId];
      } else {
        nextSelection = currentSelection.includes(optionId) ? [] : [optionId];
      }
      return { ...allAnswers, [questionId]: nextSelection };
    });
  }

  /** Emits the answers. They stay selected, so nothing is lost if storing fails. */
  submit(): void {
    if (!this.canSubmit()) return;
    this.submitted.emit(this.answers());
  }
}