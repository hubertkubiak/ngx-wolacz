import { Pipe, type PipeTransform } from '@angular/core';
import { type Gender, type VocativeOptions, vocative } from 'wolacz';

/**
 * Turns a Polish first name into the vocative case (wołacz).
 *
 * Pass a gender (`'male'` / `'female'`) or full `VocativeOptions` as the argument.
 * `null`, `undefined` and empty names render as an empty string, so the pipe is safe
 * to use while data is still loading.
 *
 * @example
 * ```html
 * <h1>Cześć, {{ user.firstName | vocative }}!</h1>      <!-- Cześć, Tomku! -->
 * {{ 'Nikol' | vocative: 'male' }}                       <!-- Nikolu -->
 * {{ 'Mietek' | vocative: { exceptions: { Mietek: 'Mieciu' } } }}
 * ```
 */
@Pipe({ name: 'vocative' })
export class VocativePipe implements PipeTransform {
  transform(name: string | null | undefined, options?: Gender | VocativeOptions): string {
    if (name == null || name.trim() === '') return '';
    return vocative(name, typeof options === 'string' ? { gender: options } : options);
  }
}
