# Low-Level Design (LLD) — SightSpark (plixel-plus)

## 1. API Module (`src/api/wikimedia.js`)
- `validateSearchQuery(rawQuery)`: Trims and checks length (`2–80`), returning `{ valid, query?, error? }`.
- `buildWikimediaSearchUrl(query, limit)`: Constructs `URL` with `action=query`, `generator=search`, `gsrnamespace=6`, `prop=imageinfo`, `origin=*`.
- `normalizeImagePages(pages)`: Strips `File:` prefix and filters entries lacking `thumburl`/`url`.
- `searchWikimediaImages(query, signal)`: Fetches with `AbortSignal` and throws on non-2xx responses.

## 2. Component & State Flow
- `HomePage` triggers `searchWikimediaImages` inside `useEffect([query])`, aborting stale in-flight requests on query change or unmount.
- `App` manages `savedImages` via `useState` and passes `toggleSave` + `savedIds` down to `HomePage` and `CollectionsPage`.

## 3. Unit Tests (`tests/wikimedia.test.mjs`)
- 3 unit tests covering query validation, URL construction, and page normalization.
