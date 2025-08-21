### DungBhumi UI (React + Vite + Storybook)

Internal React UI library built with Vite + TypeScript. Storybook is used for interactive docs and examples. The project ships Vitest for unit tests and follows Conventional Commits.

### Requirements

- Node.js >= 18
- Yarn v1.x

### Project setup (for contributors)

1. Clone and install dependencies

```bash
git clone git@github.com:Technolista/dungbhumi-storybook.git
cd dungbhumi-storybook
yarn install
```

2. Start Storybook to develop and preview components

```bash
yarn storybook
```

### Consuming in other internal projects (no public npm)

We recommend using a Git dependency or a monorepo (workspaces).

- Git dependency (consuming built files from `dist/`):
  1. Create a release tag in this repo (see Release section below)
  2. In the target project, add a dependency that points to the tag (SSH example):
     ```json
     {
       "dependencies": {
         "dungbhumi-ui": "git+ssh://git@github.com/Technolista/dungbhumi-storybook.git#v0.1.0"
       }
     }
     ```
     HTTPS example:
     ```json
     {
       "dependencies": {
         "dungbhumi-ui": "git+https://github.com/Technolista/dungbhumi-storybook.git#v0.1.0"
       }
     }
     ```
  3. Run `yarn install`
  4. Import options:
     - Root named exports (tree-shakable):
       ```tsx
       import { Button } from "dungbhumi-ui";
       ```
     - Per-component subpath import (most granular tree-shaking):
       ```tsx
       import { Button } from "dungbhumi-ui/lib/Button";
       // or default import if you prefer
       // import Button from 'dungbhumi-ui/lib/Button'
       ```

Note: `react` and `react-dom` are declared as peerDependencies. The consuming app must provide them.

### Build and internal deploy

Build ESM/CJS bundles and type declarations to `dist/`:

```bash
yarn build
```

Outputs:

- `dist/index.js` (ESM root) and per-module files under `dist/lib/*`
- `dist/styles/dungbhumi-ui.css` with CSS variables + CSS Modules output

#### Internal release + CHANGELOG

This project uses `standard-version` and Conventional Commits.

1. Commit using Conventional Commit messages, e.g.:
   - feat(button): add ghost variant
   - fix(button): correct hover color on secondary
   - docs: update usage example
2. Safe release (aborts if there are no conventional commits since the last tag):

```bash
yarn release:safe
```

3. Review modified files (package.json, CHANGELOG.md) and the created tag
4. Push with tags to your remote:

```bash
git push origin main --follow-tags
```

5. Use that tag as the reference for your Git dependency in consuming projects

Notes

- Auto bump rules: `BREAKING CHANGE` → major, `feat` → minor, `fix` (non‑breaking) → patch
- Manual override if needed: `yarn release --release-as major|minor|patch`

Troubleshooting (accidental releases/tags)

- Delete a local tag and remove it on remote:
  ```bash
  git tag -d v0.1.2
  git push origin :refs/tags/v0.1.2
  ```

### Testing (Vitest + Testing Library)

- Run the full test suite

```bash
yarn test
```

- Watch mode

```bash
yarn test:watch
```

- Coverage report (enforced >= 80% on pre-push)

```bash
yarn coverage
```

Relevant files:

- Vitest config: `vitest.config.ts` (environment: jsdom, setup: `src/test/setup.ts`, thresholds 80%)
- Sample test: `src/lib/Button.test.tsx`

### Code quality and commit standards

- ESLint & Prettier
  - The `pre-commit` hook runs `lint-staged` to format and lint changed files
  - Adjust commands under `lint-staged` in `package.json`
- Conventional Commits + Commitlint
  - The `commit-msg` hook validates commit messages against the Conventional Commit spec
  - Configuration lives in `commitlint.config.mjs`
- Husky hooks
  - `pre-commit`: runs `lint-staged` and `yarn typecheck`
  - `pre-push`: runs `yarn coverage` and `yarn build`

### Tree-shaking and subpath imports

- Library builds ESM with `sideEffects: false` and no top-level side effects → bundlers can tree-shake
- Preserve modules is enabled so you can import per-component paths:
  - `import { Button } from 'dungbhumi-ui/lib/Button'`
- Root import is also tree-shakable, but per-component paths give more predictable granularity
- CSS Modules class names are readable in dev and minified in production; shared CSS variables live in `:root` tokens

### Scripts

```bash
yarn storybook       # Run Storybook (localhost:6006)
yarn build           # Build library to dist/ (ESM + per-module + d.ts)
yarn build-storybook # Build static Storybook to storybook-static/
yarn test            # Run unit tests
yarn coverage        # Run tests with coverage report
yarn typecheck       # TS project references check (no emit)
yarn release         # Bump version and generate CHANGELOG (standard-version)
```

### Library development notes

- Export new components from `src/index.ts`
- React, ReactDOM, and `react/jsx-runtime` are externals
- When adding new dependencies, consider marking app-level deps as peerDependencies
