import { Injectable, signal } from '@angular/core';

/** Holds which survey is currently open in the dialog. */
@Injectable({ providedIn: 'root' })
export class SurveyDialogService {
  private readonly _surveyId = signal<string | null>(null);
  /** Id of the open survey, `null` while the dialog is closed. */
  readonly surveyId = this._surveyId.asReadonly();

  /** Opens the dialog for the given survey. */
  open(surveyId: string): void {
    this._surveyId.set(surveyId);
  }

  /** Closes the dialog. */
  close(): void {
    this._surveyId.set(null);
  }
}