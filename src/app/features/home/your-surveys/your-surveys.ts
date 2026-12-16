import { Component, computed, inject, signal } from '@angular/core';
import { SurveyService } from '../../../core/services/survey.service';
import { SurveyStatus, compareByEndsAt, getSurveyStatus } from '../../../core/models/survey.model';
import { EndingSoonCard } from '../ending-soon-card/ending-soon-card';
import { SurveyListItem } from '../survey-list-item/survey-list-item';
import { ALL_CATEGORIES, CategoryDropdown } from '../category-dropdown/category-dropdown';

/** Survey overview with the surveys ending soon and a filterable list. */
@Component({
  selector: 'app-your-surveys',
  imports: [EndingSoonCard, SurveyListItem, CategoryDropdown],
  templateUrl: './your-surveys.html',
  styleUrl: './your-surveys.scss',
})
export class YourSurveys {
  private readonly surveyService = inject(SurveyService);
  private readonly surveys = this.surveyService.surveys;
  readonly loading = this.surveyService.loading;
  readonly loadFailed = this.surveyService.loadFailed;

  readonly status = signal<SurveyStatus>('active');
  readonly category = signal<string>(ALL_CATEGORIES);

  /** Categories in use, sorted alphabetically. */
  readonly categories = computed(() =>
    [...new Set(this.surveys().map((survey) => survey.category))].sort((first, second) =>
      first.localeCompare(second),
    ),
  );

  /** The three active surveys with the nearest end date. */
  readonly endingSoon = computed(() =>
    this.surveys()
      .filter((survey) => survey.endsAt && getSurveyStatus(survey) === 'active')
      .sort(compareByEndsAt)
      .slice(0, 3),
  );

  /** Surveys matching the selected status and category, sorted by end date. */
  readonly list = computed(() => {
    const status = this.status();
    const category = this.category();
    return this.surveys()
      .filter((survey) => getSurveyStatus(survey) === status)
      .filter((survey) => category === ALL_CATEGORIES || survey.category === category)
      .sort(compareByEndsAt);
  });

  /** Switches between active and past surveys. */
  setStatus(status: SurveyStatus): void {
    this.status.set(status);
  }
}