# Jiggasha (জিজ্ঞাসা) — Web Client

**Ask your notes. Get answers you can verify.**

Jiggasha is an AI study assistant. A student uploads PDF or DOCX notes, asks questions that are answered **only from those notes** with page or section citations, generates summaries, flashcards and quizzes, and exports the results.

This repository contains the **Next.js web client**. The REST API lives in a separate repository, [`ai-jiggasha-backend`](https://github.com/HasanMohammodZakaria/ai-jiggasha-backend).

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-5-FF4154?logo=reactquery&logoColor=white)

---

## Table of contents

- [Jiggasha (জিজ্ঞাসা) — Web Client](#jiggasha-জিজ্ঞাসা--web-client)
  - [Table of contents](#table-of-contents)
  - [1. Features](#1-features)
  - [2. Tech stack](#2-tech-stack)
  - [3. Design principles](#3-design-principles)
  - [3.1 Dashboard layout](#31-dashboard-layout)
  - [4. Getting started](#4-getting-started)
    - [Prerequisites](#prerequisites)
    - [Installation](#installation)
  - [5. Environment variables](#5-environment-variables)
  - [6. Scripts](#6-scripts)
  - [7. Routes](#7-routes)
    - [Dashboard state in the URL](#dashboard-state-in-the-url)
  - [8. Project structure](#8-project-structure)
  - [9. Architecture notes](#9-architecture-notes)
    - [Data layer](#data-layer)
    - [Authentication](#authentication)
    - [Chat and citations](#chat-and-citations)
    - [Quizzes](#quizzes)
    - [Exports](#exports)
  - [10. Deployment](#10-deployment)
    - [Environment on each side](#environment-on-each-side)
    - [Cookies and topology](#cookies-and-topology)
    - [Deploy steps](#deploy-steps)
  - [11. Testing checklist](#11-testing-checklist)
  - [12. Known limitations](#12-known-limitations)
  - [13. Conventions](#13-conventions)

---

## 1. Features

| Area | What the client provides |
|---|---|
| Authentication | Email and password sign-up with an optional avatar, login, Google sign-in, forgot and reset password, change password, silent session refresh |
| Library | Subjects (folders) with create, edit and delete. Document upload by drag and drop with progress, status badges, filters, pagination, rename, move, open file and delete |
| Background processing | Documents in `PROCESSING` are polled automatically. A toast appears when one becomes `READY` or `FAILED` |
| Cited chat | Conversations scoped to all notes, one subject or chosen documents. Markdown answers with clickable citation pills, a sources inspector, an honest "not found" state and a backup-model badge |
| Summaries | Short, medium or detailed summaries rendered as Markdown, exported as `.md` |
| Flashcards | Generated sets with a flip-card study mode (keyboard support and shuffle), an overview mode, and CSV or JSON export |
| Quizzes | One question per screen, skip and review, scoring with explanations and source locations, attempt history and retakes |
| Marketing pages | Landing page plus dedicated `/features`, `/how-it-works` and `/trust` pages |
| Theming | Dark by default with an instant switch to a warm light theme and no flash on load |
| Bilingual | Bangla and English content render cleanly (`dir="auto"`, Noto Sans Bengali, generous line height) |

---

## 2. Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict) |
| Styling | Tailwind CSS 4 (CSS-first configuration), design tokens as CSS custom properties |
| Components | shadcn/ui on Radix primitives (`radix-ui`), `lucide-react` icons |
| Server state | TanStack Query v5 |
| HTTP | Axios with cookies, error normalisation and a single-flight refresh interceptor |
| Forms | `react-hook-form`, `zod` and `@hookform/resolvers` |
| Markdown | `react-markdown` and `remark-gfm`, no raw HTML, loaded on demand |
| Theme | `next-themes` (class strategy, dark by default) |
| Toasts | `sonner` |
| Google sign-in | `@react-oauth/google` |

Only three non-server pieces of state exist: drawer state in a small React context, dashboard selection in URL search parameters, and form state inside the forms. No extra state library is used.

---

## 3. Design principles

- **Calm academic workspace.** A quiet study desk, not a chatbot toy. Surfaces are separated by 1px hairline borders instead of heavy shadows.
- **Tokens only.** Colours exist only as CSS custom properties in `src/app/globals.css`. Components never contain hex values, so dark and light themes cannot drift apart.
- **Honest and verifiable.** Every answer shows its sources. "Not found in your notes" is a designed state, not an error.
- **Private by design.** The UI never exposes other users' data and tells students that notes are processed by third-party AI services.
- **Responsive.** Mobile, tablet, laptop and desktop layouts. On small screens the library and the sources inspector are off-canvas drawers with focus trapping.
- **Accessible.** Visible focus rings, status never shown by colour alone, labelled icon buttons, `aria-live` regions for new answers and status changes, and `prefers-reduced-motion` support.

---

## 3.1 Dashboard layout

| Width | Behaviour |
|---|---|
| Below 1024px | Single column. Library and sources are drawers |
| 1024px to 1279px | Library panel docked. Sources panel is a drawer |
| 1280px and up | Library, workspace and sources all docked. The sources panel is collapsible |

---

## 4. Getting started

### Prerequisites

- Node.js 20 or newer and npm
- A running instance of the [backend API](https://github.com/HasanMohammodZakaria/ai-jiggasha-backend) (local or deployed)
- A Google OAuth **Web** client ID (only needed for Google sign-in)

### Installation

```bash
git clone https://github.com/HasanMohammodZakaria/ai-jiggasha-frontend.git
cd ai-jiggasha-frontend
npm install
cp .env.example .env.local     # then fill in the values (see section 5)
npm run dev
```

The app runs on `http://localhost:3000`. For local development the backend should run on `http://localhost:5000` with `FRONTEND_ORIGIN=http://localhost:3000`.

---

## 5. Environment variables

The client validates its environment with Zod at start-up. If something is missing or invalid, it prints the variable names and stops.

| Variable | Example | Purpose |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:5000/api` | Base URL of the API. A full `http(s)` URL, or a same-origin path such as `/api` when a proxy is used |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | `xxxx.apps.googleusercontent.com` | Google sign-in. Must be the same client ID as the backend's `GOOGLE_CLIENT_ID` |
| `NEXT_PUBLIC_DOCUMENT_MAX_MB` | `10` | Client-side upload limit. Keep it equal to the backend's `DOCUMENT_MAX_MB` |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` | Canonical URL of this site (metadata) |

> `NEXT_PUBLIC_*` values are embedded in the browser bundle. Never put secrets in them.

---

## 6. Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check without emitting files |

Before every commit, `npm run lint`, `npm run typecheck` and `npm run build` should all pass.

---

## 7. Routes

| Route | Access | Purpose |
|---|---|---|
| `/` | public | Landing page |
| `/features` | public | Product features with examples |
| `/how-it-works` | public | The workflow from upload to revision |
| `/trust` | public | Source grounding, privacy and honest limits |
| `/login` | public | Email and password, Google sign-in |
| `/register` | public | Create an account (optional avatar) |
| `/forgot-password` | public | Request a reset link |
| `/reset-password` | public | Set a new password. Reads `token` from the query string, which is the path the backend emails |
| `/dashboard` | signed in | The student workspace |

### Dashboard state in the URL

The dashboard is one route. Its state lives in search parameters, so refresh, back and shared links work.

| Parameter | Meaning |
|---|---|
| `view` | `chat`, `summaries`, `flashcards` or `quizzes` (default `chat`) |
| `chat` | Selected conversation id |
| `doc` | Selected document id (default source for the study tools) |
| `subject` | Selected subject filter |
| `item` | Selected summary, flashcard set or quiz id |

---

## 8. Project structure

```
src/
├── app/
│   ├── layout.tsx                 # fonts, providers, toaster
│   ├── globals.css                # design tokens, shadcn mapping, base styles
│   ├── (marketing)/               # /, /features, /how-it-works, /trust
│   ├── (auth)/                    # login, register, forgot and reset password
│   └── (app)/dashboard/           # the workspace (route files only compose features)
├── components/
│   ├── ui/                        # shadcn primitives
│   ├── brand/                     # logo
│   ├── layout/                    # site header and footer, mobile nav, theme toggle, user menu
│   └── shared/                    # empty and error states, markdown, dialogs, dropzone, badges
├── features/
│   ├── auth/                      # api, queries, schemas, forms, AuthGate
│   ├── subjects/                  # subject CRUD
│   ├── documents/                 # upload, list, status polling, document actions
│   ├── conversations/             # chat list, messages, composer
│   ├── citations/                 # sources inspector and source cards
│   ├── study/                     # summaries, flashcards, quizzes
│   ├── exports/                   # file export helpers
│   ├── landing/                   # marketing sections, static product previews
│   └── dashboard/                 # shell, drawers, view switch, URL state
├── hooks/                         # media query hook
├── lib/
│   ├── api/                       # Axios client, errors, query keys, download helper
│   ├── env.ts                     # validated NEXT_PUBLIC_* values
│   ├── constants.ts               # limits mirrored from the backend
│   └── format.ts, utils.ts
├── providers/                     # theme, query and Google providers
└── types/                         # API envelope, auth, subject, document, conversation, study, quiz
```

---

## 9. Architecture notes

### Data layer

- **One Axios client** (`src/lib/api/client.ts`) with `withCredentials`, a 20 second default timeout and a 90 second timeout for chat, generation and uploads. Every response is unwrapped from the `{ data }` envelope.
- **Error normalisation.** Every failure becomes one `ApiError` with `status`, `code`, `message`, optional validation `details`, and flags for network errors and timeouts. Validation paths map onto form fields.
- **Single-flight session refresh.** A `401 UNAUTHENTICATED` triggers one `POST /auth/refresh` shared by all concurrent requests, then the original request is retried once. If the refresh fails, the cache is cleared and the user is sent to `/login`.
- **Query keys** come from one factory (`src/lib/api/query-keys.ts`), so invalidation never relies on hand-typed arrays.
- **Polling.** While any document is `PROCESSING`, the list refetches every 3 seconds, slowing to 8 seconds after a minute, and stops when nothing is processing. Polling pauses in hidden tabs.

### Authentication

Tokens are HttpOnly cookies set by the API. The client never reads, stores or logs them. Route protection does not rely on Next.js middleware, because the cookie may belong to a different host. Instead, `AuthGate` in the `(app)` layout calls `GET /auth/me`, shows a skeleton while checking, and redirects to `/login` on `401`.

### Chat and citations

- Answers are Markdown. `[n]` markers become citation pills that open `sources[n - 1]` of the same message in the sources inspector.
- Titles, pages, section labels and excerpts always come from the database snapshot stored by the API, never from the model's text.
- If `provider` is `null` and there are no sources, no AI call was made, and the client shows the "not found" state.
- Old chats keep their citations after a document is deleted. The inspector then shows "This document was deleted".

### Quizzes

The playable quiz contains no correct answers, so nothing can leak before submitting. Answers are kept only in component state. The score, correct answers, explanations and source locations arrive in the response to the attempt.

### Exports

Files are fetched with Axios as bytes (cookies attached), then saved through a temporary object URL. This works whether the API is same-site or cross-site. Flashcard CSV files keep their UTF-8 byte order mark, so Bangla opens correctly in Excel.

---

## 10. Deployment

The recommended setup is the web client on **Vercel** and the API on **Render**.

### Environment on each side

| Side | Variable | Value |
|---|---|---|
| Vercel | `NEXT_PUBLIC_API_URL` | The API URL, for example `https://<api-name>.onrender.com/api` |
| Vercel | `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | The same ID as the backend |
| Vercel | `NEXT_PUBLIC_DOCUMENT_MAX_MB` | Equal to the backend's `DOCUMENT_MAX_MB` |
| Vercel | `NEXT_PUBLIC_APP_URL` | The deployed web origin, for example `https://<app-name>.vercel.app` |
| Render | `FRONTEND_ORIGIN` | The exact deployed web origin, with no trailing slash |
| Render | `NODE_ENV` | `production` |

Also add the deployed web origin to **Authorized JavaScript origins** in the Google Cloud OAuth client.

### Cookies and topology

Cookie authentication works smoothly only when the browser treats the web app and the API as the **same site**.

| Option | Description | Verdict |
|---|---|---|
| A. Direct calls, same site | Web and API share a registrable domain (for example `app.example.com` and `api.example.com`), or both run on `localhost` | Works. Local development uses this |
| B. Same-origin proxy | Next.js rewrites `/api/*` to the backend, so the browser only talks to its own origin | Works across different hosts. Set `NEXT_PUBLIC_API_URL=/api`. Verify that the `Origin` header is forwarded and that uploads up to the size limit pass through |
| C. Different sites, direct calls | For example `*.vercel.app` calling `*.onrender.com` | Browsers restrict cross-site cookies, so sign-in is likely to fail unless the backend's cookie `SameSite` setting and CORS are configured for it |

Switching between A and B only changes `NEXT_PUBLIC_API_URL`. No host is hard-coded anywhere in the client.

### Deploy steps

1. Deploy the API and confirm `GET /health` returns `{"status":"ok","database":"up"}`.
2. Import this repository in Vercel and set the environment variables above.
3. Set `FRONTEND_ORIGIN` on the API to the Vercel origin and redeploy the API.
4. Add the Vercel origin to the Google OAuth client.
5. Run the [testing checklist](#11-testing-checklist) once on the deployed pair of URLs.

A free Render instance can go to sleep, so the first request after a pause may take several seconds.

---

## 11. Testing checklist

Run this on the deployed site, using small text-based files.

1. Register with a new email, log out, log in. Reload and confirm the session persists.
2. Create a subject. Upload a text PDF and a DOCX and watch both reach `READY` without refreshing.
3. Upload the same file again and expect the duplicate message with an option to select the existing document.
4. Upload a `.txt` file and expect the unsupported type message.
5. Start a chat over one document, ask an answerable question and click the citation pill to open the source.
6. Ask something not in the notes and expect the "not found" state.
7. Ask in Bangla about a Bangla document and check the answer is readable.
8. Generate a summary, a flashcard set and a quiz. Take the quiz, submit, and check the results.
9. Confirm that `GET /study/quizzes/:id` contains no `correctIndex` or `explanation`.
10. Export flashcards as CSV and the summary as Markdown. Open the CSV in a spreadsheet.
11. Delete a document and reopen an old chat: its sources remain, marked "This document was deleted".
12. Check dark and light themes at 360, 768, 1024, 1280 and 1440px with no horizontal scroll.

---

## 12. Known limitations

- Only text-based PDF and DOCX files are supported. Scanned documents are rejected by the API.
- The "answered by a backup model" badge is only available for answers received in the current session, because the API returns that flag only when a message is sent.
- The chat list shows the 50 most recent chats and has no pagination yet.
- Exiting a quiz discards the in-progress answers by design, without a confirmation.
- There are no automated tests yet. Quality is checked with ESLint, TypeScript and the manual checklist above.
- On a free hosting tier, the first request after inactivity can be slow.

---

## 13. Conventions

- **Commits** follow [Conventional Commits](https://www.conventionalcommits.org/), for example `feat(chat): add sources inspector`.
- **Imports** are relative. Generated shadcn files in `components/ui` are kept as generated.
- **Route files stay thin.** A `page.tsx` or `layout.tsx` only composes feature components.
- **Colours** come from CSS custom properties only.
- **UI text is English.** User content (notes, questions, answers) can be in any script.
- **Feature layout:** inside a feature, `api.ts` holds the Axios calls, `queries.ts` the TanStack hooks and `components/` the UI. Components never call Axios directly.