# Part 7 BlogList monorepo

Frontend and backend are deliberately kept in one repository but retain separate `package.json` files (7.7). The frontend is based on Part 5 and is extended with error boundary, fallback route, Prettier configuration, persistent user service, users view, individual user view, anonymous comments, comment creation and styling (7.8–7.20).

The `frontend` app contains the Zustand implementation for 7.11–7.14. A second `frontend-query-context` directory documents the alternative React Query + Context implementation path.
