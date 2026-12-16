import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Survey } from '../../../core/models/survey.model';
import { EndsInPipe } from '../../../shared/pipes/ends-in.pipe';

/** Entry of the survey list. Links to the survey. */
@Component({
  selector: 'app-survey-list-item',
  imports: [RouterLink, EndsInPipe],
  templateUrl: './survey-list-item.html',
  styleUrl: './survey-list-item.scss',
})
export class SurveyListItem {
  readonly survey = input.required<Survey>();
}