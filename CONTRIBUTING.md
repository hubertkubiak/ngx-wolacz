# Contributing to ngx-wolacz

`ngx-wolacz` is a thin Angular wrapper. **Grammar fixes belong in [wolacz](https://github.com/hubertkubiak/wolacz)** — once released there, they reach this package automatically through the `wolacz` dependency range.

## Development setup

You need **Node.js 24** (see `.nvmrc`).

```sh
git clone https://github.com/hubertkubiak/ngx-wolacz.git
cd ngx-wolacz
npm install
npm test
```

| Command                           | What it does                                          |
| --------------------------------- | ----------------------------------------------------- |
| `npm test`                        | run the unit tests once (Vitest via the Angular CLI)  |
| `npm run test:watch`              | run the tests on every change                         |
| `npm run build`                   | build the library into `dist/ngx-wolacz` (ng-packagr) |
| `npm run check:package`           | validate the built package with publint and attw      |
| `npm run lint` / `npm run format` | check / fix formatting (Prettier)                     |

The library lives in [`projects/ngx-wolacz`](./projects/ngx-wolacz); its `package.json` is the one published to npm.

## Pull requests

- Add or update tests in `projects/ngx-wolacz/src/lib/*.spec.ts`.
- Use [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `test:`, `docs:`, `chore:`, `ci:`.
- CI must be green before merging. It also builds a fresh Angular 21 and 22 app with the packed library.

## Releasing a new version

Releases use [Changesets](https://github.com/changesets/changesets) and **npm trusted publishing** from GitHub Actions — no npm token anywhere; every release gets a provenance badge and is mirrored to GitHub Packages as `@hubertkubiak/ngx-wolacz`.

1. In your PR run `npx changeset`, pick the bump type (patch / minor / major) and write a one-line summary. Commit the file from `.changeset/`.
2. Merge the PR. The `Release` workflow opens or updates a **`chore: release`** PR with the new version and changelog.
3. Merge `chore: release` (as an admin — CI doesn't run on PRs opened by GitHub Actions). The workflow builds, tests, publishes to npm and GitHub Packages, tags the commit and creates a GitHub release.
