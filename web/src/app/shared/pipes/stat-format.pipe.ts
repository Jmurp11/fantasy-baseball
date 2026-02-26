import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'statFormat',
  standalone: true,
})
export class StatFormatPipe implements PipeTransform {
  transform(value: number | null | undefined, stat: string): string {
    if (value == null) return '-';

    switch (stat) {
      case 'avg':
      case 'obp':
      case 'slg':
      case 'ops':
        return value.toFixed(3).replace(/^0/, '');
      case 'era':
      case 'whip':
        return value.toFixed(2);
      case 'hr':
      case 'rbi':
      case 'sb':
      case 'wins':
      case 'strikeouts':
      case 'hits':
      case 'savesHolds':
      case 'qualityStarts':
        return Math.round(value).toString();
      default:
        return value.toFixed(1);
    }
  }
}
