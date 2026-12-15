import { Component, inject } from '@angular/core';
import { Header } from '../../../layout/header/header';
import { Hero } from '../hero/hero';
import { YourSurveys } from '../your-surveys/your-surveys';
import { SurveyDialog } from '../../survey/survey-dialog/survey-dialog';
import { SurveyService } from '../../../core/services/survey.service';
import { SurveyDialogService } from '../../../core/services/survey-dialog.service';

/** Home page. Also hosts the survey dialog. */
@Component({
  selector: 'app-home',
  imports: [Header, Hero, YourSurveys, SurveyDialog],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly surveyService = inject(SurveyService);
  protected readonly dialog = inject(SurveyDialogService);

  constructor() {
    this.surveyService.load();
  }
}