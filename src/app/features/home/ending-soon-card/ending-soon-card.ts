import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Survey } from '../../../core/models/survey.model';
import { EndsInPipe } from '../../../shared/pipes/ends-in.pipe';

/** Highlighted card of a survey that ends soon. Links to the survey. */
@Component({
  selector: 'app-ending-soon-card',
  imports: [RouterLink, EndsInPipe],
  templateUrl: './ending-soon-card.html',
  styleUrl: './ending-soon-card.scss',
})
export class EndingSoonCard {
  readonly survey = input.required<Survey>();
}