# Sprint 3 Review and Retrospective

Sprint: Sprint 3 - Final Development (December 13 – December 27, 2026)
Written: December 13, 2026

## Sprint Goal
Improve the Study Planner beyond its initial MVP and prepare the application for final submission.

## Completed Work
- Weekly Study Workload Dashboard (LR-15) and Daily Workload Calculations (LR-16): a Monday–Sunday view of estimated study hours per day, with workload bars and weekly totals.
- Overloaded Day Warnings (LR-17): days with more than three estimated hours are flagged, with the assignments that cause the overload.
- Smart Study Suggestions (LR-18): the dashboard suggests the lightest remaining day this week to work on each of the next three assignments.
- Final Application Testing and Bug Fixes (LR-58): three bugs found and fixed, automated tests expanded from 7 to 14, and the layout, Docker setup, and data persistence checked.
- Merged pull request #5 into `main`, which deployed the changes to Google Cloud Run through GitHub Actions.
- Updated the Jira board so story and subtask statuses match the implemented work.

The Docker, CI/CD, and Cloud Run tasks (LR-55 to LR-57) are also in this Jira sprint. That work was completed in Sprint 2 and continued to work throughout Sprint 3.

## Sprint Review
The live application is available at:

https://study-planner-1053304824393.us-central1.run.app

The dashboard now shows the week's workload, warns about overloaded days, and suggests when to study. All 14 automated tests passed, and the merge to `main` deployed automatically.

### Not Completed
These stories were not built and were moved to the backlog:
- Student Registration, Login, Logout, and Personal Data Isolation (LR-7 to LR-10).
- Class Schedule with recurring meeting times (LR-11).

These subtasks remain open under completed stories:
- Updating a class schedule when classes change (LR-36).
- Navigating between weeks on the dashboard (LR-45).
- Integrating an AI service for study suggestions (LR-52, LR-53). The suggestions are rule-based instead.

## Retrospective

### What Went Well
- GitHub Actions ran the tests on every push and pull request, and merging to `main` deployed the application with no manual steps.
- Moving the workload and suggestion logic out of the page code made it possible to test it automatically.
- Each bug fix came with automated tests, and those tests were confirmed to fail on the old code, which showed the fixes worked.

### Challenges
- Final testing found three bugs that the existing tests did not cover: editing a completed assignment reopened it, study suggestions could point to days that had already passed, and long assignment titles made the page scroll sideways on phones.
- The Jira board had fallen out of step with the code. Five stories marked To Do were already built, and four user-account stories had not been started.
- The original LR-18 story called for AI-generated suggestions, but the implementation uses rule-based logic. The story was reworded to match what was built.
- The Cloud Run deployment stores its SQLite database inside the container, so data is lost on every deployment.

### Improvements
- Add automated tests for each feature as it is built, including frontend logic.
- Update Jira as each piece of work is finished, not at the end of the sprint.
- Move data to persistent storage, such as Cloud SQL or a mounted Cloud Storage volume, before adding user accounts.
- Until then, re-add demo data after each deployment.

## Sprint Outcome
The Sprint 3 feature work was completed, tested, and deployed. User accounts and class meeting times remain in the backlog for future work.
