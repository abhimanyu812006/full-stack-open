# Part 5 — Testing React apps and end-to-end testing

Exercises 5.1–5.31 are implemented in `bloglist`.

The app is the frontend for the local Part 4 backend:

- login with localStorage persistence and logout;
- blog creation, likes, deletion, notifications, and sorting;
- reusable `Togglable` using `props.children` and a component ref;
- React Router views for blogs, login, blog details, and new blog;
- Material UI styling for forms, navigation, notifications, and blog details;
- Vitest + React Testing Library tests for Blog and BlogForm;
- Playwright end-to-end tests for login and blog workflows.

## Run locally

Start the Part 4 backend first from `part4/bloglist` with a local MongoDB running:

```bash
npm start
```

Then start this frontend:

```bash
cd part5/bloglist
npm install
npm run dev
```

The Vite proxy forwards `/api` requests to `http://localhost:3003`.

Checks:

```bash
npm run lint
npm test
npm run test:e2e
```

The Playwright tests expect the backend and Vite development server to be running locally. No external registration or deployment is used.
