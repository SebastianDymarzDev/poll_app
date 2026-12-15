import { Pipe, PipeTransform } from '@angular/core';

const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

/** Formats an end date as remaining time, e.g. "Ends in 3 Days". */
@Pipe({ name: 'endsIn' })
export class EndsInPipe implements PipeTransform {
  /**
   * @param endsAt End date as ISO string, or `null` if there is none.
   * @returns The remaining time, "Ended" or "No end date".
   */
  transform(endsAt: string | null): string {
    if (!endsAt) return 'No end date';
    const days = Math.ceil((new Date(endsAt).getTime() - Date.now()) / MILLISECONDS_PER_DAY);
    if (days <= 0) return 'Ended';
    return `Ends in ${days} ${days === 1 ? 'Day' : 'Days'}`;
  }
}