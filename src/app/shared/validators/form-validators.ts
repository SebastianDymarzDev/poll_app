import { formatDate } from '@angular/common';
import { AbstractControl, ValidationErrors } from '@angular/forms';

/**
 * Formats the current day like the value of a date input.
 *
 * @returns Today in local time, e.g. "2026-12-31".
 */
export function getToday(): string {
  return formatDate(new Date(), 'yyyy-MM-dd', 'en-US');
}

/**
 * Validator for required text. Unlike `Validators.required` it also rejects input that only contains spaces.
 *
 * @returns The error `blank`, or `null` if the text is valid.
 */
export function notBlank(control: AbstractControl<string>): ValidationErrors | null {
  return control.value.trim() ? null : { blank: true };
}

/**
 * Validator for an optional date. Today is allowed.
 *
 * @returns The error `pastDate`, or `null` if the date is empty or valid.
 */
export function notInPast(control: AbstractControl<string>): ValidationErrors | null {
  return control.value && control.value < getToday() ? { pastDate: true } : null;
}
