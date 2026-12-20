<p align="center">
  🇬🇧 English · <a href="https://github.com/hubertkubiak/ngx-wolacz/blob/main/README.pl.md">🇵🇱 Polski</a>
</p>

<p align="center">
  <img alt="wolacz logo — a speech bubble in white and red" src="https://raw.githubusercontent.com/hubertkubiak/wolacz/main/assets/logo.svg" width="88">
</p>

<h1 align="center">ngx-wolacz</h1>

<p align="center">
  <b>Angular pipes for Polish first names in the vocative case (<i>wołacz</i>).</b><br>
  <code>{{ 'Tomek' | vocative }}</code> → <b>Tomku</b> · <code>{{ 'Anna' | greet: 'formal' }}</code> → <b>Szanowna Pani Anno</b>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/ngx-wolacz"><img alt="npm version" src="https://img.shields.io/npm/v/ngx-wolacz?color=d4213d"></a>
  <a href="https://github.com/hubertkubiak/ngx-wolacz/actions/workflows/ci.yml"><img alt="CI status" src="https://img.shields.io/github/actions/workflow/status/hubertkubiak/ngx-wolacz/ci.yml?branch=main&label=CI"></a>
  <img alt="Angular 21 and 22" src="https://img.shields.io/badge/Angular-21%20%7C%2022-dd0031?logo=angular&logoColor=white">
  <img alt="standalone pipes" src="https://img.shields.io/badge/standalone-yes-brightgreen">
  <a href="https://github.com/hubertkubiak/ngx-wolacz/blob/main/LICENSE"><img alt="MIT license" src="https://img.shields.io/npm/l/ngx-wolacz"></a>
  <a href="https://www.npmjs.com/package/ngx-wolacz#provenance"><img alt="npm provenance" src="https://img.shields.io/badge/npm-provenance-blue?logo=npm"></a>
</p>

<p align="center">
  Say <i>“Cześć, Tomku!”</i> instead of <i>“Cześć, Tomek!”</i> — in any Angular template.<br>
  A thin, standalone wrapper around <a href="https://github.com/hubertkubiak/wolacz"><b>wolacz</b></a> · <a href="https://hubertkubiak.github.io/wolacz/">▶️ try it live</a>
</p>

## 🚀 Quick start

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

Renders:

```html
<h1>Cześć, Hubercie!</h1>
<p>Szanowny Panie Hubercie,</p>
```

## 📖 Pipes

### `vocative`

```html
{{ 'Tomek' | vocative }}                                   <!-- Tomku -->
{{ 'Jan-Paweł' | vocative }}                               <!-- Janie-Pawle -->
{{ 'Nikol' | vocative: 'male' }}                           <!-- Nikolu (forced gender) -->
{{ 'Mietek' | vocative: { exceptions: { Mietek: 'Mieciu' } } }}   <!-- Mieciu -->
```

Argument: a gender (`'male'` / `'female'`) or full [`VocativeOptions`](https://github.com/hubertkubiak/wolacz#-api).

### `greet`

| Usage                             | Male                    | Female             |
| --------------------------------- | ----------------------- | ------------------ |
| `{{ name \| greet }}`             | Cześć, Hubercie!        | Cześć, Anno!       |
| `{{ name \| greet: 'friendly' }}` | Drogi Hubercie          | Droga Anno         |
| `{{ name \| greet: 'formal' }}`   | Szanowny Panie Hubercie | Szanowna Pani Anno |

Argument: a style (`'informal'` — default, `'friendly'`, `'formal'`) or full [`GreetOptions`](https://github.com/hubertkubiak/wolacz#-api), e.g. `{ style: 'formal', gender: 'male' }`.

### Safe with async data

`null`, `undefined` and empty names render as an empty string, so you can use the pipes before your data arrives:

```html
<h1>Cześć, {{ (user$ | async)?.firstName | vocative }}!</h1>
```

Both pipes are **pure** — they only run when the name or the options change.

### Outside templates

Pipes are for templates. In TypeScript (services, signals, e-mails) use the functions from [`wolacz`](https://github.com/hubertkubiak/wolacz) directly — it's already installed as a dependency:

```ts
import { greet, vocative } from 'wolacz';

const title = computed(() => greet(this.firstName(), { style: 'friendly' }));
```

## 🧩 Compatibility

| ngx-wolacz | Angular | wolacz |
| ---------- | ------- | ------ |
| 0.1.x      | 21, 22  | ^0.1.2 |

## ⚠️ Limitations

Same as [wolacz](https://github.com/hubertkubiak/wolacz#%EF%B8%8F-limitations): some diminutives have two correct forms, foreign names are best effort, first names only.

## 🤝 Contributing

- **Wrong vocative form?** Report it in [wolacz](https://github.com/hubertkubiak/wolacz/issues/new?template=wrong-vocative.yml) — that's where the grammar lives.
- **Angular-specific issue or idea?** [Open an issue here](https://github.com/hubertkubiak/ngx-wolacz/issues). See [CONTRIBUTING.md](https://github.com/hubertkubiak/ngx-wolacz/blob/main/CONTRIBUTING.md).

## 📄 License

[MIT](https://github.com/hubertkubiak/ngx-wolacz/blob/main/LICENSE) © Hubert Kubiak-Zwoliński
