import { Component, inject, signal } from '@angular/core';
import { FormArray, FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { SurveyService } from '../../../core/services/survey.service';
import { SURVEY_CATEGORIES, Survey } from '../../../core/models/survey.model';
import { CategoryDropdown } from '../../home/category-dropdown/category-dropdown';
import { Header } from '../../../layout/header/header';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const MIN_ANSWERS = 2;

@Component({
  selector: 'app-create-page',
  imports: [ReactiveFormsModule, CategoryDropdown, Header],
  templateUrl: './create-page.html',
  styleUrl: './create-page.scss',
})
export class CreatePage {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly surveyService = inject(SurveyService);
  private readonly router = inject(Router);
  private readonly location = inject(Location);

  readonly letters = LETTERS;
  readonly categories = [...SURVEY_CATEGORIES];

  readonly form = this.fb.group({
    title: ['', Validators.required],
    endsAt: [''],
    category: ['', Validators.required],
    description: [''],
    questions: this.fb.array([this.newQuestion()]),
  });

  /** Nach dem Veröffentlichen: zeigt das Overlay, Schließen öffnet die Umfrage. */
  readonly published = signal<Survey | null>(null);

  get questions() {
    return this.form.controls.questions;
  }

  answersOf(questionIndex: number): FormArray<FormControl<string>> {
    return this.questions.at(questionIndex).controls.answers;
  }

  private newAnswer(): FormControl<string> {
    return this.fb.control('', Validators.required);
  }

  private newQuestion() {
    return this.fb.group({
      text: ['', Validators.required],
      multiple: [false],
      answers: this.fb.array(Array.from({ length: MIN_ANSWERS }, () => this.newAnswer())),
    });
  }

  // ---------- Felder leeren / hinzufügen / löschen ----------

  clear(control: FormControl<string>): void {
    control.setValue('');
  }

  setCategory(category: string): void {
    this.form.controls.category.setValue(category);
    this.form.controls.category.markAsTouched();
  }

  addQuestion(): void {
    this.questions.push(this.newQuestion());
  }

  /** Frage 1 wird nur geleert, alle weiteren werden entfernt (laut Figma-Notiz). */
  deleteQuestion(index: number): void {
    if (index === 0) {
      const first = this.questions.at(0);
      first.controls.text.setValue('');
      first.controls.multiple.setValue(false);
      const answers = first.controls.answers;
      while (answers.length > MIN_ANSWERS) answers.removeAt(answers.length - 1);
      answers.controls.forEach((a) => a.setValue(''));
    } else {
      this.questions.removeAt(index);
    }
  }

  addAnswer(questionIndex: number): void {
    this.answersOf(questionIndex).push(this.newAnswer());
  }

  /** Antworten werden entfernt, solange mehr als zwei da sind, sonst nur geleert. */
  deleteAnswer(questionIndex: number, answerIndex: number): void {
    const answers = this.answersOf(questionIndex);
    if (answers.length > MIN_ANSWERS) {
      answers.removeAt(answerIndex);
    } else {
      answers.at(answerIndex).setValue('');
    }
  }

  isInvalid(control: FormControl<string>): boolean {
    return control.invalid && control.touched;
  }

  // ---------- Abbrechen / Veröffentlichen ----------

  cancel(): void {
    this.goBack();
  }

  async publish(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    const survey = await this.surveyService.createSurvey({
      title: value.title.trim(),
      category: value.category,
      // <input type="date"> liefert "yyyy-mm-dd", Ende des Tages in lokaler Zeit
      endsAt: value.endsAt ? new Date(`${value.endsAt}T23:59:59`).toISOString() : null,
      description: value.description.trim(),
      questions: value.questions.map((q) => ({
        text: q.text.trim(),
        multiple: q.multiple,
        answers: q.answers.map((a) => a.trim()),
      })),
    });
    this.published.set(survey);
  }

  /** Overlay schließen: zurück zur Seite, von der aus "Create" geöffnet wurde. */
  closeOverlay(): void {
    this.published.set(null);
    this.goBack();
  }

  /**
   * Zurück innerhalb der App. Wurde /create direkt aufgerufen (kein Vorgänger in der App),
   * geht es zur Startseite, statt die App zu verlassen.
   */
  private goBack(): void {
    const state = this.location.getState() as { navigationId?: number } | null;
    if ((state?.navigationId ?? 1) > 1) {
      this.location.back();
    } else {
      this.router.navigate(['/']);
    }
  }
}