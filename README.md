# Library Management System — Frontend

A responsive library management web application built with **React** and **Vite**. The project provides a role-oriented interface for discovering books, viewing book details, managing favorites, and handling library reservations. It also includes a small shopping experience for demonstrating cart and checkout flows.

<p align="center">
  <img src="src/assets/library.svg" alt="Library Management System reading-room illustration" width="780" />
</p>

<p align="center">
  <a href="https://library-frontend-tau-liart.vercel.app"><strong>Live Application</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Yash301201/Library-frontend"><strong>Source Code</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Yash301201/Library-backend"><strong>Backend Repository</strong></a>
</p>

---

## Overview

The Library Management System is a frontend project focused on building a practical, multi-page interface for a digital library. It brings together catalog browsing, book details, user account screens, administrator pages, favorites, and reservation workflows in one React application.

The frontend communicates with a separate API through a shared Axios client. React Router handles navigation, while Redux Toolkit manages application-level favorites state.

> **Project status:** This repository contains the frontend application. Some shopping flows are demonstrations and currently use browser storage. The connected JSON Server backend is intended for learning and demonstration, not production use.

## Key Features

### Book discovery and catalog
- Browse the available book catalog.
- Open individual book detail pages.
- Search and filter the catalog interface.
- Display locally stored book-cover artwork, with a default cover asset available.

### User and administrator screens
- Registration and login screens.
- Separate user and administrator page areas.
- Protected frontend routes for pages that require a signed-in demo user or a specific role.
- Book creation and editing screens for the administrator workflow.

### Favorites and reservations
- Save and revisit favorite books.
- View the user's reservation/booking area.
- Dedicated screens for user and administrator booking workflows.

### Shopping demonstration
- Shopping cart and checkout screens.
- Order confirmation and order-history screens.
- Browser-local demo cart and purchase data.

### User experience
- Responsive React interface.
- Reusable navigation and book-card components.
- Toast notifications and confirmation dialogs where used.
- Client-side navigation with React Router.

## Project Screenshots and Visuals

The following visuals are committed to the repository and can be displayed directly on GitHub.

### Library landing-page illustration

<p align="center">
  <img src="src/assets/library.svg" alt="Illustration used by the library landing page" width="820" />
</p>

### Book catalog cover samples

<p align="center">
  <img src="public/book-covers/atomic-habits.jpg" alt="Atomic Habits book cover" width="145" />
  &nbsp;
  <img src="public/book-covers/python-crash-course.jpg" alt="Python Crash Course book cover" width="145" />
  &nbsp;
  <img src="public/book-covers/the-alchemist.jpg" alt="The Alchemist book cover" width="145" />
  &nbsp;
  <img src="public/book-covers/wings-of-fire.jpg" alt="Wings of Fire book cover" width="145" />
</p>

<p align="center">
  <sub>Local cover assets included in <code>public/book-covers/</code>.</sub>
</p>

> **Application screenshots:** Add real screenshots of the running application to a `docs/screenshots/` folder (for example, `home.png`, `catalog.png`, `book-details.png`, `admin-dashboard.png`, and `my-bookings.png`). Then embed them here using relative Markdown image paths. The illustrations and book-cover images above are repository assets, not screenshots of the running UI.

## Technology Stack

| Area | Technology | Purpose |
|---|---|---|
| UI | React | Component-based user interface |
| Development/build | Vite | Local development server and production build |
| Routing | React Router | Client-side page navigation |
| State management | Redux Toolkit, React Redux | Shared favorites state |
| API communication | Axios | HTTP requests to the backend |
| Forms | React Hook Form | Form state and submission handling |
| Table utilities | TanStack Table | Table-related UI functionality |
| UI feedback | React Toastify, SweetAlert2 | Notifications and confirmation dialogs |
| Icons | React Icons | Interface icons |
| Charts | Recharts | Data visualization components |
| Animation | Framer Motion | UI transitions and animations |
| Code quality | ESLint | Static code checks |

## Application Architecture

The application uses a feature-oriented source layout:

- **Pages** contain route-level screens.
- **Components** contain reusable interface elements.
- **Features** contain Redux slices.
- **App** contains store configuration.
- **Routes** define navigation and frontend route guards.
- **Services** contain API and shop-related helper logic.
- **Assets** contain illustrations and bundled images.

### Folder and File Structure

The tree below reflects the current tracked repository structure. It intentionally omits generated folders such as `node_modules/` and `dist/`.

```text
Library-frontend/
│
├── public/
│   ├── book-covers/
│   │   ├── atomic-habits.jpg
│   │   ├── default-book.svg
│   │   ├── python-crash-course.jpg
│   │   ├── the-alchemist.jpg
│   │   └── wings-of-fire.jpg
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── app/
│   │   └── store.js
│   │
│   ├── assets/
│   │   ├── hero.png
│   │   ├── library.svg
│   │   ├── react.svg
│   │   └── vite.svg
│   │
│   ├── components/
│   │   ├── BookCard.jsx
│   │   └── Navbar.jsx
│   │
│   ├── features/
│   │   └── favoritesSlice.js
│   │
│   ├── pages/
│   │   ├── AddBook.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── BookDetails.jsx
│   │   ├── Books.jsx
│   │   ├── EditBook.jsx
│   │   ├── Favorites.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Logout.jsx
│   │   ├── ManageBookings.jsx
│   │   ├── MyBookings.jsx
│   │   ├── Register.jsx
│   │   ├── ShopPages.jsx
│   │   ├── ShopPages.css
│   │   └── UserDashboard.jsx
│   │
│   ├── routes/
│   │   ├── AppRoutes.jsx
│   │   └── ProtectedRoute.jsx
│   │
│   ├── services/
│   │   ├── api.js
│   │   └── shop.js
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vercel.json
└── vite.config.js
```

### Important Directories

| Path | Responsibility |
|---|---|
| `src/pages/` | Route-level screens such as catalog, book details, login, dashboards, bookings and shopping pages |
| `src/components/` | Reusable UI components such as the navbar and book card |
| `src/features/` | Redux Toolkit feature slices, including favorites |
| `src/app/` | Redux store configuration |
| `src/routes/` | Route definitions and protected-route wrapper |
| `src/services/` | Axios API client and shop-related helper functions |
| `src/assets/` | Bundled illustrations and image assets |
| `public/book-covers/` | Static book-cover images served directly by Vite |

## Getting Started

### Prerequisites

Install the following tools before running the project:

- Node.js (use a current LTS release)
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Yash301201/Library-frontend.git
cd Library-frontend
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure the API URL

The frontend reads the API base URL from the Vite environment variable `VITE_API_URL`. A fallback URL is currently configured in `src/services/api.js`.

Create a local `.env` file in the project root:

```env
VITE_API_URL=https://library-backend-ri8d.onrender.com
```

For local backend development, use the local API address and port exposed by your backend, for example:

```env
VITE_API_URL=http://localhost:3000
```

Use the actual backend URL and port configured in your environment. Do not place private credentials or secrets in Vite variables: variables prefixed with `VITE_` are exposed to the browser bundle.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite, commonly:

```text
http://localhost:5173
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint checks |

Before submitting changes, run:

```bash
npm run lint
npm run build
```

## Backend Integration

The frontend and backend are maintained as separate repositories.

- **Frontend:** [Library-frontend](https://github.com/Yash301201/Library-frontend)
- **Current demo backend:** [Library-backend](https://github.com/Yash301201/Library-backend)
- **Configured hosted API:** `https://library-backend-ri8d.onrender.com`

The shared Axios client is located at `src/services/api.js`. Keeping the API base URL in one place makes it easier to switch between local and deployed backend environments.

The current backend repository uses JSON Server as a learning/demo API. The frontend's protected routes are client-side navigation controls; they are not a substitute for server-side authentication and authorization.

## Deployment

The frontend can be deployed as a static Vite application.

### Build configuration

| Setting | Value |
|---|---|
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variable | `VITE_API_URL` |

### Vercel

The repository includes a `vercel.json` configuration for frontend route handling.

1. Import the GitHub repository into Vercel.
2. Set the framework preset to Vite (or allow automatic detection).
3. Set the build command to `npm run build`.
4. Set the output directory to `dist`.
5. Configure `VITE_API_URL` for the deployed backend.
6. Deploy the application.

For another static host, configure a single-page application rewrite so that direct navigation to client-side routes serves `index.html`.

## Current Scope and Limitations

This repository is a frontend learning project, and its current demo boundaries should be clear:

- The cart and demo purchase history use browser `localStorage`; they are not persisted as backend order records.
- Demo checkout does not process real payments or collect money.
- The connected JSON Server backend is intended for development and demonstration, not production use.
- Client-side route protection improves navigation flow but does not secure backend data.
- Do not use real passwords, payment details, or sensitive personal information with the demo application.

## Roadmap

Potential next improvements:

- Replace demo authentication with secure backend authentication and server-side role authorization.
- Connect favorites and reservations to persistent user-specific database records.
- Persist cart and order data through backend APIs.
- Add automated component and end-to-end tests.
- Improve accessibility and keyboard navigation across all screens.
- Add real application screenshots and a short demo walkthrough.
- Migrate the demo API to a dedicated FastAPI and MySQL backend.

## Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make a focused change.
4. Run linting and the production build.
5. Open a pull request with a clear summary and relevant screenshots.

## Author

**Yashaswi (Yash301201)**

- GitHub: [@Yash301201](https://github.com/Yash301201)
- Project repository: [Library-frontend](https://github.com/Yash301201/Library-frontend)

---

<p align="center">
  <strong>Library Management System</strong><br />
  <sub>Built with React, Vite, and a focus on practical full-stack development.</sub>
</p>
