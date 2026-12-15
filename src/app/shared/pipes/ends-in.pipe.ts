import { Pipe, PipeTransform } from '@angular/core';

const DAY_MS = 24 * 60 * 60 * 1000;

@Pipe({ name: 'endsIn' })
export class EndsInPipe implements PipeTransform {
  transform(endsAt: string | null): string {
    if (!endsAt) return 'No end date';
    const days = Math.ceil((new Date(endsAt).getTime() - Date.now()) / DAY_MS);
    if (days <= 0) return 'Ended';
    return `Ends in ${days} ${days === 1 ? 'Day' : 'Days'}`;
  }
}