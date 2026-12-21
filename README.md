# Daily Todos

A simple Next.js (App Router, TypeScript) todo app with day-based todos. No backend: data is stored in the browser's `localStorage`.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint
```

Requires Node.js 18.18+.

## Features

- Pick a day with the week strip (weekday names), prev/next week, a "Today" button or a date input. Defaults to today on every load.
- Add (empty titles rejected), toggle done, edit (Save/Cancel, Enter/Escape) and delete todos. Only the selected day's todos are shown.
- Data survives reloads and syncs across tabs.

## Structure

- `app/TodoApp.tsx` – state, persistence, add form
- `app/DayPicker.tsx` – day selection UI
- `app/TodoItem.tsx` – one todo row (toggle/edit/delete)
- `lib/dates.ts` – local-time `YYYY-MM-DD` helpers
- `lib/todos.ts` – `Todo` type and localStorage load/save

## Data contract

`localStorage["todos.v1"]` holds a JSON array of
`{ "id": string, "title": string, "done": boolean, "date": "YYYY-MM-DD" }` (local date). Invalid entries are dropped on load. The selected day is not persisted.
