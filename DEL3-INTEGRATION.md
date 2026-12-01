# Del 3 – Model-siden og udgifter

| Fil | Hvad |
|---|---|
| `src/pages/MyJobs.jsx` | **Se egne jobs** (model) – route `/my-jobs` |
| `src/pages/AddExpense.jsx` | **Tilføj udgift til et job** (model) – route `/my-jobs/:id/expense` |
| `src/pages/JobExpenses.jsx` | **Se udgifter for et job** (manager) – route `/jobs/:id/expenses` |
| `src/services/expenseService.js` | Api-kald til jobs og udgifter, bygger på `api()` fra `src/api.js` |
| `src/components/ui/index.jsx` | Fælles UI-komponenter: `PageHeader`, `Card`, `Button`, `Field`, `Message`, `Loading`, `EmptyState`, `Table` |
| `src/components/ui/format.js` | Fælles formattering: `formatDate`, `formatAmount`, `fullName`, `jobLabel`, `todayIso` |
| `src/styles/ui.css` | Fælles styling. Indlæses automatisk af `components/ui`, så den gælder hele appen |

## Bruger fra del 1
- `api(path, { method, body })` fra `src/api.js`
- `useAuth()` fra `src/auth/AuthContext.jsx` → `user.modelId` (når en model opretter en udgift)

## Routes (fra App.jsx)
Siderne følger de routes der står i `src/App.jsx`:
- `/my-jobs` og `/my-jobs/:id/expense` (Model)
- `/jobs/:id/expenses` (Manager)

"Mine jobs" har et "+ Tilføj udgift"-link på hvert job, og "Udgifter"-linket
i Alle jobs fører til udgiftssiden. Derfor kræves ingen ekstra links i navbaren.

## Fælles styling
`src/styles/ui.css` styler også almindelige elementer (navbar, `<section>`, formularer,
tabeller, knapper og `className="error"`), så alle sider ser ens ud uden at
skulle bruge ui-komponenterne.
