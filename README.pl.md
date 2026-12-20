<p align="center">
  <a href="./README.md">🇬🇧 English</a> · 🇵🇱 Polski
</p>

<p align="center">
  <img alt="logo wolacz — dymek w barwach biało-czerwonych" src="https://raw.githubusercontent.com/hubertkubiak/wolacz/main/assets/logo.svg" width="88">
</p>

<h1 align="center">ngx-wolacz</h1>

<p align="center">
  <b>Pipe'y Angulara odmieniające polskie imiona przez wołacz.</b><br>
  <code>{{ 'Tomek' | vocative }}</code> → <b>Tomku</b> · <code>{{ 'Anna' | greet: 'formal' }}</code> → <b>Szanowna Pani Anno</b>
</p>

<p align="center">
  Pisz <i>„Cześć, Tomku!”</i> zamiast <i>„Cześć, Tomek!”</i> — w każdym szablonie Angulara.<br>
  Cienka, standalone'owa nakładka na <a href="https://github.com/hubertkubiak/wolacz"><b>wolacz</b></a> · <a href="https://hubertkubiak.github.io/wolacz/">▶️ wypróbuj na żywo</a>
</p>

## 🚀 Szybki start

```sh
npm install ngx-wolacz
```

```ts
import { Component } from '@angular/core';
import { GreetPipe, VocativePipe } from 'ngx-wolacz';

@Component({
  selector: 'app-hello',
  imports: [VocativePipe, GreetPipe],
  template: `
    <h1>Cześć, {{ user.firstName | vocative }}!</h1>
    <p>{{ user.firstName | greet: 'formal' }},</p>
  `,
})
export class Hello {
  user = { firstName: 'Hubert' };
}
```

Wynik:

```html
<h1>Cześć, Hubercie!</h1>
<p>Szanowny Panie Hubercie,</p>
```

## 📖 Pipe'y

### `vocative`

```html
{{ 'Tomek' | vocative }}                                   <!-- Tomku -->
{{ 'Jan-Paweł' | vocative }}                               <!-- Janie-Pawle -->
{{ 'Nikol' | vocative: 'male' }}                           <!-- Nikolu (wymuszony rodzaj) -->
{{ 'Mietek' | vocative: { exceptions: { Mietek: 'Mieciu' } } }}   <!-- Mieciu -->
```

Argument: rodzaj (`'male'` / `'female'`) albo pełne [`VocativeOptions`](https://github.com/hubertkubiak/wolacz/blob/main/README.pl.md#-api).

### `greet`

| Użycie                            | Mężczyzna               | Kobieta            |
| --------------------------------- | ----------------------- | ------------------ |
| `{{ name \| greet }}`             | Cześć, Hubercie!        | Cześć, Anno!       |
| `{{ name \| greet: 'friendly' }}` | Drogi Hubercie          | Droga Anno         |
| `{{ name \| greet: 'formal' }}`   | Szanowny Panie Hubercie | Szanowna Pani Anno |

Argument: styl (`'informal'` — domyślny, `'friendly'`, `'formal'`) albo pełne [`GreetOptions`](https://github.com/hubertkubiak/wolacz/blob/main/README.pl.md#-api), np. `{ style: 'formal', gender: 'male' }`.

### Bezpieczne przy danych asynchronicznych

`null`, `undefined` i puste imię dają pusty string, więc pipe'ów można używać, zanim dane dotrą:

```html
<h1>Cześć, {{ (user$ | async)?.firstName | vocative }}!</h1>
```

Oba pipe'y są **czyste** (pure) — liczą się tylko przy zmianie imienia lub opcji.

### Poza szablonami

Pipe'y są do szablonów. W TypeScripcie (serwisy, sygnały, maile) używaj funkcji z [`wolacz`](https://github.com/hubertkubiak/wolacz) — jest już zainstalowany jako zależność:

```ts
import { greet, vocative } from 'wolacz';

const title = computed(() => greet(this.firstName(), { style: 'friendly' }));
```

## 🧩 Zgodność

| ngx-wolacz | Angular | wolacz |
| ---------- | ------- | ------ |
| 0.1.x      | 21, 22  | ^0.1.2 |

## 🤝 Współtworzenie

- **Zła forma wołacza?** Zgłoś w [wolacz](https://github.com/hubertkubiak/wolacz/issues/new?template=wrong-vocative.yml) — tam mieszka gramatyka.
- **Problem lub pomysł związany z Angularem?** [Załóż issue tutaj](https://github.com/hubertkubiak/ngx-wolacz/issues).

## 📄 Licencja

[MIT](./LICENSE) © Hubert Kubiak-Zwoliński
