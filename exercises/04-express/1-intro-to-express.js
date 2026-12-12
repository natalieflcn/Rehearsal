/*
==========================================
EXPRESS.JS CODING EXERCISES
Junior Full-Stack Developer Interview Prep
==========================================

1. SET UP AN EXPRESS SERVER
- Initialize a Node.js project.
- Install Express.
- Import Express and initialize an Express application.
- Configure the application to listen on port 3000.
- Log a message when the server successfully starts.


2. CREATE YOUR FIRST API ENDPOINT
- Create a GET endpoint at /api/v1/users.
- Return a JSON response containing an array of three users.
- Include an appropriate HTTP status code.
- Test the endpoint using Postman or your browser.


3. IMPLEMENT MULTIPLE HTTP METHODS
- Create the following endpoints for a /api/v1/users resource:
  GET    /api/v1/users       → Retrieve all users.
  POST   /api/v1/users       → Create a new user.
  PATCH  /api/v1/users/:id   → Update an existing user.
  DELETE /api/v1/users/:id   → Delete a user.
- Use an in-memory array to store users.
- Return an appropriate response for each operation.


4. WORK WITH URL PARAMETERS
- Create a GET endpoint at /api/v1/users/:id.
- Retrieve the requested user's ID using req.params.
- Find the matching user in your in-memory collection.
- Return the user as JSON.
- Return a 404 status code if the user doesn't exist.


5. WORK WITH QUERY PARAMETERS
- Create a GET endpoint at /api/v1/users/search.
- Accept a query parameter named "name".
- Example: /api/v1/users/search?name=John
- Access the query string using req.query.
- Return users whose names match the search term.
- Return an appropriate response if no search term is provided.


6. PARSE INCOMING JSON REQUEST BODIES
- Configure Express to parse incoming JSON request bodies.
- Create a POST endpoint at /api/v1/users.
- Accept a JSON object containing a user's name and email.
- Access the submitted information through req.body.
- Add the new user to your in-memory collection.
- Return the newly created user with a 201 status code.


7. IMPLEMENT REQUEST VALIDATION
- Extend your POST /api/v1/users endpoint.
- Require the user to provide a name and email.
- Return a 400 status code if either field is missing.
- Include a descriptive error message in the response.
- Only create the user when the submitted data is valid.


8. IMPLEMENT RESTFUL UPDATE ROUTES
- Create a PATCH endpoint at /api/v1/users/:id.
- Retrieve the user ID from req.params.
- Accept updated user information through req.body.
- Update only the fields provided by the client.
- Return the updated user.
- Return a 404 status code if the user doesn't exist.


9. BUILD A CUSTOM MIDDLEWARE FUNCTION
- Create a custom middleware function that logs:
  - The HTTP method.
  - The requested URL.
  - The current timestamp.
- Register the middleware using app.use().
- Ensure it executes before your route handlers.
- Pass control to the next middleware or handler.


10. CREATE ROUTE-SPECIFIC MIDDLEWARE
- Create a middleware function that checks whether
  a request contains a custom header named "x-api-key".
- If the header is missing, return a 401 status code.
- If the header exists, allow the request to continue.
- Apply this middleware only to your protected routes.


11. ORGANIZE ROUTES USING EXPRESS.ROUTER()
- Create a separate usersRouter using express.Router().
- Move all user-related routes into the router.
- Mount the router in your main Express application.
- Ensure the routes are accessible under /api/v1/users.
- Keep your main app.js file organized.


12. USE THE ROUTE() METHOD
- Create a route for /api/v1/products.
- Use Express's .route() method to chain:
  GET  → Retrieve all products.
  POST → Create a new product.
- Keep both HTTP method handlers associated with
  the same route definition.


13. SEPARATE ROUTE HANDLERS INTO CONTROLLERS
- Create a /controllers directory.
- Create a userController.js file.
- Move the logic for retrieving, creating, updating,
  and deleting users into separate controller functions.
- Export the controller functions using module.exports.
- Import and connect them to your usersRouter.


14. IMPLEMENT API VERSIONING
- Create a version 1 API with the following endpoint:
  GET /api/v1/products
- Create a version 2 API with the following endpoint:
  GET /api/v2/products
- Return different response structures from each version.
- Organize the routes so both API versions can coexist.


15. FORMAT RESPONSES USING JSEND
- Create a GET endpoint at /api/v1/products.
- Return a JSON response using the JSend structure.
- Include:
  - A status field.
  - A results field containing the number of products.
  - A data field containing the products array.
- Ensure the response follows a consistent structure.


16. IMPLEMENT CENTRALIZED ERROR-HANDLING MIDDLEWARE
- Create custom error-handling middleware.
- Use the four Express middleware parameters:
  err, req, res, next.
- Return an appropriate HTTP status code.
- Return a consistent JSON error response.
- Register the error middleware after your routes.
- Test it by deliberately triggering an error.


17. HANDLE ASYNCHRONOUS CONTROLLER ERRORS
- Create an asynchronous controller function.
- Simulate an asynchronous operation using async/await.
- Handle a rejected promise or thrown error.
- Forward the error to your centralized error handler.
- Ensure the client receives an appropriate response.


18. SERVE STATIC FILES
- Create a public directory containing:
  - index.html
  - styles.css
  - script.js
- Configure Express to serve static files from public.
- Visit the root URL and verify that the HTML page loads.
- Confirm that its CSS and JavaScript files are accessible.


19. CONFIGURE ENVIRONMENT VARIABLES
- Create a config.env file containing:
  PORT=3000
  NODE_ENV=development
- Configure dotenv to load the environment variables.
- Access the values through process.env.
- Configure your server to use the environment-defined port.
- Add config.env and node_modules/ to .gitignore.


20. ORGANIZE A COMPLETE EXPRESS APPLICATION USING MVC
- Refactor your application into the following structure:

  /src
    /controllers
      userController.js
    /routes
      userRoutes.js
    /models
      userModel.js
    app.js
    server.js

- Keep Express configuration and middleware inside app.js.
- Keep server initialization and app.listen() inside server.js.
- Keep route definitions inside userRoutes.js.
- Keep request-handling logic inside userController.js.
- Keep data-related logic inside userModel.js.
- Connect everything so your API works as expected.

==========================================
END OF EXPRESS.JS EXERCISES
==========================================
*/
