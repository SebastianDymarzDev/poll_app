import {
  Component,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../../../layout/header/header';
import { SurveyService } from '../../../core/services/survey.service';
import { SurveyAnswers } from '../../../core/models/survey.model';
import { SurveyForm } from '../survey-form/survey-form';
import { SurveyResults } from '../survey-results/survey-results';

/** Full-screen dialog to answer a survey and view its results. */
@Component({
  selector: 'app-survey-dialog',
  imports: [RouterLink, Header, SurveyForm, SurveyResults],
  templateUrl: './survey-dialog.html',
  styleUrl: './survey-dialog.scss',
})
export class SurveyDialog {
  protected readonly surveyService = inject(SurveyService);

  readonly surveyId = input.required<string>();
  /** Emits when the dialog has been closed. */
  readonly closed = output<void>();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  readonly survey = computed(() => {
    return this.surveyService.getById(this.surveyId());
  });

  readonly responses = computed(() => {
    return this.surveyService.responsesFor(this.surveyId());
  });

  constructor() {
    afterNextRender(() => this.dialog().nativeElement.showModal());
  }

  /**
   * Closes the dialog. Emits right away because the native `close` event is fired with a delay,
   * which is only relied on when closing with Escape.
   */
  close(): void {
    this.dialog().nativeElement.close();
    this.closed.emit();
  }

  /** Stores the answers and closes the dialog. */
  async onSubmit(answers: SurveyAnswers): Promise<void> {
    await this.surveyService.submitResponse(this.surveyId(), answers);
    this.close();
  }
}