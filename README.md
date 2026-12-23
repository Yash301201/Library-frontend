# Library Frontend

React and Vite frontend for the Library Management demo project.

**Live website:** [Open Library Management](https://library-frontend-tau-liart.vercel.app)

## Project visuals

The homepage uses this library reading-room illustration. The repository also includes local book-cover images for the catalog.

<p align="center">
  <img src="src/assets/library.svg" alt="Illustrated library reading room used on the homepage" width="720" />
</p>

<p align="center">
  <img src="public/book-covers/atomic-habits.jpg" alt="Atomic Habits book cover" width="130" />
  <img src="public/book-covers/python-crash-course.jpg" alt="Python Crash Course book cover" width="130" />
  <img src="public/book-covers/the-alchemist.jpg" alt="The Alchemist book cover" width="130" />
  <img src="public/book-covers/wings-of-fire.jpg" alt="Wings of Fire book cover" width="130" />
</p>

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
