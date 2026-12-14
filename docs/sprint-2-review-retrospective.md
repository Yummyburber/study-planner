# Sprint 2 Review and Retrospective

## Sprint Goal
Implement automated testing and continuous integration and deployment for the Study Planner.

## Completed Work
- Configured GitHub Actions.
- Added seven automated API tests using Supertest.
- Added backend JavaScript syntax checking.
- Configured Google Cloud authentication using Workload Identity Federation.
- Connected GitHub Actions to Google Cloud Run deployment.
- Successfully deployed the application through the automated pipeline.
- Verified that the deployed application was receiving 100% of traffic.

## Sprint Review
The CI/CD pipeline successfully runs automated tests before deployment. A successful workflow can deploy the application to Google Cloud Run. The live application is available at:

https://study-planner-1053304824393.us-central1.run.app

## Retrospective

### What Went Well
- Automated tests successfully verified important API functionality.
- GitHub Actions successfully ran the testing workflow.
- Google Cloud Run deployment was automated.
- Workload Identity Federation avoided storing service-account keys in GitHub.

### Challenges
- Initial deployment failed because the GitHub deployment service account lacked permission to access the Cloud Storage source bucket.
- Additional Google Cloud IAM permissions were required before deployment succeeded.

### Improvements
- Continue expanding automated test coverage.
- Review cloud permissions and use the minimum permissions necessary.
- Test new features before merging them into the main branch.

## Sprint Outcome
The Sprint 2 CI/CD objective was successfully demonstrated.
