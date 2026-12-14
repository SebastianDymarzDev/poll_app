import { Component, inject } from '@angular/core';
import { Header } from '../../../layout/header/header';
import { Hero } from '../hero/hero';
import { YourSurveys } from '../your-surveys/your-surveys';
import { SurveyService } from '../../../core/services/survey.service';

@Component({
  selector: 'app-home',
  imports: [Header, Hero, YourSurveys],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly surveyService = inject(SurveyService);

  constructor() {
    this.surveyService.load();
  }
}