# Del 3 – Model-siden og udgifter

Filerne følger samme mappestruktur som resten af repoet (`pages/`, `components/` osv. i roden).

| Fil | Hvad |
|---|---|
| `pages/MyJobs.jsx` | **Se egne jobs** (model) |
| `pages/AddExpense.jsx` | **Tilføj udgift til et job** (model) |
| `pages/JobExpenses.jsx` | **Se udgifter for et job** (manager) |
| `services/expenseService.js` | Api-kald til jobs og udgifter, bygger på `api()` fra `src/api.js` |
| `components/ui/index.jsx` | Fælles UI-komponenter: `PageHeader`, `Card`, `Button`, `Field`, `Message`, `Loading`, `EmptyState`, `Table` |
| `components/ui/format.js` | Fælles formattering: `formatDate`, `formatAmount`, `fullName`, `jobLabel`, `todayIso` |
| `styles/ui.css` | Fælles styling (alle klasser starter med `ui-`) |

## Bruger fra del 1
- `api(path, { method, body })` fra `src/api.js`
- `useAuth()` fra `auth/AuthContext.jsx` → `user.modelId` (når en model opretter en udgift)

## Kobles på i App.jsx og main.jsx

```jsx
// main.jsx
import "../styles/ui.css";

// App.jsx
import MyJobs from "../pages/MyJobs";
import AddExpense from "../pages/AddExpense";
import JobExpenses from "../pages/JobExpenses";

<Route element={<ProtectedRoute role="Model" />}>
  <Route path="/my-jobs" element={<MyJobs />} />
  <Route path="/expenses/new" element={<AddExpense />} />
</Route>
<Route element={<ProtectedRoute role="Manager" />}>
  <Route path="/jobs/expenses" element={<JobExpenses />} />
</Route>
```

Links i `components/Layout.jsx`:
- Model: `/my-jobs` (findes allerede) og `/expenses/new` ("Tilføj udgift")
- Manager: `/jobs/expenses` ("Udgifter")

## Til del 2
Link til udgifterne for et bestemt job: `` <Link to={`/jobs/expenses?jobId=${job.jobId}`}>Udgifter</Link> ``

## Hvis mapperne flyttes ind i src/
Flyt `pages/`, `components/`, `services/`, `styles/` og `auth/` samlet. Så skal kun importen i
`services/expenseService.js` rettes fra `"../src/api"` til `"../api"`.
