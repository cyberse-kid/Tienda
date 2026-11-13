import { Pipe, PipeTransform } from '@angular/core';

/** Formatea montos en pesos chilenos: 134990 → "$134.990". */
@Pipe({ name: 'clp' })
export class ClpCurrencyPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value == null || Number.isNaN(value)) return '$0';
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0,
    }).format(value);
  }
}
