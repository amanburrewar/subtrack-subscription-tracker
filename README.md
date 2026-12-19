# SubTrack

A calm subscription tracker with email-based accounts. Sign up or log in, then manage your recurring costs and upcoming renewals privately.

## Features

- Add and remove subscriptions with a name, cost, category, monthly or yearly billing cycle and start date.
- See monthly equivalent spend and annual projection, including annual plans divided into a monthly equivalent.
- See upcoming renewals for the next seven days.
- Filter by category and search by name.
- Email and password registration/login; each account sees only its own subscriptions.
- Optional OpenRouter AI panel with spending review, savings scenarios, overlap finder, category insights, natural-language questions, renewal brief, and budget suggestions.
- Validate positive cost, dates and required fields; enforce unique emails and subscription names per account.
- Calculate month-end renewals safely (a Jan 31 monthly plan renews on Feb 28/29, then Mar 31).
- Friendly empty, loading and error states; responsive layout.

## Technology and architecture

- React, Vite and Lucide React frontend (`src/`)
- Node.js and Express JSON API (`server/index.js`)
- MongoDB with Mongoose; local MongoDB Community Server, no Atlas (`mongodb://127.0.0.1:27017/subtrack`)
- bcryptjs password hashing and signed session tokens
- OpenRouter chat completions through the server only; API key is never sent to the browser.
- Vite proxies `/api` requests to the Express server during development.

The browser talks to the Express API. Express validates input and reads/writes subscription documents in the local MongoDB database. Renewal dates are derived by `server/renewal.js`; they are not stored as stale values.

## Requirements

- Node.js 20 or newer and npm
- MongoDB Community Server running locally

## Setup and run

1. Start your local MongoDB service.
2. In this folder, install dependencies: `npm install`.
3. Optionally copy `.env.example` to `.env`. Set `MONGODB_URI`, `PORT`, `OPENROUTER_API_KEY`, and `OPENROUTER_MODEL`. The server creates a local `.jwtsecret` automatically. The default database is local MongoDB at `127.0.0.1:27017/subtrack`.
4. Run `npm run dev` and open the Vite address shown in the terminal (usually `http://localhost:5173`).
5. For a production build use `npm run build`. `npm start` runs the API; serve the generated `dist/` separately in production.

If MongoDB is not running, the API exits with a readable connection error and the page shows a connection message. Check API status at `/api/health`.

The AI panel sends subscription name, category, cost, cycle, and renewal date to OpenRouter only when you request an insight. Keep the OpenRouter key in `.env`; never add it to React files or commit it. Set `OPENROUTER_MODEL` to a model available to your account. The current default is `google/gemma-4-31b-it:free`, with `openrouter/free` as a fallback.

## Screenshots / demo

No screenshot is included yet. Before submission, capture the dashboard with sample data and place the image in `screenshots/`, then link it here. Do not use real subscription or account information in screenshots.

## AI development experience — Code0

CodeZero is connected to OpenRouter in VS Code, but this project work was not performed through the CodeZero extension. No CodeZero development activities are claimed here. Before submission, use CodeZero on this repository for 3–5 tasks and replace this note with what you asked it, what it suggested, what you independently verified, and the outcome. Possible tasks: trace renewal date logic and review Jan 31/leap-year behavior; review API validation and account scoping; inspect error handling for OpenRouter failures; review the AI response rendering; explain the application architecture. Only list tasks you actually complete with CodeZero.

## Testing and known limitations

- Run automated date logic tests with `npm test`. Cases cover Jan 31 month-end, leap-year February, yearly leap-day renewal and invalid billing cycles.
- Run `npm run build` to verify the production frontend build and `npm audit` to check dependency advisories.
- Manual end-to-end checks still require local MongoDB and a valid OpenRouter key: register/login, add/remove subscriptions, duplicate-name and invalid-cost rejection, totals, next-seven-day renewals, persistence after restart, and each AI panel tool.
- This version has email/password sign-in but no password reset, email verification, currency preference or automated MongoDB/OpenRouter integration tests. Names are unique within each account.
- Before sharing screenshots, use sample data only; the app stores entries in the local MongoDB database.

## Screenshot

![SubTrack dashboard preview with sample subscriptions](screenshots/dashboard.svg)

### Login screen

![SubTrack login screen preview](screenshots/login.svg)

These are illustrative previews of the SubTrack screens. The dashboard preview uses fictional sample subscription data.
