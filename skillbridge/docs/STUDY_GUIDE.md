# Front End Engineering-II: Study Guide for SkillBridge

Goal: you can open any file, say **what it does and why**. Each topic below has: the idea in one line, where to find it, and a sentence you can say in the viva.

## 5-minute demo script
1. **Login** with an empty form: validation errors appear. Log in: toast. (forms, validation, Context, toast)
2. **Browse Skills**: type in search (debounce), change type / level / sort, go to page 2 (filter, sort, pagination).
3. Click **Request Exchange**: modal, validation, send. Button changes to *Request Sent*. Check **Exchanges > Sent** and the bell (CRUD, state, Zustand).
4. **My Skills**: add, edit, delete with confirm modal (CRUD, modal).
5. Switch **Demo error** on, open any page, click **Retry** (loading, error, retry).
6. Open **Profile**, search a GitHub user (third-party API).
7. Toggle **dark mode**. Open `/abc` for the 404 page.
8. Run `npm test` (27 tests pass) and `npm run build` (code split files).

## Part 1: React fundamentals (Lectures 19-42)

| Topic | Idea | Where |
|---|---|---|
| Component, JSX, props | A function that returns UI; props are its inputs | `components/SkillCard.jsx` |
| State (`useState`) | Data that changes and redraws the screen | `pages/BrowseSkills.jsx` (`query`, `page`) |
| Controlled form | Input value comes from state, `onChange` updates it | `components/InputField.jsx`, `pages/Login.jsx` |
| Rendering lists, keys | `.map()` with a unique `key` | `pages/Friends.jsx` |
| Conditional rendering | `{condition && <div/>}` and ternary | `PageState.jsx`, buttons in `SkillCard.jsx` |
| `useEffect` | Run code after render (fetch data, reset page) | `hooks/useAsync.js`, `useDebounce.js` |
| `useRef` | Reach a DOM element / keep a value | `Login.jsx` (focus email), `Chat.jsx` (scroll to bottom) |
| `useMemo` | Remember a calculated value | `BrowseSkills.jsx` (filter + sort) |
| `useCallback` | Remember a function | `BrowseSkills.jsx` `openRequest`, `Discover.jsx` |
| `React.memo` | Skip redrawing when props are same | `SkillCard.jsx`, `StudentCard.jsx` |
| Custom hook | Reusable logic starting with `use` | `useAsync`, `useDebounce` |
| Lifting state up | Parent owns the state, child gets props | `BrowseSkills` owns `selectedSkill`, modal receives it |
| Prop drilling | Passing props through many levels (solved by Context) | See `AuthContext` below |

**Say this:** "`useMemo` caches the filtered list so it is recalculated only when skills, search text or filters change; `memo(SkillCard)` stops all 6 cards redrawing when only the search box changes."

## Part 2: Routing (Lectures 37-48)

| Topic | Where |
|---|---|
| Routes, `Navigate` | `App.jsx` |
| Nested layout | `components/DashboardLayout.jsx` (sidebar + navbar around every page) |
| Dynamic route and params | `/discover/:id` -> `useParams()` in `pages/StudentProfile.jsx`; `/reset-password/:token` |
| Protected routes | `components/ProtectedRoute.jsx`: no user means redirect to login |
| 404 page | `path="*"` -> `pages/NotFound.jsx` |
| Active links | `NavLink` in `Sidebar.jsx` |

## Part 3: State management (Lectures 49-54)

* **Local state** = belongs to one component (`useState`): form fields, current tab.
* **Global state** = needed in many places. We use two tools on purpose:
  * **Context API** (built into React): `AuthContext` (who is logged in), `ToastContext` (show a toast from anywhere), `ThemeContext` (dark mode). Wrapped around the app in `main.jsx`.
  * **Zustand** (small library, simpler than Redux Toolkit): `store/notificationStore.js` keeps the unread count shown in sidebar + navbar. No Provider needed.
* **Context vs Zustand vs Redux Toolkit:** Context is good for rarely changing values; Zustand/Redux are for frequently changing shared data. Redux Toolkit has more structure (slices, reducers, one store); Zustand is the same idea with less code.
* **Async state:** every API call has 3 states: *loading, error, success*. `hooks/useAsync.js` handles it; `PageState.jsx` draws spinner / error box / content.

## Part 4: Forms and reusable UI (Lectures 55-66)

| Topic | Where |
|---|---|
| Validation functions | `utils/validators.js` (pure functions, easy to test) |
| Reusable input | `components/InputField.jsx` (input, select, textarea + error text) |
| Modal | `Modal.jsx`, `ConfirmModal.jsx`, `RequestExchangeModal.jsx`, `ReviewModal.jsx` |
| Tabs | `Tabs.jsx` (Friends, Exchanges, Admin, Notifications) |
| Dropdown | notification bell in `Navbar.jsx` |
| Toast | `ToastContext.jsx` |
| Search / filter / sort | `BrowseSkills.jsx`, `Discover.jsx`, `AdminDashboard.jsx` |

Flow of a validated form: user types -> state updates -> on submit `validateX(form)` returns an errors object -> if it has keys, show errors and stop -> else call the API.

## Part 5: REST, async, CRUD (Lectures 67-72)

| Topic | Where |
|---|---|
| Axios instance | `services/api.js` (base URL from `.env`) |
| Fake REST layer with delay | `services/mockApi.js` (same shape as real API functions) |
| Loading, error, retry | `useAsync` + `PageState` + `ErrorMessage` (Retry button) |
| CRUD | `MySkills.jsx` (Create, Read, Update, Delete) |
| Pagination | `Pagination.jsx` + `slice()` in Browse and Discover |
| Debounce | `useDebounce.js`: waits 400 ms after the last key press |
| Third-party API | `components/GithubCard.jsx` calls `api.github.com` |

**Debounce in one line:** without it, typing "react" would filter 5 times; with it, once after you stop.

## Part 6: Testing, performance, deployment (Lectures 73-90)

| Topic | Where |
|---|---|
| Unit tests | `tests/validators.test.js`, `useDebounce.test.jsx`, `mockApi.test.js` |
| Component tests | `tests/components.test.jsx` (InputField, Pagination, ConfirmModal, Tabs...) |
| Integration tests | `tests/pages.test.jsx`: whole Login and Browse flow including Request Exchange |
| Tools | Vitest (test runner, like Jest) + React Testing Library (test like a user: find by text, click, type) |
| Code splitting, lazy loading | `App.jsx`: `React.lazy` + `Suspense`; `npm run build` shows one small file per page |
| Memoization | `useMemo`, `useCallback`, `memo` (see Part 1) |
| Error boundary | `components/ErrorBoundary.jsx` |
| Env variables | `.env.example`, `import.meta.env.VITE_API_URL` in `services/api.js` |
| Build and deploy | `npm run build`, `vercel.json`, `public/_redirects` |

**A test in plain words:** *arrange* (render the page), *act* (type, click), *assert* (expect the text on screen). Example: `pages.test.jsx` > "Request Exchange: validates, sends and disables the button".

## Part 7: HTML, CSS, JS basics (Lectures 1-36) used here
* Semantic and responsive layout with Bootstrap grid (`row`, `col-md-4`), flex utilities.
* CSS variables for the theme and dark mode (`index.css`, `:root` and `[data-bs-theme='dark']`).
* ES6+: arrow functions, destructuring, spread (`{...form, [e.target.name]: value}`), template strings, modules (`import/export`), `async/await`, `Promise`, `localStorage` (login and theme), JSON.

## Things an examiner may ask
1. **Why is there a mock API?** Backend is a separate module; the mock has the same function names and returns promises with a delay, so loading and error states are real and swapping to Axios is a small change.
2. **Why `key` in lists?** So React can match items between renders.
3. **Why `useEffect` has `[]` / dependencies?** The array tells React when to run it again.
4. **Why are `reload` and `refresh` different?** `reload` shows the spinner (Retry); `refresh` fetches quietly after an action.
5. **How is login kept after refresh?** Name and email are saved in `localStorage` and read by `AuthContext`.
6. **Is it secure?** The login here is a demo. A real app verifies the password on the server (bcrypt + JWT) and protects routes with a token.
7. **What would you add next?** Real Express + MySQL backend (the `database/` folder is ready), image upload (Cloudinary), emails (EmailJS), TypeScript.
