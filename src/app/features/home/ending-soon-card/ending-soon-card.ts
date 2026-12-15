import { Component, inject, input } from '@angular/core';
import { Survey } from '../../../core/models/survey.model';
import { SurveyDialogService } from '../../../core/services/survey-dialog.service';
import { EndsInPipe } from '../../../shared/pipes/ends-in.pipe';

/** Highlighted card of a survey that ends soon. Opens the survey dialog on click. */
@Component({
  selector: 'app-ending-soon-card',
  imports: [EndsInPipe],
  templateUrl: './ending-soon-card.html',
  styleUrl: './ending-soon-card.scss',
})
export class EndingSoonCard {
  protected readonly dialog = inject(SurveyDialogService);

  readonly survey = input.required<Survey>();
}