import { Component, inject, input } from '@angular/core';
import { Survey } from '../../../core/models/survey.model';
import { SurveyDialogService } from '../../../core/services/survey-dialog.service';
import { EndsInPipe } from '../../../shared/pipes/ends-in.pipe';

/** Entry of the survey list. Opens the survey dialog on click. */
@Component({
  selector: 'app-survey-list-item',
  imports: [EndsInPipe],
  templateUrl: './survey-list-item.html',
  styleUrl: './survey-list-item.scss',
})
export class SurveyListItem {
  protected readonly dialog = inject(SurveyDialogService);

  readonly survey = input.required<Survey>();
}