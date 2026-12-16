import { Injectable, signal } from '@angular/core';

/** Holds whether the dialog to create a survey is open. */
@Injectable({ providedIn: 'root' })
export class CreateDialogService {
  private readonly _isOpen = signal(false);
  readonly isOpen = this._isOpen.asReadonly();

  /** Opens the dialog. */
  open(): void {
    this._isOpen.set(true);
  }

  /** Closes the dialog. */
  close(): void {
    this._isOpen.set(false);
  }
}