# @edqorta/shared

The two things every edQorta app must agree on, in one private package:

- **The API contract**: `src/api/schema.ts`, generated from the estategram-api OpenAPI document. Web, mobile and admin consume the same types.
- **The design tokens**: `src/tokens/tokens.json` (data) and `src/tokens/tokens.ts` (typed access). Q Material v4 colors for light and dark, the type scale, spacing, radius and motion.

Plus `scripts/check-drift.mjs`, which proves the apps still match this package.

## Layout

```
src/api/schema.ts        generated OpenAPI types (do not edit by hand)
src/tokens/tokens.json   canonical token values
src/tokens/tokens.ts     typed exports: color, typeScale, spacing, radius, motion
scripts/check-drift.mjs  schema + token drift against the apps
scripts/sync-schema.mjs  copy the latest mobile-generated schema here
```

## Use it in an app

Build once (and after every change here):

```bash
cd edqorta-shared
npm install
npm run build
```

Then in the app's `package.json`:

```json
{
  "dependencies": {
    "@edqorta/shared": "file:../edqorta-shared"
  }
}
```

```bash
npm install
```

npm links local paths, so the app reads `dist/`. Rebuild here after a change and restart the dev server (Metro may need `npx expo start --clear`).

```ts
// Types
import type { paths, components } from '@edqorta/shared/api';

// Tokens
import { color, typeScale, spacing, radius } from '@edqorta/shared/tokens';

const background = color.light.canvas;
const title = typeScale.title;
```

### CI and deploy

A local `file:` path only works on one machine. Pick one for CI:

- **Git dependency** (works while the package is private):

  ```json
  "@edqorta/shared": "github:edqorta/edqorta-shared#v0.1.0"
  ```

  Replace `edqorta` with the real org. Private repos need a token or SSH access in CI.

- **GitHub Packages**: publish a tagged build, then install by version.

  ```ini
  # .npmrc in the app
  @edqorta:registry=https://npm.pkg.github.com
  //npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
  ```

  ```json
  "@edqorta/shared": "0.1.0"
  ```

  `private: true` blocks `npm publish`; at release time set `"private": false` and `"publishConfig": { "registry": "https://npm.pkg.github.com" }`, or keep the git dependency and never publish.

## Refresh the API contract

The mobile app owns generation. One command here pulls the result in:

```bash
cd ../estategram-mobile
npm run types:generate        # regenerates src/lib/api/schema.ts from the API OpenAPI
cd ../edqorta-shared
npm run sync:schema           # copies it here, keeps the shared header
npm run build && npm run check
```

Never edit `src/api/schema.ts` by hand.

## Drift check

`npm run check` compares the shared schema against the mobile copy (exact content) and key token values against `estategram-frontend/src/app/globals.css` and `estategram-mobile/src/constants/theme.ts`. Exit 0 prints a summary; exit 1 lists every drifted value.

The apps are expected next to this package. Override with `EDQORTA_REPO_ROOT`:

```bash
EDQORTA_REPO_ROOT=/path/to/edqor node edqorta-shared/scripts/check-drift.mjs
```

Run it in each app's pre-push:

```json
{
  "scripts": {
    "prepush": "node ../edqorta-shared/scripts/check-drift.mjs"
  }
}
```

A drift finding means one of two things: the schema was regenerated and not synced, or an app changed a token without changing the shared source. Fix the source, sync, and update both apps.

## Rules

- Semantic tokens only. No raw hex, no arbitrary radius in a component.
- When web and mobile disagree, Q Material v4 decides
  (`.opencode/runs/20261208-familiarity-research/Q_MATERIAL_V4.md`) and both apps are corrected.
- The mark green (`brandMark`) is the logo and splash surface, never the UI primary.
- Info is blue, distinct from success. Never rely on two adjacent greens.
