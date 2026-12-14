import { Component, computed, inject, signal } from '@angular/core';
import { SurveyService } from '../../../core/services/survey.service';
import { SurveyStatus, getSurveyStatus } from '../../../core/models/survey.model';
import { EndingSoonCard } from '../ending-soon-card/ending-soon-card';
import { SurveyListItem } from '../survey-list-item/survey-list-item';

const ALL = 'all';

@Component({
  selector: 'app-your-surveys',
  imports: [EndingSoonCard, SurveyListItem],
  templateUrl: './your-surveys.html',
  styleUrl: './your-surveys.scss',
})
export class YourSurveys {
  private readonly surveyService = inject(SurveyService);
  private readonly surveys = this.surveyService.surveys;

  readonly all = ALL;
  readonly status = signal<SurveyStatus>('active');
  readonly category = signal<string>(ALL);

  readonly categories = computed(() =>
    [...new Set(this.surveys().map((s) => s.category))].sort((a, b) => a.localeCompare(b)),
  );

  readonly endingSoon = computed(() =>
    this.surveys()
      .filter((s) => getSurveyStatus(s) === 'active')
      .sort((a, b) => a.endsAt.localeCompare(b.endsAt))
      .slice(0, 3),
  );

  readonly list = computed(() => {
    const status = this.status();
    const category = this.category();
    return this.surveys()
      .filter((s) => getSurveyStatus(s) === status)
      .filter((s) => category === ALL || s.category === category)
      .sort((a, b) => a.endsAt.localeCompare(b.endsAt));
  });

  setStatus(status: SurveyStatus): void {
    this.status.set(status);
  }

  onCategoryChange(event: Event): void {
    this.category.set((event.target as HTMLSelectElement).value);
  }
}