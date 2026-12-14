import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Header } from '../../../layout/header/header';
import { SurveyService } from '../../../core/services/survey.service';
import { SurveyAnswers } from '../../../core/models/survey.model';
import { SurveyForm } from '../survey-form/survey-form';
import { SurveyResults } from '../survey-results/survey-results';

@Component({
  selector: 'app-survey-page',
  imports: [RouterLink, Header, SurveyForm, SurveyResults],
  templateUrl: './survey-page.html',
  styleUrl: './survey-page.scss',
})
export class SurveyPage {
  protected readonly surveyService = inject(SurveyService);
  private readonly router = inject(Router);

  /** Kommt aus der Route survey/:id (withComponentInputBinding). */
  readonly id = input.required<string>();

  readonly survey = computed(() => {
    this.surveyService.surveys(); // neu berechnen, sobald geladen
    return this.surveyService.getById(this.id());
  });

  readonly responses = computed(() => {
    this.surveyService.responses();
    return this.surveyService.responsesFor(this.id());
  });

  constructor() {
    this.surveyService.load();
  }

  async onSubmit(answers: SurveyAnswers): Promise<void> {
    await this.surveyService.submitResponse(this.id(), answers);
    // wie in Figma: nach dem Absenden zurück zur Startseite
    this.router.navigate(['/']);
  }
}