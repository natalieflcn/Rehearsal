/*
=========================================================
EXPRESS.JS — JUNIOR FULL-STACK INTERVIEW PRACTICE
=========================================================

1. EXPRESS ROUTING
Create an Express server with the following routes:
- GET /users       → Return all users.
- GET /users/:id   → Return a single user by ID.
- POST /users      → Create a new user.
- PATCH /users/:id → Update an existing user.
- DELETE /users/:id → Delete a user.

Use an array of mock users instead of a database.
*/

/*
2. HTTP METHODS & STATUS CODES
Implement a REST API for a /tasks resource.
Use the appropriate HTTP methods and status codes:
- GET should return 200.
- POST should return 201.
- PUT should replace an existing task.
- PATCH should partially update a task.
- DELETE should return 204 when successful.

Return appropriate errors when a task doesn't exist.
*/

/*
3. MIDDLEWARE
Create custom Express middleware that:
- Logs the HTTP method and request URL.
- Logs the current timestamp.
- Calls next() to continue the request lifecycle.

Register it globally using app.use().
*/

/*
4. REQUEST BODY PARSING
Create a POST /products endpoint that accepts JSON data.
Configure Express to parse incoming JSON request bodies.
Return the submitted product information in the response.
*/

/*
5. ROUTE-LEVEL MIDDLEWARE
Create an authentication middleware that checks whether
a request contains a valid API key in its headers.

Protect GET /admin so only authenticated requests can
access it. Return 401 if authentication fails.
*/

/*
6. ERROR-HANDLING MIDDLEWARE
Create centralized Express error-handling middleware.
It should:
- Accept (err, req, res, next).
- Log the error on the server.
- Return a JSON error response.
- Avoid exposing stack traces to clients.

Register it after all routes.
*/

/*
7. ASYNC ERROR HANDLING
Create an asynchronous GET /users/:id endpoint that
retrieves a user using an async function.

Use try/catch and next(err) to forward errors to your
centralized error handler.
*/

/*
8. HTTP STATUS CODES
Create a GET /users/:id endpoint that:
- Returns 200 when a user is found.
- Returns 404 when the user doesn't exist.
- Returns 500 if an unexpected server error occurs.

Use consistent JSON response formats.
*/

/*
9. INPUT VALIDATION
Create a POST /tasks endpoint that validates incoming
request data before creating a task.

Require:
- A non-empty title.
- A description string.
- A valid boolean completed property.

Return 400 if validation fails and 201 if successful.
*/

/*
10. PATCH REQUEST SECURITY
Create a PATCH /users/:id endpoint that allows users
to update only their name and bio.

Do not blindly spread req.body into your database update.
Allowlist permitted fields and reject invalid input.
*/

/*
11. QUERY PARAMETERS & PAGINATION
Create GET /products?page=2&limit=20.

Requirements:
- Read page and limit from req.query.
- Convert query strings into numbers.
- Validate that both values are positive.
- Set a maximum limit of 100.
- Calculate the database skip value.
- Return the requested page of products.
*/

/*
12. CORS CONFIGURATION
Install and configure the cors package.

Configure your Express application to:
- Allow requests from a specific frontend origin.
- Reject unauthorized origins.
- Enable credentials only when necessary.

Test a request from an allowed origin.
*/

/*
13. RATE LIMITING
Install express-rate-limit.

Configure a rate limiter that:
- Allows a maximum of 100 requests.
- Uses a 15-minute time window.
- Returns HTTP 429 when the limit is exceeded.

Apply it globally or to a specific route.
*/

/*
14. AUTHENTICATION GUARD
Create authentication middleware that:
- Reads a JWT from the Authorization header.
- Verifies the token.
- Attaches the authenticated user to req.user.
- Calls next() when authentication succeeds.
- Returns 401 when the token is missing or invalid.

Protect a GET /profile endpoint with this middleware.
*/

/*
15. EXPRESS MIDDLEWARE ORDER
Build an Express application with the following middleware
and routes in the correct order:

- JSON body parser.
- Request logger.
- CORS middleware.
- Public routes.
- Authentication middleware.
- Protected routes.
- 404 handler.
- Centralized error handler.

Test that protected routes can access req.body and req.user.
*/

/*
16. CONSISTENT API RESPONSES
Create a reusable response helper that standardizes
successful API responses.

Use a consistent JSON structure containing:
- success
- message
- data

Create a matching error response structure and use it
throughout multiple endpoints.
*/

/*
17. INPUT SANITIZATION
Create middleware that trims whitespace from incoming
string values in req.body.

Apply it before your POST /users endpoint.

Consider how you would prevent unsafe MongoDB operators
from being passed through user-controlled input.
*/

/*
18. SQL INJECTION PREVENTION
Write a database query function that retrieves a user
by email using parameterized SQL queries.

Do not concatenate user input directly into the SQL
query string.

Explain in a code comment why parameterized queries
prevent SQL injection.
*/

/*
19. XSS & SECURITY HEADERS
Install and configure Helmet in your Express application.

Use it to apply security-related HTTP headers.

Add a code comment explaining how stored XSS can occur
when user-generated content is returned without proper
output escaping.
*/

/*
20. REQUEST BODY SIZE LIMIT
Configure express.json() to limit incoming JSON payloads
to a reasonable size.

Create error-handling middleware that identifies oversized
payload errors and returns HTTP 413 instead of 500.
*/

/*
21. PROMISE.ALL
Create an endpoint that retrieves a user's profile and
their orders using two independent asynchronous functions.

Use Promise.all() to execute both operations concurrently.

Return both results in a single JSON response.
*/

/*
22. PROMISE.ALLSETTLED
Create a dashboard endpoint that retrieves data from
five independent asynchronous services.

Use Promise.allSettled() so that:
- Successful requests return their data.
- Failed requests are recorded individually.
- One failed service doesn't prevent other results
  from being returned.
*/

/*
23. ASYNC FUNCTION & AWAIT
Create an async function that checks whether a user
has permission to access a protected resource.

Use await when calling the function inside an if statement.

Add a code comment explaining why checking the Promise
without awaiting it can produce incorrect results.
*/

/*
24. PROMISE ERROR HANDLING
Create an async POST /orders endpoint that:
- Creates an order.
- Charges the customer using the newly created order ID.
- Returns the completed order.

Handle failures without leaving unhandled Promise rejections.

Do not execute dependent operations in Promise.all().
*/

/*
25. PROMISE RETURN VALUES
Create a saveUser() function that calls an asynchronous
database.save() method.

Ensure saveUser() returns the Promise so callers can
await its completion and catch any errors.
*/

/*
26. EXTERNAL API VALIDATION
Create an Express endpoint that fetches user information
from an external API.

Validate that the response contains the required fields,
including a user ID.

Return an appropriate error if the external API returns
valid JSON but missing or invalid data.
*/

/*
27. EXTERNAL API ERROR HANDLING
Create an endpoint that depends on an external API.

If the external API fails:
- Log detailed error information on the server.
- Return a safe, generic error message to the client.
- Use an appropriate HTTP status code.
- Never expose API keys, stack traces, or internal URLs.
*/

/*
28. DEBUGGING: DOUBLE RESPONSES
Debug an Express route that sometimes throws:
"Cannot set headers after they are sent to the client."

Identify potential causes:
- Sending multiple responses.
- Missing return statements after res.json().
- Calling next() after sending a response.
- Sending a response in both try and catch blocks.

Rewrite the handler to guarantee only one response.
*/

/*
29. DEBUGGING: HANGING REQUESTS
Create a middleware function that validates a request
and forwards it to the next handler.

Identify why a request might remain pending forever
when middleware neither sends a response nor calls next().

Fix the middleware so every execution path either
responds or passes control forward.
*/

/*
30. DEBUGGING: UNHANDLED REJECTIONS
Create an asynchronous Express route that calls a
database function which may reject.

Intentionally omit error handling and observe the issue.

Then fix it using try/catch and next(err), or an
appropriate async error-handling approach.

Explain the difference between Express 4 and Express 5
when handling rejected Promises.
*/
