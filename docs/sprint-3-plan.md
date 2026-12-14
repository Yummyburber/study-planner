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
