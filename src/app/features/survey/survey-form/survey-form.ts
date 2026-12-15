import { Component, computed, input, output, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Survey, SurveyAnswers, getSurveyStatus } from '../../../core/models/survey.model';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

@Component({
  selector: 'app-survey-form',
  imports: [DatePipe, RouterLink],
  templateUrl: './survey-form.html',
  styleUrl: './survey-form.scss',
})
export class SurveyForm {
  readonly survey = input.required<Survey>();
  readonly submitted = output<SurveyAnswers>();

  readonly letters = LETTERS;
  readonly answers = signal<SurveyAnswers>({});

  readonly isActive = computed(() => getSurveyStatus(this.survey()) === 'active');

  /** Absenden erst, wenn jede Frage mindestens eine Antwort hat. */
  readonly canSubmit = computed(() => {
    const answers = this.answers();
    return (
      this.isActive() &&
      this.survey().questions.length > 0 &&
      this.survey().questions.every((q) => (answers[q.id] ?? []).length > 0)
    );
  });

  isChecked(questionId: string, optionId: string): boolean {
    return (this.answers()[questionId] ?? []).includes(optionId);
  }

  toggle(questionId: string, optionId: string, multiple: boolean): void {
    this.answers.update((all) => {
      const current = all[questionId] ?? [];
      let next: string[];
      if (multiple) {
        next = current.includes(optionId)
          ? current.filter((id) => id !== optionId)
          : [...current, optionId];
      } else {
        next = current.includes(optionId) ? [] : [optionId];
      }
      return { ...all, [questionId]: next };
    });
  }

  submit(): void {
    if (!this.canSubmit()) return;
    this.submitted.emit(this.answers());
    this.answers.set({});
  }
}