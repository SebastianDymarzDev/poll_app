import { Component, computed, inject, signal } from '@angular/core';
import { SurveyService } from '../../../core/services/survey.service';
import { SurveyStatus, compareByEndsAt, getSurveyStatus } from '../../../core/models/survey.model';
import { EndingSoonCard } from '../ending-soon-card/ending-soon-card';
import { SurveyListItem } from '../survey-list-item/survey-list-item';
import { ALL_CATEGORIES, CategoryDropdown } from '../category-dropdown/category-dropdown';

@Component({
  selector: 'app-your-surveys',
  imports: [EndingSoonCard, SurveyListItem, CategoryDropdown],
  templateUrl: './your-surveys.html',
  styleUrl: './your-surveys.scss',
})
export class YourSurveys {
  private readonly surveyService = inject(SurveyService);
  private readonly surveys = this.surveyService.surveys;

  readonly status = signal<SurveyStatus>('active');
  readonly category = signal<string>(ALL_CATEGORIES);

  readonly categories = computed(() =>
    [...new Set(this.surveys().map((s) => s.category))].sort((a, b) => a.localeCompare(b)),
  );

  readonly endingSoon = computed(() =>
    this.surveys()
      .filter((s) => s.endsAt && getSurveyStatus(s) === 'active')
      .sort(compareByEndsAt)
      .slice(0, 3),
  );

  readonly list = computed(() => {
    const status = this.status();
    const category = this.category();
    return this.surveys()
      .filter((s) => getSurveyStatus(s) === status)
      .filter((s) => category === ALL_CATEGORIES || s.category === category)
      .sort(compareByEndsAt);
  });

  setStatus(status: SurveyStatus): void {
    this.status.set(status);
  }
}