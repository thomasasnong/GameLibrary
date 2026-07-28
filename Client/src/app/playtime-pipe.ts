import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'playtime',
})
export class PlaytimePipe implements PipeTransform {
  transform(minutes: number): string {
    if (minutes < 120) {
      return `${minutes} minuten`;
    }

    const hours = Math.round((minutes / 60) * 10) / 10;

    return `${hours} uur`;
  }
}
