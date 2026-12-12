/*
 * NODE.JS JUNIOR FULL-STACK INTERVIEW PRACTICE
 *
 * Complete each exercise without looking up a solution first.
 * Focus on writing working code and understanding why it works.
 */

// 1. CommonJS Modules
// Create two files: math.js and app.js.
// In math.js, export functions for addition, subtraction,
// multiplication, and division using module.exports.
// In app.js, import those functions using require() and
// execute each function with sample values.

// 2. ES Modules
// Recreate Exercise 1 using ES module syntax.
// Use import/export instead of require/module.exports.
// Configure your package.json to support ES modules.

// 3. Asynchronous File System Operations
// Use Node's built-in fs/promises module to:
// - Create a text file.
// - Write a message to it.
// - Read the file asynchronously.
// - Append another message.
// - Read the updated contents.
// Handle errors using try/catch.
// Do not use synchronous filesystem methods.

// 4. Error-First Callbacks
// Create a function called readUserData() that accepts
// a file path and a callback.
// Read the file using the callback-based fs module.
// Follow Node's error-first callback convention:
// callback(error, data).
// Handle both successful reads and file errors.

// 5. Promises
// Create a function called getUser() that returns a Promise.
// Resolve with a user object after a simulated asynchronous
// operation, or reject with an error if the user is not found.
// Consume the Promise using .then() and .catch().

// 6. Async/Await and Error Handling
// Create an async function called getUserProfile().
// Simulate fetching a user from an API.
// Then fetch that user's posts using their ID.
// Use await to execute the operations in sequence.
// Handle errors with try/catch.

// 7. Promise.all() vs Promise.allSettled()
// Create three asynchronous functions that simulate fetching:
// - User information
// - User posts
// - User notifications
// Execute them concurrently using Promise.all().
// Then recreate the operation using Promise.allSettled().
// Make one request reject and compare the results.

// 8. Event Loop
// Write a Node.js script containing:
// - A synchronous console.log()
// - setTimeout()
// - setImmediate()
// - Promise.resolve().then()
// - process.nextTick()
// Predict the output order before running the script.
// Explain why the callbacks execute in that order.

// 9. Avoid Blocking the Event Loop
// Create an HTTP server that handles incoming requests.
// Add a CPU-intensive operation to one endpoint.
// Observe how that operation affects other incoming requests.
// Refactor the endpoint to avoid blocking the event loop.
// Compare the server's responsiveness.

// 10. Streams
// Use Node's built-in fs and stream modules to:
// - Create a readable stream from a large text file.
// - Create a writable stream for a destination file.
// - Pipe the readable stream into the writable stream.
// Handle stream errors and completion.
// Avoid reading the entire file into memory at once.

// 11. HTTP Server
// Use Node's built-in http module to create a server.
// Implement endpoints for:
// - GET /users
// - GET /health
// Return appropriate status codes, headers, and JSON responses.
// Explain the purpose of the request and response objects.

// 12. Express Middleware
// Create an Express application with:
// - A request logger middleware
// - express.json() middleware
// - A custom middleware that adds a timestamp to req
// - A route that returns the timestamp
// Ensure middleware executes in the correct order.

// 13. RESTful CRUD API
// Create an Express API for managing products.
// Implement:
// - GET /products
// - GET /products/:id
// - POST /products
// - PATCH /products/:id
// - DELETE /products/:id
// Use an in-memory array for storage.
// Return appropriate HTTP status codes and JSON responses.

// 14. PUT vs PATCH
// Extend your product API with both PUT and PATCH endpoints.
// PUT should replace the entire product resource.
// PATCH should update only the provided fields.
// Test both endpoints and verify that PATCH preserves
// fields that were not included in the request.

// 15. Request Validation
// Create a POST /users endpoint.
// Validate incoming request data using Zod.
// Require a valid email and a password meeting
// a minimum length.
// Return a 400 response with useful validation errors
// when the input is invalid.
// Never assume frontend validation is sufficient.

// 16. Centralized Error Handling
// Create a custom AppError class that accepts:
// - An error message
// - An HTTP status code
// Create Express error-handling middleware.
// Pass errors to next(error) from route handlers.
// Return a consistent JSON error response.
// Include a 404 handler for unknown routes.

// 17. Environment Variables
// Create a Node.js application that uses dotenv.
// Store the following values in a .env file:
// - PORT
// - DATABASE_URL
// - JWT_SECRET
// Read the values using process.env.
// Add .env to .gitignore.
// Ensure the application does not expose secrets
// in its API responses.

// 18. Authentication vs Authorization
// Create an Express API with two middleware functions:
// - authenticateUser(): verifies a user's identity.
// - authorizeAdmin(): checks whether the authenticated
//   user has an admin role.
// Attach the authenticated user to req.user.
// Return 401 for unauthenticated requests
// and 403 for authenticated users without permission.

// 19. JWT Authentication
// Implement a basic JWT authentication flow.
// Create:
// - A login endpoint that signs a JWT.
// - A middleware that extracts a Bearer token.
// - Token verification using jwt.verify().
// - A protected GET /me endpoint.
// Include a user ID and expiration in the token payload.
// Never store passwords or other secrets in the JWT payload.

// 20. Password Hashing with bcrypt
// Create a user registration endpoint.
// Use bcrypt to:
// - Hash the user's password before saving it.
// - Use an appropriate salt/cost factor.
// - Compare the submitted password during login.
// Never store or return plaintext passwords.
// Explain why bcrypt is preferable to MD5 or SHA-256
// for password storage.

// 21. Registration and Login Flow
// Build a complete registration and login feature.
// Registration should:
// - Validate incoming data.
// - Check whether the email is already registered.
// - Hash the password.
// - Save the new user.
// - Return a 201 response without exposing the password hash.
// Login should:
// - Find the user by email.
// - Compare the submitted password with bcrypt.
// - Return a generic invalid-credentials error.
// - Issue a JWT or session after successful authentication.

// 22. Secure Authentication Cookies
// Modify your JWT authentication flow to store the token
// in an HttpOnly, Secure, SameSite cookie.
// Configure the cookie's expiration.
// Create a logout endpoint that clears the cookie.
// Explain why HttpOnly cookies are safer than storing
// authentication tokens in localStorage.
// Consider the need for CSRF protection.

// 23. CORS Configuration
// Create an Express API that accepts requests from
// a specific frontend origin.
// Install and configure the cors package.
// Allow only approved origins.
// Test requests from an allowed origin and an
// unapproved origin.
// Explain what CORS protects and why it is enforced
// by browsers.

// 24. Rate Limiting
// Install and configure express-rate-limit.
// Apply a general request limit to your API.
// Configure a stricter limit for the login endpoint.
// Return HTTP 429 when a client exceeds the limit.
// Test the behavior by sending repeated requests.

// 25. Pagination
// Create a GET /products endpoint that supports:
// - page query parameter
// - limit query parameter
// Validate the query parameters and enforce a maximum limit.
// Return the requested products along with metadata:
// - total results
// - current page
// - page size
// - total pages

// 26. API Versioning and Health Checks
// Create the following endpoints:
// - GET /api/v1/users
// - GET /health
// The health endpoint should return a successful response
// when the application is running.
// Explain why API versioning helps prevent breaking
// existing clients.

// 27. REST API Project Structure
// Refactor your Express application into separate modules:
// - routes/
// - controllers/
// - services/
// - models/
// - middleware/
// - config/
// Keep app.js responsible for configuring Express.
// Keep server.js responsible for starting the server.
// Explain the responsibility of each layer.

// 28. Unhandled Promise Rejections
// Create an async operation that intentionally rejects
// a Promise without handling the error.
// Observe how Node.js handles the unhandled rejection.
// Add process-level unhandledRejection handling.
// Log the error and shut down the process gracefully
// rather than silently ignoring the failure.

// 29. Process and Environment Information
// Write a Node.js script that uses the process object to:
// - Read environment variables.
// - Display the current working directory.
// - Display the Node.js version.
// - Read command-line arguments.
// - Exit with an appropriate status code.
// Explain the difference between process.env and
// process.argv.

// 30. Complete Full-Stack Backend Feature
// Build a REST API feature for managing user bookmarks.
// Requirements:
// - Create a database model for bookmarks.
// - Implement CRUD endpoints.
// - Validate incoming request data.
// - Protect endpoints with JWT authentication.
// - Ensure users can only access their own bookmarks.
// - Add centralized error handling.
// - Implement pagination for GET /bookmarks.
// - Return appropriate HTTP status codes.
// - Test all endpoints using Postman.
// Organize the feature using routes, controllers,
// services, models, and middleware.
