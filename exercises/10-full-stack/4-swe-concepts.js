/*
1. REST API DESIGN
Design a REST API for a task management application.

Define endpoints for:
- Retrieving all tasks.
- Retrieving one task by ID.
- Creating a task.
- Updating a task.
- Deleting a task.

Use resource-based URLs, appropriate HTTP methods,
and appropriate status codes.
*/

/*
2. CRUD IMPLEMENTATION
Create an Express API for managing users.

Implement all four CRUD operations using an
in-memory array first:
- Create a user.
- Read users.
- Update a user.
- Delete a user.

Use unique IDs and handle requests for nonexistent users.
*/

/*
3. REQUEST/RESPONSE CYCLE
Build an Express endpoint that retrieves a list
of products.

Trace the complete request/response cycle:
- Receive an HTTP request.
- Execute logging middleware.
- Validate the request.
- Execute the route handler.
- Return a JSON response.

Add console logging to observe the execution order.
*/

/*
4. MVC ARCHITECTURE
Refactor a simple Express application into an MVC
structure.

Separate your application into:
- Models: database operations and data structure.
- Controllers: request handling and business logic.
- Routes: endpoint definitions.

Keep route files focused on connecting URLs
to controller functions.
*/

/*
5. SEPARATION OF CONCERNS
Create a user registration feature.

Separate the responsibilities into:
- Express route.
- Controller.
- Service.
- Database model.
- Validation middleware.

Ensure that each module has one clear responsibility
and communicates through well-defined inputs and outputs.
*/

/*
6. JSON API COMMUNICATION
Create an Express endpoint that returns an array
of user objects as JSON.

Build a frontend component that fetches the endpoint,
parses the JSON response, and displays the users.

Handle loading, empty, and error states.
*/

/*
7. CLIENT-SERVER COMMUNICATION
Build a small React application that communicates
with an Express backend.

Create an endpoint that returns a message from
the server. Fetch it from React and display it.

Verify that the frontend and backend can run
independently on different ports.
*/

/*
8. ENVIRONMENT VARIABLES
Configure a Node.js and Express application to use
environment variables for:
- Server port.
- Database connection string.
- JWT secret.
- Frontend origin.

Ensure sensitive values are not hardcoded or
committed to version control.
*/

/*
9. MODULAR JAVASCRIPT
Take a JavaScript file containing several unrelated
functions and refactor it into separate modules.

Use named exports and imports to organize:
- User utilities.
- Validation functions.
- API requests.
- Formatting helpers.

Keep each module focused on one responsibility.
*/

/*
10. REFACTORING
Choose an existing feature in one of your projects.
Refactor its implementation to improve readability,
organization, and maintainability without changing
its existing behavior.

Compare the original and refactored versions.
*/

/*
11. API ERROR HANDLING
Create an Express API that returns appropriate
responses for:
- Successful requests.
- Invalid request data.
- Missing resources.
- Unexpected server errors.

Use consistent JSON response structures and
centralized error-handling middleware.
*/

/*
12. HTTP METHODS AND STATUS CODES
Create an Express router for a products resource.

Implement GET, POST, PUT, PATCH, and DELETE.
Choose the appropriate status code for successful
creation, retrieval, updates, deletion, and failures.

Test each endpoint using Postman or another API client.
*/

/*
13. RESPONSIVE FULL-STACK FEATURE
Build a responsive product listing page that fetches
products from an Express API.

Display products in a responsive CSS Grid layout.
Include a search input that filters the displayed
products and handles an empty result.
*/

/*
14. CLIENT-SIDE CACHING
Create a frontend component that fetches product data
from an API.

Implement a simple in-memory cache so revisiting
the page can reuse previously retrieved data rather
than making an unnecessary request.

Provide a way to invalidate the cache when data changes.
*/

/*
15. DEVELOPMENT VS. PRODUCTION CONFIGURATION
Configure a full-stack application to use separate
development, staging, and production settings.

Use different database URLs, frontend URLs,
and credentials for each environment.

Keep the application code consistent across environments.
*/

/*
16. API SECURITY WITH HTTPS AND COOKIES
Create an Express authentication endpoint that sets
a session cookie after successful login.

Configure appropriate HttpOnly, Secure, and SameSite
cookie options. Explain how the settings differ
between local development and production.
*/

/*
17. SPA ROUTING
Build a React application with multiple routes using
React Router.

Navigate between pages without full browser reloads.
Add a fallback route for unknown URLs and configure
the hosting platform to serve the SPA entry point
when a nested route is refreshed.
*/

/*
18. REQUIREMENTS TO IMPLEMENTATION
Choose a feature for a task management application.

Write a user story and acceptance criteria before
implementing it.

Translate the requirements into a React component,
an Express endpoint, and the necessary data operations.
*/

/*
19. NPM PACKAGE MANAGEMENT
Create a Node.js project and initialize npm.

Install an external package, import it into your
application, and use one of its functions.

Inspect package.json and package-lock.json.
Add a custom npm script and run it from the CLI.
*/

/*
20. BUNDLING WITH VITE
Create a small React application using Vite.

Import multiple JavaScript modules, CSS files,
and images. Generate a production build and inspect
the output directory.

Compare the development server with the production build.
*/

/*
21. DOCKER CONTAINERIZATION
Create a Dockerfile for a simple Express application.

Package the Node.js runtime, dependencies, and
application code into a container.

Build the image and run the container locally.
Verify that the API endpoint responds correctly.
*/

/*
22. CLIENT-SIDE VS. SERVER-SIDE RENDERING
Create a simple React page that displays data fetched
from an API after the page loads.

Investigate how client-side rendering works.
Then explore how a framework supporting SSR would
render the same page on the server.

Compare the initial HTML and loading behavior.
*/

/*
23. STATIC SITE GENERATION
Create a small documentation or blog application.

Generate static HTML pages at build time using
a framework that supports static site generation.

Inspect the generated files and compare them
with a client-rendered page.
*/

/*
24. MVP FEATURE DEVELOPMENT
Build the minimum viable version of a task manager.

Include only:
- Creating tasks.
- Displaying tasks.
- Marking tasks complete.
- Deleting tasks.

Avoid adding unnecessary features until the
core functionality works reliably.
*/

/*
25. AGILE TICKET WORKFLOW
Create a GitHub issue for a new feature in your
application.

Include:
- A user story.
- Functional requirements.
- Acceptance criteria.
- Edge cases.
- A definition of done.

Create a feature branch, implement the task,
test it, and open a pull request referencing
the issue.
*/
