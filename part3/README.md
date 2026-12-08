# Part 3 — Programming a server with NodeJS and Express

*Modified from upstream to add a local API check.*

The project is split into:

- `phonebook/backend` — Express API, MongoDB/Mongoose persistence, validation, logging, tests, and static-file serving.
- `phonebook/client` — the React frontend from Part 2, configured to use `/api/persons`.

## Local setup

1. Start the local MongoDB service.
2. In `phonebook/backend`, run `npm install` and `npm run dev`.
3. In `phonebook/client`, run `npm install` and `npm run dev` for development.
4. To create the local production version served by Express, run `npm run build:backend` in `phonebook/client`, then start the backend with `npm start`.

The database URI defaults to `mongodb://127.0.0.1:27017/fullstackopen_phonebook`. It can be overridden with `MONGODB_URI` in a local `.env` file. Secrets and `.env` files are not committed.

With MongoDB and the backend running, check the API directly before opening the UI:

```sh
curl -i http://localhost:3001/api/persons
```

A working API returns HTTP 200 and a JSON array. An empty array is normal with a fresh database.

The course's cloud deployment steps (3.10 and 3.21) are intentionally not performed, per the local-only requirement.
