import { Pipe, type PipeTransform } from '@angular/core';
import { type GreetingStyle, type GreetOptions, greet } from 'wolacz';

/**
 * Builds a Polish greeting with the name in the vocative case.
 *
 * Pass a style (`'informal'` — default, `'friendly'`, `'formal'`) or full `GreetOptions`.
 * `null`, `undefined` and empty names render as an empty string.
 *
 * @example
 * ```html
 * <p>{{ user.firstName | greet }}</p>                    <!-- Cześć, Hubercie! -->
 * <p>{{ 'Anna' | greet: 'friendly' }}</p>                <!-- Droga Anno -->
 * <p>{{ 'Anna' | greet: 'formal' }}</p>                  <!-- Szanowna Pani Anno -->
 * <p>{{ 'Nikol' | greet: { style: 'formal', gender: 'male' } }}</p>
 * ```
 */
@Pipe({ name: 'greet' })
export class GreetPipe implements PipeTransform {
  transform(name: string | null | undefined, options?: GreetingStyle | GreetOptions): string {
    if (name == null || name.trim() === '') return '';
    return greet(name, typeof options === 'string' ? { style: options } : options);
  }
}
