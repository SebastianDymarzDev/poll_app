import { Injectable, signal } from '@angular/core';
import { Survey } from '../models/survey.model';
import { MOCK_SURVEYS } from '../data/mock-surveys';

@Injectable({ providedIn: 'root' })
export class SurveyService {
  private readonly _surveys = signal<Survey[]>([]);
  private readonly _loading = signal(false);

  readonly surveys = this._surveys.asReadonly();
  readonly loading = this._loading.asReadonly();

  /**
   * Lädt alle Umfragen. Später hier Supabase anbinden, z. B.:
   *   const { data, error } = await supabase.from('surveys').select('*');
   * und die Zeilen auf das Survey-Interface mappen (ends_at -> endsAt).
   * Die Komponenten bleiben dabei unverändert.
   */
  async load(): Promise<void> {
    this._loading.set(true);
    try {
      this._surveys.set(MOCK_SURVEYS);
    } finally {
      this._loading.set(false);
    }
  }
}