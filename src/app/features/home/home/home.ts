import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../../../layout/header/header';
import { Hero } from '../hero/hero';
import { YourSurveys } from '../your-surveys/your-surveys';
import { SurveyService } from '../../../core/services/survey.service';
import { CreatePage } from '../../create/create-page/create-page';
import { CreateDialogService } from '../../../core/services/create-dialog.service';

/** Home page. Also hosts the create dialog and the survey dialog, which is opened by a child route. */
@Component({
  selector: 'app-home',
  imports: [RouterOutlet, Header, Hero, YourSurveys, CreatePage],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly surveyService = inject(SurveyService);
  protected readonly createDialog = inject(CreateDialogService);

  constructor() {
    this.surveyService.load();
  }
}