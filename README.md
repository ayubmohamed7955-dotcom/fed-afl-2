# ModelManagement – SW4FED Mandatory assignment 2

Front-end til et modelbureau, hvor managere og modeller kan holde styr på jobs og udgifter.
Lavet som en single page application med **React 19**, **Vite** og **React Router**.

## Gruppe

| Navn | AUID | Ansvar |
|------|------|--------|
| Mohamad Saleh Yassine | AU759451 | Fundament (routing, api-helper, auth), login/logout, opret model, opret manager |
| Mohamed Abdirahman Hassan Mahamod | AU758453 | Jobs: se alle jobs, opret job, tilføj/fjern model på job |
| Ayub Mohamed Yusuf | AU781514 | Model-siden og udgifter: mine jobs, tilføj udgift, udgifter for et job |

## Forudsætninger

- [Node.js](https://nodejs.org/) 20 eller nyere
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- `compose.yaml` fra opgavebeskrivelsen

## Kom i gang

### 1. Start api-serveren

Læg `compose.yaml` i en mappe, åbn mappen i en terminal og kør:

```bash
docker compose up
```

Første gang tager det et stykke tid. Serveren er klar, når
[http://localhost:8080/scalar](http://localhost:8080/scalar) kan åbnes.

### 2. Start front-end

I en ny terminal, i projektmappen:

```bash
npm install
npm run dev
```

Åbn [http://localhost:5173](http://localhost:5173).

Vite-proxyen i `vite.config.js` sender alle kald til `/api` videre til
`http://localhost:8080`, så der ikke er problemer med CORS eller det self-signede certifikat.

## Testbrugere

Serveren opretter disse brugere automatisk:

| Rolle   | Email       | Password   |
|---------|-------------|------------|
| Manager | boss@m.dk   | asdfQWER   |
| Model   | nc@m.dk     | Pas123     |
| Model   | hc@m.dk     | Pas123     |
| Model   | al@m.dk     | Pas123     |
| Model   | jk@m.dk     | Pas123     |

## User stories og sider

| User story               | Rolle   | Route                    |
|--------------------------|---------|--------------------------|
| Login                    | Alle    | `/login`                 |
| Logout                   | Alle    | Knappen "Log ud" i menuen |
| Opret ny model           | Manager | `/models/new`            |
| Opret ny manager         | Manager | `/managers/new`          |
| Opret nyt job            | Manager | `/jobs/new`              |
| Se alle jobs             | Manager | `/jobs`                  |
| Tilføj model til job     | Manager | `/jobs/:id`              |
| Fjern model fra job      | Manager | `/jobs/:id`              |
| Se udgifter for et job   | Manager | `/jobs/:id/expenses`     |
| Se egne jobs             | Model   | `/my-jobs`               |
| Tilføj udgift til et job | Model   | `/my-jobs/:id/expense`   |

## Projektstruktur

```
src/
  api.js                 Fælles funktion til alle api-kald (sender JWT med)
  main.jsx               Starter appen med BrowserRouter og AuthProvider
  App.jsx                Alle routes
  index.css              Fælles styling
  auth/
    AuthContext.jsx      Login, logout og brugerinfo fra JWT
    ProtectedRoute.jsx   Beskytter sider efter login og rolle
  components/
    Layout.jsx           Navbar og log ud-knap
  pages/                 Én fil pr. side
```

## Login og JWT

- Ved login sendes `POST /api/account/login` med email og password. Serveren returnerer et JWT.
- Tokenet gemmes i `localStorage` og sendes med som `Authorization: Bearer <token>` på alle
  andre kald via `api()` i `src/api.js`.
- Udløber tokenet (svar 401), bliver brugeren sendt til login-siden.
- `useAuth()` giver adgang til den indloggede bruger:
  - `user.role` er `"Manager"` eller `"Model"`
  - `user.modelId` er modellens id som tekst. Brug `Number(user.modelId)` i api-kald.

### Eksempel

```jsx
import { api } from "../api";
import { useAuth } from "../auth/AuthContext";

const { user } = useAuth();
const jobs = await api("/api/Jobs");
await api("/api/Jobs", { method: "POST", body: { customer: "Firma A" } });
```

## Arbejdsgang i git

- `main` indeholder altid en version, der virker.
- Nyt arbejde laves på en branch, fx `feature/job-list`.
- Ændringer kommer ind i `main` via en merge request, som en anden i gruppen reviewer.