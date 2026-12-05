# Project Necromancer

**COMP229 – Team Undefined**

**Live site:** https://project-necromancer.onrender.com

Raise abandoned projects from the dead. Developers **bury** projects they gave up on, and other developers can **resurrect** them, finish them, and mark them **revived**.

| Theme word | Meaning |
|---|---|
| Bury | Post an abandoned project |
| Graveyard | The list of all projects |
| Resurrect | Adopt someone else's dead project |
| Revived | A finished project |
| Necromancers | Users |

## Tech

**Back end:** Node.js, Express, MongoDB (Mongoose), JWT authentication.
**Front end (Release 2):** React 19 + Vite + TypeScript, Material UI, React Router, React Hook Form.

MVC structure:

```
server.js              Starts Express and connects to MongoDB
config/config.js       Port, JWT secret, MongoDB connection string
server/express.js      Express app, middleware, routes, error handling
server/models/         User and Project models
server/controllers/    Auth, user and project logic
server/routes/         REST API routes
server/helpers/        Database error messages
client/                React front end (pages, components, API calls)
```

### Front-end pages

| Page | Route | Notes |
|---|---|---|
| Home | `/` | Logo, site name, project counts, latest projects |
| Graveyard | `/graveyard` | All projects with status tabs, search, tech and cause filters |
| Project | `/projects/:id` | Details, pay respects, resurrect, abandon, mark revived, edit/delete (owner) |
| Bury a Project | `/bury` | Create (signed in) |
| Edit Project | `/projects/:id/edit` | Update (owner) |
| My Projects | `/my-projects` | Projects I buried / projects I'm reviving |
| My Profile | `/profile` | Read, update and delete my account |
| Sign In / Sign Up | `/signin`, `/signup` | |

## Setup

1. Copy `.env.example` to `.env` and set your own `JWT_SECRET`.
2. Make sure MongoDB is running (local default: `mongodb://127.0.0.1:27017/ProjectNecromancer`).
3. Install and run:

```bash
npm install
npm install --prefix client
npm run dev --prefix client
```

This starts the API on http://localhost:3000 and the React site on http://localhost:5173 (Vite forwards `/api` and `/auth` to the API).

Production build: `npm run build` then `npm start` – Express serves the built React app from `client/dist`.

## REST API

"Token" means the request needs `Authorization: Bearer <token>` from sign in.

### Auth

| Method | URL | Action | Token |
|---|---|---|---|
| POST | /auth/signin | Sign in, returns a JWT | – |
| GET | /auth/signout | Sign out | – |

### Users

| Method | URL | Action | Token |
|---|---|---|---|
| POST | /api/users | Sign up (create user) | – |
| GET | /api/users | List users | – |
| GET | /api/users/:userId | Get a user | yes |
| PUT | /api/users/:userId | Update your own account | yes (own account) |
| DELETE | /api/users/:userId | Delete your own account | yes (own account) |

### Projects

| Method | URL | Action | Token |
|---|---|---|---|
| GET | /api/projects | The graveyard. Filters: `?status=`, `?tech=`, `?cause=`, `?search=` | – |
| GET | /api/projects/mine | Projects you buried and projects you adopted | yes |
| GET | /api/projects/:projectId | One project | – |
| POST | /api/projects | Bury a project | yes |
| PUT | /api/projects/:projectId | Edit a project | yes (owner) |
| DELETE | /api/projects/:projectId | Remove a project | yes (owner) |
| POST | /api/projects/:projectId/resurrect | Adopt a dead project | yes (not the owner) |
| POST | /api/projects/:projectId/abandon | Give the project back to the grave | yes (adopter) |
| PUT | /api/projects/:projectId/revive | Mark it revived, body: `{ "revivedLink": "https://..." }` | yes (adopter) |
| POST | /api/projects/:projectId/respects | Pay respects (+1) | – |

### Project fields

| Field | Type | Notes |
|---|---|---|
| name | String | required, max 100 |
| description | String | required, max 2000 |
| repoLink | String | required, must start with http:// or https:// |
| techStack | [String] | e.g. `["Unity", "C#"]` |
| causeOfDeath | String | Scope creep, Lost motivation, No time, Too hard, New shiny idea, Exams, Engine or framework update, Other |
| epitaph | String | max 200 |
| status | String | Dead → Being Revived → Revived (set by the server) |
| respects | Number | set by the server |
| owner | User | set from the token |
| adoptedBy | User | set when resurrected |
| revivedLink | String | set when revived |

### Example: bury a project

```json
{
  "name": "Dungeon Crawler",
  "description": "Top-down roguelike, half done",
  "repoLink": "https://github.com/example/dungeon-crawler",
  "techStack": ["Unity", "C#"],
  "causeOfDeath": "Scope creep",
  "epitaph": "It had 47 menus and no gameplay."
}
```

## Testing

Run these from the `client` folder.

| Command | What it does |
|---|---|
| `npm test` | Unit tests (Vitest + React Testing Library), including a snapshot test of the project card |
| `npm run cy:open` | Opens Cypress to run the end-to-end tests by hand (needs `npm run dev` running) |
| `npm run cy:run` | Runs all end-to-end tests and records a video to `cypress/videos` |
| `npm run cy:live` | Runs the end-to-end tests against the live Render site |

## Performance

- Pages load only when opened (React `lazy` + `Suspense` code splitting).
- Only the Latin Roboto font files are loaded.
- Express compresses responses (gzip) and caches built files for a year.
- The team logo was resized and compressed (27 KB to 7 KB).
- MongoDB indexes on status, owner and adoptedBy speed up the Graveyard and My Projects queries.
- Read-only list queries use `.lean()`, which skips building full Mongoose documents.

## Deployment

The app is deployed on Render as one web service, with the database on MongoDB Atlas.

- Build command: `npm install && npm run build`
- Start command: `npm start`
- Environment variables: `MONGODB_URI`, `JWT_SECRET`, `CYPRESS_INSTALL_BINARY=0`

Render redeploys automatically whenever `main` changes on GitHub.
