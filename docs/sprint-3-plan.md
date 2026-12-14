# Sprint 3 Plan

## Sprint Goal
Improve the Study Planner beyond its initial MVP and prepare the application for final submission.

## Planned Work

### User Experience
- Improve the visual consistency of the interface.
- Improve navigation and page layout.
- Add clearer feedback when users create or update information.

### Application Features
- Review existing class and assignment functionality.
- Improve assignment management.
- Investigate workload summaries and study planning improvements.

### Quality Assurance
- Test all existing application functionality.
- Fix discovered bugs.
- Expand automated API test coverage.
- Verify that the CI/CD pipeline continues to pass.

### Documentation
- Maintain the project README.
- Document completed Sprint 3 work.
- Keep Jira tasks and progress updated.
- Verify final GitHub, Google Cloud, Jira, and Confluence submission links.

## Definition of Done
A feature is complete when it works, has been tested, and its documentation is updated.

## Sprint 3 Implementation Update

### Weekly Study Workload Dashboard

Implemented a weekly workload dashboard in the frontend.

- Displays the current Monday–Sunday week.
- Groups open assignments by their due dates.
- Calculates estimated study hours for each day.
- Highlights days with more than three scheduled study hours.
- Displays workload bars and weekly workload summaries.
- Includes responsive layouts for smaller screens.

### Verification

- JavaScript syntax checked using `node --check`.
- All seven existing backend API tests passed.
- Docker image successfully rebuilt.
- Docker Compose successfully started the application.

The workload dashboard calculates workload using assignment due dates. It does not represent separately scheduled study sessions.

### Overloaded Day Warnings (LR-17)

- Lists each day this week with more than three estimated study hours.
- Shows the assignments due that day and their estimated hours.
- Suggests spreading study time across lighter days.
- Shows a positive message when no day is overloaded.

### Smart Study Suggestions (LR-18)

- Suggests a study day for the next three upcoming assignments.
- Picks the lightest remaining day this week before each due date.
- Skips overloaded days and days that have already passed.
- Recommends prioritizing an assignment when no suitable day remains.
- Uses rule-based logic rather than an AI service. The Jira story was reworded from "AI Study Suggestions" to match.

### Bug Fixes and Testing (LR-58)

- Fixed: editing a completed assignment marked it as not completed again, because the edit form does not send the completion status. The server now keeps the existing status unless a request sets it explicitly.
- Fixed: study suggestions could point to days earlier in the week that had already passed. Suggestions now only use today or later.
- Fixed: on phone screens, an assignment title too long for one line made the whole page scroll sideways. The layout grids can now shrink, so long titles are shortened with an ellipsis.
- Moved the weekly workload and suggestion logic into `Frontend/planner.js` so it can be tested in Node.
- Added 7 automated tests, bringing the total to 14: 9 API tests and 5 workload and suggestion tests. The new tests fail on the old code and pass on the fixed code.

### Final Verification (December 13, 2026)

- All 14 automated tests passed locally and in GitHub Actions.
- Both fixes were checked in the browser against a test database: editing a completed assignment kept it completed, and the suggestion pointed to the current day instead of an earlier one.
- Pull request #5 was merged into `main`, and GitHub Actions deployed it to Google Cloud Run.
- The live application serves the updated code.
- The layout was checked at phone width (375 pixels) and desktop width: no sideways scrolling, and the add-assignment form fits the screen.
- Docker Compose build, create and update operations in the container, and data surviving container and server restarts were all checked.
- The Jira board was updated to match the implemented work.
