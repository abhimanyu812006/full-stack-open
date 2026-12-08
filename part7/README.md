# Part 7 — React advanced topics

- `routed-anecdotes` — exercises 7.1–7.6: `useField`, reset without leaking `reset` to DOM, `useAnecdotes`, Fetch API, create/delete, routing and custom-hook usage.
- `bloglist` — exercises 7.7–7.20: frontend/backend monorepo, Error Boundary, not-found route, Prettier, Zustand version, users, user pages, comments and styling.
- `bloglist/frontend-query-context` — alternative 7.11–7.14 implementation using TanStack Query for blog server state and Context + `useReducer` for client state.

Run the BlogList monorepo with `npm run install:all`, then `npm run dev` for the frontend. Production flow: `npm run build` followed by `npm start`; the backend serves `frontend/dist`.
