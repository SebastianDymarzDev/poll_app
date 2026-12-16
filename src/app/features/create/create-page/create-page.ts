import {
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  afterNextRender,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { FormArray, FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { SurveyService } from '../../../core/services/survey.service';
import { SURVEY_CATEGORIES, Survey, SurveyDraft } from '../../../core/models/survey.model';
import { CategoryDropdown } from '../../home/category-dropdown/category-dropdown';
import { Header } from '../../../layout/header/header';
import { SurveyDialogService } from '../../../core/services/survey-dialog.service';
import { LETTERS } from '../../../shared/constants/letters';
import { getToday, notBlank, notInPast } from '../../../shared/validators/form-validators';

/** Minimum number of answers per question. */
const MIN_ANSWERS = 2;
/** Time in milliseconds until the confirmation overlay closes by itself. */
const OVERLAY_DURATION = 3000;

/** Dialog with the form to create and publish a survey. */
@Component({
  selector: 'app-create-page',
  imports: [ReactiveFormsModule, CategoryDropdown, Header],
  templateUrl: './create-page.html',
  styleUrl: './create-page.scss',
})
export class CreatePage {
  private readonly formBuilder = inject(FormBuilder).nonNullable;
  private readonly surveyService = inject(SurveyService);
  private readonly surveyDialog = inject(SurveyDialogService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly injector = inject(Injector);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private overlayTimer?: ReturnType<typeof setTimeout>;

  /** Emits when the dialog should be closed. */
  readonly closed = output<void>();
  readonly letters = LETTERS;
  readonly categories = [...SURVEY_CATEGORIES];
  /** Earliest selectable end date. */
  readonly today = getToday();

  readonly form = this.formBuilder.group({
    title: ['', notBlank],
    endsAt: ['', notInPast],
    category: ['', Validators.required],
    description: [''],
    questions: this.formBuilder.array([this.newQuestion()]),
  });

  /** The published survey, set while the confirmation overlay is visible. */
  readonly published = signal<Survey | null>(null);
  /** Whether the user has tried to publish an incomplete form. */
  readonly publishRejected = signal(false);
  /** Whether the survey is currently being stored. */
  readonly publishing = signal(false);
  readonly publishFailed = signal(false);

  constructor() {
    afterNextRender(() => this.dialog().nativeElement.showModal());
    this.destroyRef.onDestroy(() => clearTimeout(this.overlayTimer));
  }

  /** Form array with all questions. */
  get questions() {
    return this.form.controls.questions;
  }

  /**
   * Gives access to the answers of a question.
   *
   * @returns The form array with the answer controls.
   */
  answersOf(questionIndex: number): FormArray<FormControl<string>> {
    return this.questions.at(questionIndex).controls.answers;
  }

  /**
   * Creates an empty, required answer control.
   *
   * @returns The new form control.
   */
  private newAnswer(): FormControl<string> {
    return this.formBuilder.control('', notBlank);
  }

  /**
   * Creates an empty question with the minimum number of answers.
   *
   * @returns The new form group.
   */
  private newQuestion() {
    return this.formBuilder.group({
      text: ['', notBlank],
      multiple: [false],
      answers: this.formBuilder.array(Array.from({ length: MIN_ANSWERS }, () => this.newAnswer())),
    });
  }

  /** Empties a single field and hides its error message. */
  clear(control: FormControl<string>): void {
    control.reset();
  }

  /** Applies the category selected in the dropdown. */
  setCategory(category: string): void {
    this.form.controls.category.setValue(category);
    this.form.controls.category.markAsTouched();
  }

  /** Appends an empty question. */
  addQuestion(): void {
    this.questions.push(this.newQuestion());
  }

  /** Removes a question. The first one is only reset, since a survey needs at least one question. */
  deleteQuestion(index: number): void {
    if (index === 0) {
      const firstQuestion = this.questions.at(0);
      const answers = firstQuestion.controls.answers;
      while (answers.length > MIN_ANSWERS) answers.removeAt(answers.length - 1);
      firstQuestion.reset();
    } else {
      this.questions.removeAt(index);
    }
  }

  /** Appends an empty answer to the given question. */
  addAnswer(questionIndex: number): void {
    this.answersOf(questionIndex).push(this.newAnswer());
  }

  /** Removes an answer, or only empties it if the minimum number of answers is reached. */
  deleteAnswer(questionIndex: number, answerIndex: number): void {
    const answers = this.answersOf(questionIndex);
    if (answers.length > MIN_ANSWERS) {
      answers.removeAt(answerIndex);
    } else {
      answers.at(answerIndex).reset();
    }
  }

  /**
   * Checks whether a control should be displayed as invalid.
   *
   * @returns `true` if the control is invalid and has been touched.
   */
  isInvalid(control: FormControl<string>): boolean {
    return control.invalid && control.touched;
  }

  /**
   * Checks whether the message for missing answers should be displayed.
   *
   * @returns `true` if at least one answer of the question is displayed as invalid.
   */
  hasInvalidAnswer(questionIndex: number): boolean {
    return this.answersOf(questionIndex).controls.some((answer) => this.isInvalid(answer));
  }

  /** Discards the input and closes the dialog. */
  cancel(): void {
    this.closed.emit();
  }

  /** Closes this dialog and the survey dialog behind it, so the home page is visible. */
  goHome(): void {
    this.surveyDialog.close();
    this.closed.emit();
  }

  /**
   * Creates the survey and shows the confirmation overlay. Shows all error messages if the form is invalid.
   */
  async publish(): Promise<void> {
    if (this.publishing()) return;
    if (this.form.invalid) {
      this.rejectPublish();
      return;
    }
    await this.saveSurvey();
  }

  /** Shows all error messages and moves the focus to the first invalid field. */
  private rejectPublish(): void {
    this.publishRejected.set(true);
    this.form.markAllAsTouched();
    afterNextRender(
      () =>
        this.dialog()
          .nativeElement.querySelector<HTMLElement>('.input--invalid, .category--invalid button')
          ?.focus(),
      { injector: this.injector },
    );
  }

  /** Stores the survey and shows the overlay, or a message if storing fails. */
  private async saveSurvey(): Promise<void> {
    this.publishing.set(true);
    this.publishFailed.set(false);
    try {
      this.published.set(await this.surveyService.createSurvey(this.buildDraft()));
      if (this.destroyRef.destroyed) return;
      this.overlayTimer = setTimeout(() => this.closeOverlay(), OVERLAY_DURATION);
    } catch {
      this.publishFailed.set(true);
    } finally {
      this.publishing.set(false);
    }
  }

  /**
   * Converts the form input. The end date becomes the end of the selected day in local time.
   *
   * @returns The trimmed input as draft.
   */
  private buildDraft(): SurveyDraft {
    const value = this.form.getRawValue();
    return {
      title: value.title.trim(),
      category: value.category,
      endsAt: value.endsAt ? new Date(`${value.endsAt}T23:59:59`).toISOString() : null,
      description: value.description.trim(),
      questions: value.questions.map((question) => ({
        text: question.text.trim(),
        multiple: question.multiple,
        answers: question.answers.map((answer) => answer.trim()),
      })),
    };
  }

  /** Closes the confirmation overlay together with the dialog. */
  closeOverlay(): void {
    clearTimeout(this.overlayTimer);
    this.published.set(null);
    this.closed.emit();
  }
}