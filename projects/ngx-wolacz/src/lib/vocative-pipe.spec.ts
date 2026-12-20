import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { VocativePipe } from './vocative-pipe';

describe('VocativePipe', () => {
  const pipe = new VocativePipe();

  it.each([
    ['Tomek', 'Tomku'],
    ['Hubert', 'Hubercie'],
    ['Kasia', 'Kasiu'],
    ['Jan-Paweł', 'Janie-Pawle'],
    ['HUBERT', 'HUBERCIE'],
  ])('%s → %s', (name, expected) => {
    expect(pipe.transform(name)).toBe(expected);
  });

  it('accepts a gender shortcut', () => {
    expect(pipe.transform('Nikol', 'male')).toBe('Nikolu');
  });

  it('accepts full options', () => {
    expect(pipe.transform('Mietek', { exceptions: { Mietek: 'Mieciu' } })).toBe('Mieciu');
  });

  it.each([null, undefined, '', '   '])('renders %j as an empty string', (name) => {
    expect(pipe.transform(name)).toBe('');
  });

  it('works in a standalone component template', async () => {
    @Component({
      imports: [VocativePipe],
      template: `<h1>Cześć, {{ name() | vocative }}!</h1>
        <p>{{ 'Nikol' | vocative: 'male' }}</p>`,
    })
    class Host {
      name = signal<string | null>(null);
    }

    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('h1')?.textContent).toBe('Cześć, !');
    expect(el.querySelector('p')?.textContent).toBe('Nikolu');

    fixture.componentInstance.name.set('Tomek');
    await fixture.whenStable();
    expect(el.querySelector('h1')?.textContent).toBe('Cześć, Tomku!');
  });
});
