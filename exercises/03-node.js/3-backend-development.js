// ==========================================
// NODE.JS CODING EXERCISES
// HTTP, SERVERS & APIs
// ==========================================

// 1. CREATE A BASIC HTTP SERVER
// Import Node's built-in HTTP module and create a server.
// Make the server listen on port 3000.
// When a client visits the root URL ("/"), respond with
// a 200 status code and the message "Welcome to my server!".
// Log a message to the console when the server starts.

// 2. UNDERSTAND THE REQUEST-RESPONSE MODEL
// Extend your HTTP server to inspect incoming requests.
// Log the HTTP method, requested URL, and HTTP version
// whenever a client makes a request.
// Return a response confirming that the request was received.

// 3. HANDLE MULTIPLE HTTP METHODS
// Create a server that handles three different HTTP methods:
// - GET: Return "Fetching data".
// - POST: Return "Creating data".
// - DELETE: Return "Deleting data".
// Return a 405 status code for any unsupported method.

// 4. IMPLEMENT URL ROUTING
// Extend your server to handle different URL paths:
// - GET /       → Return "Home page".
// - GET /about  → Return "About page".
// - GET /users  → Return a JSON array of three users.
// Return a 404 status code when a route doesn't exist.

// 5. BUILD A JSON RESPONSE
// Create a GET endpoint at /api/products.
// Return an array of product objects containing:
// - id
// - name
// - price
// Set the appropriate HTTP response header to indicate
// that the response contains JSON.
// Ensure the client receives valid JSON.

// 6. PARSE AN INCOMING REQUEST BODY
// Create a POST endpoint at /api/users.
// Accept a JSON request body containing a user's name and email.
// Read the incoming request data using Node.js streams.
// Convert the received JSON string into a JavaScript object.
// Return the submitted user information in the response.
// Handle invalid JSON gracefully.

// 7. IMPLEMENT QUERY PARAMETERS
// Create a GET endpoint at /api/search.
// Accept a query parameter named "name".
// Example request: /api/search?name=John
// Extract the query parameter from the requested URL.
// Return a JSON response containing the search term.
// Return a 400 status code if the parameter is missing.

// 8. IMPLEMENT HTTP STATUS CODES
// Create an API endpoint at /api/users/:id.
// Return a user object when the requested ID exists.
// Return a 404 status code when the user cannot be found.
// Use appropriate HTTP status codes for successful
// and unsuccessful requests.

// 9. BUILD A SIMPLE REST API
// Create an in-memory collection of users.
// Implement the following endpoints:
// - GET /api/users       → Retrieve all users.
// - GET /api/users/:id   → Retrieve one user.
// - POST /api/users      → Create a new user.
// - DELETE /api/users/:id → Delete a user.
// Make sure each endpoint returns an appropriate
// status code and JSON response.

// 10. SIMULATE A FRONTEND-BACKEND CONNECTION
// Build a Node.js HTTP server exposing a GET endpoint
// at /api/profile.
// Return a JSON object containing a user's name, email,
// and occupation.
// Then write a separate Node.js client script that:
// - Sends an HTTP request to your server.
// - Receives the server's response.
// - Parses the JSON response.
// - Logs the user's profile information.
// Handle unsuccessful responses and connection errors.
