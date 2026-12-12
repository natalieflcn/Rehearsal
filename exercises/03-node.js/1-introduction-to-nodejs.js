/*
 * NODE.JS CODING PRACTICE
 * Junior Full-Stack Developer Interview Preparation
 *
 * Complete each exercise independently.
 * Do not use Express unless an exercise explicitly asks you to.
 */

/*
 * 1. BUILD A BASIC HTTP SERVER
 *
 * Use Node's built-in http module to create a server.
 *
 * Requirements:
 * - Create an HTTP server.
 * - Listen on port 3000.
 * - Return a welcome message when someone visits the root URL.
 * - Set the appropriate Content-Type response header.
 * - Return a 404 status and message for any other URL.
 */

/*
 * 2. IMPLEMENT BASIC ROUTING
 *
 * Extend your HTTP server to support multiple routes.
 *
 * Requirements:
 * - GET /      → Return a welcome message.
 * - GET /api   → Return a JSON object containing an API message.
 * - GET /about → Return an about-page message.
 * - Any other route → Return a 404 response.
 *
 * Use the request object's URL and method to determine
 * which response should be sent.
 */

/*
 * 3. CREATE A REUSABLE ROUTER MODULE
 *
 * Refactor your routing logic into a separate module.
 *
 * Requirements:
 * - Create a routes.js file.
 * - Export a function that handles incoming requests.
 * - Import that function into your server.js file.
 * - Keep server creation and route-handling logic separate.
 *
 * Goal: Practice Node.js modules, imports, and exports.
 */

/*
 * 4. READ AND RETURN A FILE ASYNCHRONOUSLY
 *
 * Create a route that reads a local JSON file and returns
 * its contents to the client.
 *
 * Requirements:
 * - Use the built-in fs module.
 * - Use the asynchronous readFile method.
 * - Return the file contents as a response.
 * - Handle potential file-reading errors.
 * - Return an appropriate HTTP status if the file cannot
 *   be read.
 *
 * Do not use readFileSync inside the request handler.
 */

/*
 * 5. BUILD A JSON API WITH QUERY PARAMETERS
 *
 * Create an endpoint that returns a collection of users.
 *
 * Requirements:
 * - Create an array of at least five user objects.
 * - Each user should have an id, name, and role.
 * - Support GET /api/users.
 * - Support GET /api/users?role=admin.
 * - Filter the returned users based on the role query parameter.
 * - Return the results as JSON.
 * - Handle requests where no users match the filter.
 *
 * Use Node's URL functionality to parse query parameters.
 */

/*
 * 6. BUILD A SIMPLE POST ENDPOINT
 *
 * Create an endpoint that accepts a new user from the client.
 *
 * Requirements:
 * - Support POST /api/users.
 * - Read the incoming request body.
 * - Parse the incoming JSON data.
 * - Validate that the user has a name and email.
 * - Add the new user to your in-memory users array.
 * - Return the newly created user with HTTP status 201.
 * - Handle malformed JSON and invalid input.
 */

/*
 * 7. CREATE A REUSABLE FILE UTILITY
 *
 * Create a separate utility module for working with files.
 *
 * Requirements:
 * - Create a fileUtils.js module.
 * - Export an asynchronous function that reads a file.
 * - Export another asynchronous function that writes data
 *   to a file.
 * - Import and use both functions in your server.
 * - Handle errors without crashing the application.
 *
 * Goal: Practice reusable modules and asynchronous operations.
 */

/*
 * 8. CREATE A SIMPLE HTML TEMPLATE ENGINE
 *
 * Build a basic HTML page using a template file.
 *
 * Requirements:
 * - Create an HTML template containing placeholders such as
 *   {{name}} and {{role}}.
 * - Read the template when the server starts, not on every request.
 * - Replace the placeholders with dynamic user data.
 * - Return the generated HTML to the browser.
 * - Set the appropriate Content-Type header.
 */

/*
 * 9. BUILD A PRODUCTION-STYLE NPM PROJECT
 *
 * Create a small Node.js project and configure its dependencies.
 *
 * Requirements:
 * - Initialize the project with npm.
 * - Install one production dependency.
 * - Install one development dependency.
 * - Create an npm script to start your application.
 * - Create another script for a development workflow.
 * - Explain through your package configuration why each
 *   dependency belongs in its respective category.
 *
 * Goal: Practice package.json, npm scripts, and dependencies.
 */

/*
 * 10. REFACTOR YOUR SERVER FOR ERROR HANDLING
 *
 * Review your previous exercises and improve the server's
 * reliability.
 *
 * Requirements:
 * - Create reusable functions for sending JSON responses.
 * - Use appropriate HTTP status codes.
 * - Handle invalid routes and unsupported HTTP methods.
 * - Handle malformed request bodies.
 * - Prevent a response from being sent more than once.
 * - Keep asynchronous operations from causing unhandled errors.
 *
 * Goal: Practice writing maintainable backend code.
 */
