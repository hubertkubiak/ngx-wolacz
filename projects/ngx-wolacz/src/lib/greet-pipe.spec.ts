import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { GreetPipe } from './greet-pipe';

describe('GreetPipe', () => {
  const pipe = new GreetPipe();

  it('defaults to the informal style', () => {
    expect(pipe.transform('Hubert')).toBe('Cześć, Hubercie!');
  });

  it.each([
    ['Hubert', 'friendly', 'Drogi Hubercie'],
    ['Anna', 'friendly', 'Droga Anno'],
    ['Hubert', 'formal', 'Szanowny Panie Hubercie'],
    ['Anna', 'formal', 'Szanowna Pani Anno'],
  ] as const)('%s (%s) → %s', (name, style, expected) => {
    expect(pipe.transform(name, style)).toBe(expected);
  });

  it('accepts full options', () => {
    expect(pipe.transform('Nikol', { style: 'formal', gender: 'male' })).toBe(
      'Szanowny Panie Nikolu',
    );
  });

  it.each([null, undefined, ''])('renders %j as an empty string', (name) => {
    expect(pipe.transform(name)).toBe('');
  });

  it('works in a standalone component template', async () => {
    @Component({
      imports: [GreetPipe],
      template: `<p>{{ name() | greet: 'formal' }}</p>`,
    })
    class Host {
      name = signal('Anna');
    }

    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const p: HTMLElement = fixture.nativeElement.querySelector('p');
    expect(p.textContent).toBe('Szanowna Pani Anno');

    fixture.componentInstance.name.set('Hubert');
    await fixture.whenStable();
    expect(p.textContent).toBe('Szanowny Panie Hubercie');
  });
});
