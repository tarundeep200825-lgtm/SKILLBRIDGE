# SkillBridge: Student Skill Exchange Portal

Students list skills they can **teach** and skills they want to **learn**, find each other, become friends, chat, exchange skills and review each other.

**Course:** Front End Engineering-II (25CSE0203) and Database Management System (24CSE0209)
**College:** Chitkara University Institute of Engineering & Technology

## Team
- Tarundeep: 2510991245
- Jashanjot: 2510991162
- Bhavishya Sharma: 2510991155

## Tech stack
React 18, Vite, React Router 6, Context API, Zustand, Axios, Bootstrap 5, Vitest + React Testing Library, MySQL (database folder)

## Run it
```bash
npm install
npm run dev        # open the printed link, usually http://localhost:5173
```
Login with any email and a password like `abc123` (it is a demo, data lives in memory).

| Command | What it does |
|---|---|
| `npm run dev` | Start the app while developing |
| `npm test` | Run all 27 tests |
| `npm run build` | Make the production build in `dist/` |
| `npm run preview` | Open the production build locally |

## What the app has
Login, Register, Forgot and Reset password (all validated) | Dashboard with live numbers | Profile (+ GitHub profile viewer using a third-party API) and Edit Profile | My Skills (add, edit, delete) | Browse Skills (search, filter by type and level, sort, pagination, **Request Exchange** that really sends) | Discover Students (search, branch filter, sort, student profile page) | Friends (accept, reject, add, cancel, remove) | Chat (emoji, seen, auto reply) | Exchanges (incoming, active, completed, sent, review) | Notifications (page + dropdown, unread badge) | Admin (users, reports, statistics) | Dark mode | 404 page and error boundary.

Turn on the **Demo error** switch in the top bar to see every page's error + Retry state.

## Folder structure
```
src/
  components/  reusable UI: InputField, Modal, ConfirmModal, Tabs, Pagination, Spinner, SkillCard...
  context/     global state with Context API: Auth, Toast, Theme
  store/       global state with Zustand: notification count
  hooks/       custom hooks: useAsync, useDebounce
  pages/       one file per screen (lazy loaded)
  services/    api.js (axios) and mockApi.js (fake backend with delay)
  utils/       validators
  data/        mock data
  tests/       unit + integration tests
database/      MySQL scripts, ER diagram, data dictionary (DBMS project)
docs/          STUDY_GUIDE.md (read this!), DBMS_NOTES.md
```

## Connecting a real backend later
All pages call functions from `src/services/mockApi.js`. Replace the body of each function with an axios call (`src/services/api.js` already has the instance and reads `VITE_API_URL` from `.env`, see `.env.example`). The pages do not change.

## Deploy (Vercel / Netlify)
1. Push to GitHub. 2. Import the repo in Vercel (or Netlify). 3. Build command `npm run build`, output folder `dist`. `vercel.json` and `public/_redirects` already make page refresh work for React Router. Add `VITE_API_URL` under Environment Variables if you use a backend.

## Documents
- `docs/STUDY_GUIDE.md`: every FEE topic, where it is in the code, how to explain it, viva questions
- `docs/DBMS_NOTES.md`, `database/README.md`: DBMS project guide
