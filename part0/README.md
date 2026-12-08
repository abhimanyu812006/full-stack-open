# Part 0 — Fundamentals of Web apps

*Modified from upstream to add the DevTools walkthrough.*

| Exercise | Result |
| --- | --- |
| 0.1 HTML | [HTML notes](./0.1.md) |
| 0.2 CSS | [CSS notes](./0.2.md) |
| 0.3 HTML forms | [Form notes](./0.3.md) |
| 0.4 New note diagram | Traditional form submission sequence diagram in [0.4.md](./0.4.md) |
| 0.5 Single page app diagram | SPA loading sequence diagram in [0.5.md](./0.5.md) |
| 0.6 New note in SPA diagram | SPA note creation sequence diagram in [0.6.md](./0.6.md) |

## Follow a save in DevTools

1. Open the [regular notes page](https://studies.cs.helsinki.fi/exampleapp/notes), then open Network in DevTools and turn on **Preserve log**.
2. Save a short practice note with no personal info. Open `new_note` in the request list and check the form payload and the response's `Location` header. Look for the next request to `/exampleapp/notes`.
3. Try the same thing on the [SPA notes page](https://studies.cs.helsinki.fi/exampleapp/spa). Open `new_note_spa` and check the JSON payload and response status. The new note appears without a fresh document request.

Quick reminder for 0.6. The UI can show a note before the API confirms the save. Check the request status if you want to know whether it actually reached the server.
