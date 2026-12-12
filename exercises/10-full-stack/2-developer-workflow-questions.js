/*
1. GIT INITIALIZATION
Create a new project directory and initialize a Git repository.
Create an initial commit containing your project files.
Practice checking repository status and viewing commit history.
*/

/*
2. FEATURE BRANCH WORKFLOW
Starting from main, create a feature branch named
feature/user-profile. Make a change, commit it, and
push the branch to GitHub.
Simulate the workflow you would use before opening a PR.
*/

/*
3. PULL REQUEST WORKFLOW
Create a feature branch for a new API endpoint.
Push it to GitHub and open a pull request against main.
Write a PR description explaining the feature, changes,
and how you tested it.
*/

/*
4. MERGE CONFLICTS
Create two branches that modify the same lines in a file.
Attempt to merge them and resolve the resulting conflict.
Remove conflict markers, test the final code, and commit
the resolved changes.
*/

/*
5. MERGE VS. REBASE
Create a feature branch and make multiple commits.
Practice merging main into your branch, then repeat
using rebase. Inspect the commit history and compare
the resulting histories.
*/

/*
6. GITIGNORE
Create a .gitignore file for a MERN application.
Exclude node_modules, environment files, build output,
logs, and operating-system-specific files.
Verify that Git no longer tracks ignored files.
*/

/*
7. SECRET EXPOSURE
Simulate accidentally committing an API key or database
credential. Practice the steps you would take to revoke
and rotate the exposed credential, update environment
variables, and prevent future commits.
*/

/*
8. ENVIRONMENT VARIABLES
Create separate development and production environment
configurations for a full-stack application.
Store the database URL, JWT secret, and API URLs in
environment variables instead of hardcoding them.
*/

/*
9. DEBUGGING A FRONTEND ERROR
Create a JavaScript runtime error in a React component.
Use browser DevTools to inspect the console, locate
the source file, set a breakpoint, and identify the
problem. Fix it and verify the component works.
*/

/*
10. DEBUGGING AN API REQUEST
Create a React component that fetches data from an
Express endpoint. Intentionally introduce an incorrect
API URL or server error.
Use the browser Network tab and server logs to diagnose
the failed request and correct it.
*/

/*
11. ESLINT CONFIGURATION
Configure ESLint in a JavaScript or React project.
Introduce an unused variable, an undefined reference,
and another lint violation. Run ESLint and fix the
reported problems without suppressing warnings.
*/

/*
12. PRETTIER CONFIGURATION
Configure Prettier for your project.
Intentionally format several files inconsistently.
Run Prettier to automatically format them and configure
your editor or scripts to apply consistent formatting.
*/

/*
13. ESLINT VS. PRETTIER
Configure both ESLint and Prettier in the same project.
Create one formatting issue and one code-quality issue.
Run each tool and identify which problem each tool catches.
*/

/*
14. UNIT TESTING
Write unit tests for a utility function that validates
an email address. Include valid inputs, invalid inputs,
and edge cases. Use Vitest or Jest.
*/

/*
15. REACT COMPONENT TESTING
Create a React login form with email and password fields.
Use React Testing Library to test that the fields render,
users can enter values, and submitting the form triggers
the expected behavior.
*/

/*
16. INTEGRATION TESTING
Create an Express POST /api/users endpoint.
Write an integration test that sends a request, validates
the response status and body, and verifies that the
expected user is created.
Use an isolated test database or test environment.
*/

/*
17. MOCKING
Write a unit test for a frontend component that fetches
data from an API. Mock the API request and test both
successful responses and failed requests without
depending on a real backend.
*/

/*
18. TESTING ERROR HANDLING
Create an Express route that can return successful data,
a validation error, or a server error.
Write tests to verify the correct HTTP status codes
and response bodies for each scenario.
*/

/*
19. TEST COVERAGE
Run a coverage report for your utility functions or
React components. Identify untested branches and add
tests for important edge cases. Compare line coverage
and branch coverage.
*/

/*
20. PRODUCTION BUILD
Create a production build of a React application using
Vite. Inspect the generated output and compare it with
the development build. Identify differences in
minification, bundling, and asset output.
*/

/*
21. VITE ENVIRONMENT CONFIGURATION
Configure a Vite frontend to read an API URL from an
environment variable. Replace hardcoded API URLs
throughout the application with the configured value.
Make sure no private secrets are exposed to the browser.
*/

/*
22. EXPRESS ENVIRONMENT CONFIGURATION
Configure an Express backend to load environment
variables. Use them to configure the server port,
MongoDB connection, and JWT secret.
Verify that missing required variables are handled safely.
*/

/*
23. FULL-STACK DEPLOYMENT
Prepare a MERN application for deployment.
Configure the React frontend and Express backend
to run on separate hosting platforms.
Connect the backend to MongoDB Atlas and configure
the production API URL.
*/

/*
24. CORS CONFIGURATION
Deploy or simulate a frontend and backend running on
different origins. Configure Express CORS to allow
requests from the frontend's domain.
Test successful requests and requests from an
unauthorized origin.
*/

/*
25. PRODUCTION ROUTING
Configure a React application using React Router.
Create a nested route and navigate directly to it
through the browser address bar.
Configure the hosting platform's rewrite rules so
refreshing a nested route does not return a 404.
*/

/*
26. DEPLOYMENT ENVIRONMENT SEPARATION
Configure development, staging, and production
environments for your full-stack application.
Use different database connections and API URLs
without changing application source code.
*/

/*
27. CI WORKFLOW WITH GITHUB ACTIONS
Create a GitHub Actions workflow that runs whenever
code is pushed or a pull request is opened.
Configure it to install dependencies, run ESLint,
execute tests, and build your application.
Make the workflow fail if any step fails.
*/

/*
28. CI/CD DEPLOYMENT WORKFLOW
Extend your GitHub Actions workflow to deploy a
successful production build.
Configure the deployment to happen only after
required checks pass. Include a manual approval
step before production deployment.
*/

/*
29. DOCKERFILE
Create a Dockerfile for your Express backend.
Specify the Node.js base image, working directory,
dependency installation, application files, exposed
port, and startup command.
*/

/*
30. DOCKER COMPOSE
Create a docker-compose.yml file for a full-stack
development environment containing an Express API
and MongoDB database.
Configure ports, environment variables, and a
persistent database volume.
*/

/*
31. BUNDLE SIZE OPTIMIZATION
Inspect your React application's production bundle.
Identify unnecessarily large dependencies and unused
imports. Replace unnecessary imports and compare
the resulting bundle sizes.
*/

/*
32. TREE-SHAKING
Create two JavaScript modules that export multiple
functions. Import only one function into your
application and generate a production build.
Inspect the output to investigate whether unused
exports were removed.
*/

/*
33. LAZY LOADING
Create a React application with multiple routes.
Use React.lazy and Suspense to lazy-load a page
component. Inspect the production build to see
whether separate JavaScript chunks are generated.
*/

/*
34. LIGHTHOUSE PERFORMANCE AUDIT
Run Lighthouse against your production application.
Identify at least three performance or accessibility
issues and implement improvements. Run Lighthouse
again and compare the results.
*/

/*
35. DEBUGGING A FAILED CI PIPELINE
Introduce a failing test or lint error into your project.
Push the changes to GitHub and inspect the failed
GitHub Actions workflow.
Identify the failing step, fix the underlying problem,
and verify that the pipeline passes.
*/
