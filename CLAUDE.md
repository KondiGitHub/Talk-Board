# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Talk Board is an AAC-style (augmentative/alternative communication) web app: a tap-to-build sentence board with text-to-speech, for someone with expressive speech difficulty (post-surgery aphasia) to communicate. Tapping tiles ("I want" + "Water") builds a sentence that gets spoken aloud via the Web Speech API. There is no backend — all custom content (added people/words, per-tile photos) is stored in the browser's `localStorage`.

## Commands

```bash
npm run dev       # start Vite dev server (default port 5173)
npm run build     # production build to dist/
npm run preview   # serve the production build locally
npm run lint       # oxlint (not eslint) — config in .oxlintrc.json
```

There is no test suite / test runner configured in this repo.

### Node version note

`vite` is deliberately pinned to `^5.4` rather than the current Vite 8 (rolldown-based). Vite 8's `rolldown-vite` requires a platform-native optional dependency (`@rolldown/binding-win32-x64-msvc` etc.) that fails to install on this machine's Node version (npm optional-deps bug, npm/cli#4828), leaving a broken `vite` binary. If re-scaffolding or upgrading Vite, verify `npm run dev` actually boots before committing — a broken rolldown binding fails at server start, not at install time.

## Architecture

**All app state lives in `src/App.jsx`.** There is no state management library or context — state and the handlers that mutate it are defined in `App.jsx` and passed down as props. Four pieces of state:
- `sentence` (in-memory array of words being built)
- `customWords`, `customPeople`, `photoOverrides` — each persisted to `localStorage` via the `useLocalStorageState` hook (`src/hooks/useLocalStorageState.js`), which is a `useState` + `useEffect` JSON round-trip keyed by a fixed string (`talkboard_custom_words`, `talkboard_custom_people`, `talkboard_photo_overrides`).

**Static content lives in `src/data.js`** as plain arrays/objects of `{ emoji, word }`: `STARTERS`, `NEEDS`, `FEELINGS`, `BODY`, `ENTERTAINMENT_MAIN` + `HINDI_SINGERS`/`TELUGU_SINGERS`, `PLACES_MAIN` + `USA_PLACES`/`INDIA_PLACES`, and the People-specific `PEOPLE_SEED`/`PEOPLE_CATS`/`PEOPLE_LABELS`. Adding a new built-in word/category means editing this file and wiring it into `App.jsx`; it does not require touching component code.

**`photoOverrides` is the mechanism that lets any built-in (data.js) tile get a custom photo** without editing `data.js` — it's a flat `word -> dataURL` map, keyed by the tile's word text. This is separate from `customWords`/`customPeople`, where each custom item carries its own `photo` field directly. Two different photo-storage strategies exist because built-in tiles have no per-item storage slot of their own (they're plain data objects re-rendered from `data.js`), while custom items are already stored as full objects that can hold a `photo` field.

**Component composition:**
- `CategorySection.jsx` is the generic renderer used for every flat/grouped built-in category (Ask & Say, Needs, Feelings, Body, Places, Entertainment) — it takes `items` and an optional `subGroups` array (e.g. Places splits into USA/India, Entertainment into Hindi/Telugu Singers).
- `PeopleSection.jsx` is bespoke rather than reusing `CategorySection`, because People needs per-subcategory grouping (Family/Care Team/Friends/Childhood Friends/Bank Friends/Relatives) combined with a category-aware add form.
- `MyWordsSection.jsx` is the free-form custom word list (no subcategories).
- `Tile.jsx` is the shared leaf: select-on-tap, plus two *optional* affordances — a delete button (`onDelete`, used on custom items) and a per-tile photo-upload button (`onSetPhoto`, used on built-in `data.js` items). These render as **sibling elements** next to the tile `<button>`, not nested inside it — a `<button>` cannot legally contain another `<button>`, so don't reintroduce nesting here.
- `AddForm.jsx` is shared between "add word" (My Words) and "add person" (People) flows; the category `<select>` only renders when `showCategory` is passed.

**Photos** are resized client-side before storage: `resizePhoto()` in `src/utils.js` draws the picked file onto a canvas capped at 240px on the long edge and re-encodes as a JPEG data URL, specifically to keep `localStorage` (a few MB quota) from filling up.

**Speech** goes through `speak()` in `src/utils.js`, a thin wrapper over `window.speechSynthesis`. The Normal/Slow toggle in the header just changes the `rate` passed to every `speak()` call.

**Styling** is a single global stylesheet (`src/index.css`) built on CSS custom properties for theming (`--bg`, `--ink`, `--accent`, per-category `--cat-*-bg`/`--cat-*-ink`, etc.), with a `@media (prefers-color-scheme: dark)` override block. There are no CSS modules and no per-component stylesheets — class names in JSX (`.tile`, `.category`, `.cat-label`, etc.) map directly to selectors in `index.css`.

## Deployment

`.github/workflows/azure-static-web-apps.yml` builds on `push`/`pull_request` to `main` (Node 20, `npm ci && npm run build`) and deploys `dist/` to Azure Static Web Apps via `Azure/static-web-apps-deploy@v1` with `skip_app_build: true` (the workflow does its own build rather than letting Azure's Oryx build system do it). Requires the `AZURE_STATIC_WEB_APPS_API_TOKEN` repo secret.
