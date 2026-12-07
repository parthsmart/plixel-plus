# High-Level Design (HLD) — SightSpark (plixel-plus)

## 1. Architecture
```
[React 19 SPA (Vite + HashRouter)]
   ├── App.jsx (Top-level savedImages state & route definitions)
   ├── Pages
   │    ├── HomePage.jsx (useEffect fetch + AbortController)
   │    ├── CollectionsPage.jsx (Saved gallery)
   │    └── ImageDetailPage.jsx (Full-resolution view + source link)
   ├── Components
   │    ├── SearchForm.jsx (Controlled input + validation)
   │    └── ImageGrid.jsx (Reusable card grid)
   └── API Client (src/api/wikimedia.js) ──HTTPS──► Wikimedia Commons API
```

## 2. Deployment
- Built with `vite build` (`base: "./"`) and deployed to GitHub Pages on pushes to `master`.
