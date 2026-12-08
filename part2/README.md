# Part 2 — Communicating with server

*Modified from upstream to document the updated Phonebook controls and Countries weather lookup.*

- `courseinfo` — exercises 2.1–2.5
- `phonebook` — exercises 2.6–2.17, including the local `json-server` backend
- `countries` — exercises 2.18–2.20, including country details and capital weather

## Running the apps

From the app folder, run:

```bash
npm ci
npm run dev
```

For `phonebook`, run the API from the same folder in a seperate terminal:

```bash
npm run server
```

The Phonebook reads from `http://localhost:3001`. Add a practice contact, change its number by submitting the same name, and use the filter to find it again.

In Countries, try searching for India. Once India is selected or is the only match, the app loads weather for New Delhi from Open-Meteo. No API key is needed.
