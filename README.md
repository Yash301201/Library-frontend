# Library Frontend

React and Vite frontend for the Library Management demo project.

**Live website:** [Open Library Management](https://library-frontend-tau-liart.vercel.app)

## Run locally

```powershell
git clone https://github.com/Yash301201/Library-frontend.git
cd Library-frontend
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Backend

`src/services/api.js` currently uses `https://library-backend-ri8d.onrender.com`.

Backend repository: https://github.com/Yash301201/Library-backend

The frontend repository excludes database files and backups. Book covers are included in `public/book-covers`.

## Build and host

```powershell
npm ci
npm run build
```

Publish directory: `dist`. Configure the static host to rewrite frontend routes such as `/books`, `/cart`, and `/my-orders` to `/index.html`, so direct links and refreshes work.

For a Render Static Site, use `npm ci && npm run build` as the build command and `dist` as the publish directory. Add a Rewrite rule from `/*` to `/index.html`.

## Features and demo limits

- Book browsing, details, favorites, and library reservations
- User and admin screens
- Shopping cart, demo checkout, and browser-local purchase history

Shopping carts and demo purchase orders are stored in localStorage, not in the backend database. Demo checkout collects no money. The JSON Server backend is a learning API without production authentication or authorization. Use fictional accounts and delivery information.
