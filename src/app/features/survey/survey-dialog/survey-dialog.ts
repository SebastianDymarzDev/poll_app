import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { CreateDialogService } from '../../../core/services/create-dialog.service';
import { Header } from '../../../layout/header/header';
import { SurveyService } from '../../../core/services/survey.service';
import { VotedSurveysService } from '../../../core/services/voted-surveys.service';
import { SurveyAnswers } from '../../../core/models/survey.model';
import { SurveyForm } from '../survey-form/survey-form';
import { SurveyResults } from '../survey-results/survey-results';

/** Full-screen dialog to answer a survey and view its results. Opened by the route `/survey/:surveyId`. */
@Component({
  selector: 'app-survey-dialog',
  imports: [Header, SurveyForm, SurveyResults],
  templateUrl: './survey-dialog.html',
  styleUrl: './survey-dialog.scss',
})
export class SurveyDialog {
  protected readonly surveyService = inject(SurveyService);
  protected readonly createDialog = inject(CreateDialogService);
  private readonly votedSurveys = inject(VotedSurveysService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  /** Id of the survey, filled from the route. */
  readonly surveyId = input.required<string>();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  readonly survey = computed(() => {
    return this.surveyService.getById(this.surveyId());
  });

  /** Current selection in the form, not stored yet. Starts empty for every survey. */
  readonly draftAnswers = linkedSignal<string, SurveyAnswers>({
    source: this.surveyId,
    computation: () => ({}),
  });

  /** Whether the user has already voted in this survey. */
  private readonly hasVoted = computed(() => this.votedSurveys.has(this.surveyId()));
  /** Whether the vote was submitted since the dialog was opened. */
  private readonly justVoted = linkedSignal<string, boolean>({
    source: this.surveyId,
    computation: () => false,
  });

  /** Message shown instead of the submit button after voting, otherwise `null`. */
  readonly voteMessage = computed(() => {
    if (!this.hasVoted()) return null;
    return this.justVoted()
      ? 'Thank you! Your vote has been counted.'
      : 'You have already voted in this survey.';
  });

  /** Stored responses plus the current selection as a preview until the vote is submitted. */
  readonly responses = computed(() => {
    const answers = this.draftAnswers();
    const stored = this.surveyService.responsesFor(this.surveyId());
    const hasSelection = Object.values(answers).some((optionIds) => optionIds.length > 0);
    if (!hasSelection || this.hasVoted()) return stored;
    return [...stored, { id: 'draft', surveyId: this.surveyId(), answers }];
  });

  /** Whether the answers are currently being stored. */
  readonly submitting = signal(false);
  readonly submitFailed = signal(false);

  constructor() {
    afterNextRender(() => this.dialog().nativeElement.showModal());
    effect((onCleanup) => onCleanup(this.surveyService.watchResponses(this.surveyId())));
    this.destroyRef.onDestroy(() => this.createDialog.close());
  }

  /** Closes the dialog and returns to the home page. */
  close(): void {
    this.dialog().nativeElement.close();
    this.router.navigate(['/']);
  }

  /** Stores the answers once per survey and shows a message whether it worked. */
  async onSubmit(answers: SurveyAnswers): Promise<void> {
    if (this.submitting() || this.hasVoted()) return;
    this.submitting.set(true);
    this.submitFailed.set(false);
    try {
      await this.surveyService.submitResponse(this.surveyId(), answers);
      this.confirmVote();
    } catch {
      this.submitFailed.set(true);
    } finally {
      this.submitting.set(false);
    }
  }

  /** Remembers the vote and scrolls up to the message. */
  private confirmVote(): void {
    this.votedSurveys.add(this.surveyId());
    this.justVoted.set(true);
    this.dialog().nativeElement.scrollTo({ top: 0, behavior: 'smooth' });
  }
}