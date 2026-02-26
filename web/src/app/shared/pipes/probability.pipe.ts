import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'probability',
  standalone: true,
})
export class ProbabilityPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value == null) return '-';
    return `${(value * 100).toFixed(1)}%`;
  }
}
