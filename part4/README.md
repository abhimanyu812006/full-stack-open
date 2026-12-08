# Part 4 — Testing Express servers, user administration and token authentication

Exercises 4.1–4.23 are implemented locally in `bloglist`.

The application contains:

- modular Express backend and MongoDB/Mongoose models;
- blog CRUD endpoints;
- unit tests for list helper functions;
- Supertest API tests with a separate local test database;
- user creation with bcrypt password hashes;
- login with expiring JWT tokens;
- token extraction and user extraction middleware;
- creator population and ownership checks for deleting blogs.

## Run locally

The backend uses `mongodb://127.0.0.1:27017/fullstackopen_bloglist` by default. Set `MONGODB_URI` in a local `.env` file to use another database.

```bash
cd part4/bloglist
npm install
npm start
```

Development mode uses Node's watch mode:

```bash
npm run dev
```

Tests use the local test database `fullstackopen_bloglist_test`:

```bash
npm test
npm run lint
```

No external registration, deployment, or password/token service is used.
