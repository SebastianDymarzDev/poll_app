import { Component, input } from '@angular/core';
import { Survey } from '../../../core/models/survey.model';
import { EndsInPipe } from '../../../shared/pipes/ends-in.pipe';

@Component({
  selector: 'app-ending-soon-card',
  imports: [EndsInPipe],
  templateUrl: './ending-soon-card.html',
  styleUrl: './ending-soon-card.scss',
})
export class EndingSoonCard {
  readonly survey = input.required<Survey>();
}