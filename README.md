# Study Planner

A lightweight student productivity web application for organizing classes, assignment deadlines, and estimated study time.

## MVP features

- Create, edit, and delete classes.
- Create, edit, and delete assignments.
- Set due dates, estimated study hours, and optional notes.
- Associate assignments with classes.
- Mark assignments complete or reopen them.
- View upcoming tasks, completed tasks, and remaining estimated study hours.
- Store application data in SQLite.

## Technology

- Frontend: HTML, CSS, vanilla JavaScript
- Backend: Node.js and Express
- Database: SQLite using better-sqlite3
- Containerization: Docker and Docker Compose

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
cd backend
npm install
npm start
```

Open http://localhost:8080.

The SQLite database is created automatically in `backend/data/`.

## Run with Docker

Requirements: Docker Desktop.

From the repository root:

```bash
docker compose up --build
```

Open http://localhost:8080.

To stop the application:

```bash
docker compose down
```

Docker Compose stores database data in a named volume so it survives container restarts.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| GET, POST | `/api/classes` | List or create classes |
| PUT, DELETE | `/api/classes/:id` | Update or delete a class |
| GET, POST | `/api/assignments` | List or create assignments |
| PUT, DELETE | `/api/assignments/:id` | Update or delete an assignment |
| PATCH | `/api/assignments/:id/complete` | Toggle completion |

## Project structure

```text
study-planner/
├── .github/
│   └── workflows/
│       └── ci.yml            # Tests, then deploys main to Cloud Run
├── Frontend/
│   ├── index.html
│   ├── styles.css
│   ├── planner.js            # Weekly workload and study-suggestion logic
│   └── app.js                # Page rendering and API calls
├── backend/
│   ├── package.json
│   ├── server.js             # Express API and SQLite database
│   └── test/
│       ├── api.test.js       # API tests
│       └── planner.test.js   # Workload and suggestion tests
├── docs/                     # Sprint plans, reviews, and retrospectives
├── .dockerignore
├── .gitignore
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## Current project status

The application provides class and assignment management, dashboard statistics, a weekly study workload dashboard, overloaded-day warnings, and study suggestions, backed by a REST API and SQLite. It has 14 automated tests, runs in Docker, and deploys automatically to Google Cloud Run when changes are merged into `main`.

### Known limitations

- There are no user accounts. Everyone using the same deployment sees and edits the same data.
- On Google Cloud Run, the SQLite database is stored inside the running container. It is reset on every deployment, and each running instance keeps its own copy.
- Workload is calculated from assignment due dates. It does not represent separately scheduled study sessions.
- The dashboard shows the current week only, and study suggestions only consider days in the current week.
- Classes do not store recurring meeting times.

## AI tool usage

AI assistance (ChatGPT) was used to help plan the MVP architecture, generate an initial implementation, draft API routes, prepare Docker configuration, and organize project documentation. The project owner should review, run, test, and understand the generated code before submission. Any additional AI tools used during development should be added here with a description of their contribution.

Claude (Anthropic), through Claude Code, was used in Sprint 3 on December 13, 2026 to:

- Review the codebase and find bugs.
- Fix three bugs: editing a completed assignment reopened it, study suggestions could point to days that had already passed, and long assignment titles made the page scroll sideways on phones.
- Move the weekly workload and study-suggestion logic into `Frontend/planner.js` so it could be tested, and add 7 automated tests (14 in total).
- Commit, push, and merge these changes (pull request #5), which deployed them to Google Cloud Run.
- Update the Jira board to match the implemented work.
- Update this README and write the Sprint 3 documentation.

The project owner approved each of these steps before it was carried out.

## Development workflow

Features should be developed on descriptive feature branches, reviewed, and merged into `main` through pull requests. Use clear commit messages that describe the change. Record testing and deployment outcomes in the project documentation.

## Google Cloud Deployment

**Live Application:** https://study-planner-1053304824393.us-central1.run.app

The Study Planner MVP was successfully deployed using Google Cloud Run in the `us-central1` region.

### Deployment Process
1. Created the Google Cloud project `study-planner-mvp-2026`.
2. Linked a Google Cloud billing account.
3. Enabled Cloud Run, Cloud Build, and Artifact Registry.
4. Built and deployed the application using the Google Cloud CLI.
5. Verified that the live application loads and supports adding classes, adding assignments, and marking assignments complete.

### Deployment Challenge
Google Cloud initially blocked service activation because billing was not linked. After linking the billing account, deployment completed successfully.

## AI Development Assistance

ChatGPT assisted with MVP architecture, initial code generation, API routes, Docker configuration, troubleshooting, and deployment. The application was tested locally, in Docker, and on Google Cloud Run. Claude assisted with Sprint 3 bug fixes, tests, Jira updates, and documentation, as described under [AI tool usage](#ai-tool-usage).

## Continuous Integration (GitHub Actions)

A GitHub Actions workflow was added at `.github/workflows/ci.yml`.

The workflow automatically runs when code is pushed to the `main` or `feature/mvp-foundation` branches or when a pull request targets `main`.

### Automated Checks
1. Checks out the repository.
2. Sets up Node.js 22.
3. Installs backend dependencies.
4. Runs the automated tests (`npm test`).
5. Checks the backend JavaScript syntax.

The workflow was successfully executed through GitHub Actions, and the latest run passed.

## Continuous Integration and Deployment (CI/CD)

The project uses GitHub Actions to automatically test and deploy the Study Planner application.

### Automated Testing
- Uses Node.js built-in test runner and Supertest.
- Runs 14 automated tests: 9 API tests and 5 tests of the workload and study-suggestion logic.
- Tests class creation, assignment creation, input validation, assignment completion, editing completed assignments, weekly workload totals, and study suggestions.
- All 14 tests passed in the latest GitHub Actions run on `main` (December 13, 2026). Sprint 2 started with 7 API tests.

### Deployment Pipeline
The GitHub Actions workflow performs these steps:
1. Checks out the repository.
2. Installs backend dependencies.
3. Runs automated API tests.
4. Checks backend JavaScript syntax.
5. Authenticates with Google Cloud using Workload Identity Federation.
6. Automatically deploys the application to Google Cloud Run after successful tests on the main branch.

### Deployment Results
- Deployment platform: Google Cloud Run
- Region: us-central1
- Revision verified in Sprint 2: study-planner-00002-8j6
- Deployment status: Successful
- Traffic: 100%
- Most recent automated deployment: merge of pull request #5 into `main` on December 13, 2026. Tests and deployment both passed in GitHub Actions.

**Live Application:** https://study-planner-1053304824393.us-central1.run.app

### Security
GitHub Actions authenticates with Google Cloud through Workload Identity Federation instead of storing service-account private keys in the repository.


## Sprint 3: Final Features

### Weekly Study Workload Dashboard
- Displays Monday through Sunday workload.
- Groups open assignments by due date.
- Calculates estimated study hours per day.
- Highlights days exceeding 3 study hours.
- Displays workload bars and weekly summaries.

### Overloaded Day Warnings
- Lists each day this week with more than 3 estimated study hours.
- Shows the assignments due that day and their estimated hours.
- Suggests spreading study time across lighter days.
- Shows a positive message when no day is overloaded.

### Smart Study Suggestions
- Suggests a study day for the next three upcoming assignments.
- Picks the lightest remaining day this week before the due date.
- Skips overloaded days and days that have already passed.
- If no suitable day remains, recommends prioritizing the assignment.
- Suggestions are rule-based. They do not use an AI service.

### Bug Fixes
- Editing a completed assignment no longer marks it as not completed.
- Study suggestions no longer point to days earlier in the week that have already passed.
- Long assignment titles no longer make the page scroll sideways on phone screens. They are shortened with an ellipsis instead.

### Application Features
- Create, edit, and delete classes and assignments.
- Assign tasks to classes.
- Set due dates and estimated study hours.
- Mark assignments as completed.
- Filter assignments by status.
- View task statistics and weekly workload.

### Technology Stack
- HTML, CSS, JavaScript, Node.js, Express, SQLite.
- Docker, Docker Compose, GitHub Actions, Google Cloud Run.

### Testing
Run `cd backend`, `npm ci`, and `npm test` to execute the 14 automated tests:

- `test/api.test.js` — 9 API tests, including a check that editing a completed assignment keeps it completed.
- `test/planner.test.js` — 5 tests for the weekly workload and study-suggestion logic in `Frontend/planner.js`, including a check that suggestions never point to a day that has already passed.

### Live Application
https://study-planner-1053304824393.us-central1.run.app

### GitHub Repository
https://github.com/Yummyburber/study-planner
