# Product Requirements Document (PRD) — SightSpark (plixel-plus)

## 1. Overview
SightSpark (`plixel-plus`) is a React single-page application for searching, previewing, and saving Creative Commons images from the Wikimedia Commons API.

## 2. Functional Requirements
- **FR-1**: Controlled search form with validation (`2–80` characters) and inline error alerts.
- **FR-2**: Asynchronous image search against Wikimedia Commons (`commons.wikimedia.org/w/api.php`) with request cancellation (`AbortController`) and loading/empty/error UI states.
- **FR-3**: Client-side routing across Explore (`/`), Saved Collections (`/collections`), and Image Detail (`/image/:id`).
- **FR-4**: Save/unsave toggle persisted in React state with live saved counter.

## 3. Non-Functional Requirements
- Responsive CSS Grid layout (`repeat(auto-fill, minmax(220px, 1fr))`) with lazy-loaded thumbnails.
- Automated build and deployment to GitHub Pages via `.github/workflows/deploy.yml`.
