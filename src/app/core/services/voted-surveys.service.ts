import { Injectable, signal } from '@angular/core';

/** Key of the entry in the local storage of the browser. */
const STORAGE_KEY = 'poll-app-voted-surveys';

/** Remembers in this browser which surveys the user has already voted in, since there is no login. */
@Injectable({ providedIn: 'root' })
export class VotedSurveysService {
  private readonly surveyIds = signal(this.read());

  constructor() {
    // Fired when another tab has changed the storage
    window.addEventListener('storage', () => this.surveyIds.set(this.read()));
  }

  /**
   * Checks whether the user has already voted in a survey.
   *
   * @returns `true` if a vote was submitted in this browser.
   */
  has(surveyId: string): boolean {
    return this.surveyIds().includes(surveyId);
  }

  /** Remembers a vote. If the storage is blocked, it is only remembered until the page is reloaded. */
  add(surveyId: string): void {
    this.surveyIds.update((surveyIds) => [...surveyIds, surveyId]);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.surveyIds()));
    } catch {
      console.warn('The vote could not be remembered in this browser.');
    }
  }

  /**
   * Reads the stored ids.
   *
   * @returns The ids of all surveys voted in, empty if there are none or the storage is blocked.
   */
  private read(): string[] {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    } catch {
      return [];
    }
  }
}