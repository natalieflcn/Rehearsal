/*
==========================================
EXPRESS.JS CODING EXERCISES
DEBUGGING & ERROR HANDLING
Junior Full-Stack Developer Interview Prep
==========================================

1. CONFIGURE NDB FOR DEBUGGING
- Install NDB as a development dependency.
- Add a "debug" script to your package.json.
- Configure the script to launch your Express server
  using NDB.
- Run the application in debugging mode.


2. DEBUG AN EXPRESS ROUTE USING BREAKPOINTS
- Create a GET endpoint at /api/v1/users/:id.
- Set a breakpoint inside the route handler.
- Inspect the incoming request object.
- Examine req.params, req.query, and req.body.
- Inspect the values of your local variables.
- Practice using Step Over, Step Into, and Step Out.


3. DEBUG ENVIRONMENT VARIABLES
- Configure dotenv to load variables from config.env.
- Add PORT and NODE_ENV variables.
- Set a breakpoint inside your server initialization.
- Inspect process.env using the debugger.
- Verify that your environment variables are accessible.


4. CREATE A CUSTOM APPERROR CLASS
- Create a separate AppError.js file.
- Define a class named AppError that extends Error.
- Accept a message and statusCode in the constructor.
- Set the following properties:
  - statusCode
  - status (fail for 4xx, error for 5xx)
  - isOperational
- Capture the stack trace using Error.captureStackTrace().
- Export the class for use in other files.


5. CREATE A GLOBAL ERROR-HANDLING MIDDLEWARE
- Create a global error-handling middleware.
- Use the four required parameters:
  err, req, res, next.
- Set default values for missing statusCode and status.
- Return a JSON response containing:
  - status
  - message
- Register the middleware after all route handlers.


6. HANDLE ERRORS USING NEXT()
- Create a GET endpoint at /api/v1/users/:id.
- Simulate a situation where a requested user doesn't exist.
- Create a new AppError with a 404 status code.
- Pass the error to your global error handler using next().
- Ensure the controller doesn't continue executing after
  forwarding the error.


7. CREATE A CATCHASYNC UTILITY
- Create a separate catchAsync.js utility file.
- Implement a higher-order function that accepts an
  asynchronous controller function.
- Return a middleware function that executes the controller.
- Automatically forward rejected promises to next().
- Export the utility so multiple controllers can reuse it.


8. WRAP ASYNCHRONOUS CONTROLLERS WITH CATCHASYNC
- Create an asynchronous controller for retrieving users.
- Simulate an asynchronous database operation.
- Wrap the controller function using catchAsync.
- Deliberately trigger an error inside the controller.
- Verify that the error reaches your global error handler
  without writing a repetitive try/catch block.


9. HANDLE UNDEFINED ROUTES
- Create an API with several valid endpoints.
- Add middleware using app.all('*', ...).
- Generate a custom AppError containing req.originalUrl.
- Assign a 404 status code.
- Forward the error to the global error handler.
- Ensure this middleware is registered after all routers.


10. IMPLEMENT ENVIRONMENT-SPECIFIC ERROR RESPONSES
- Update your global error handler to check process.env.NODE_ENV.
- In development mode, return:
  - Error message
  - Error status
  - Stack trace
- In production mode, return a simplified response
  containing only safe information for the client.
- Test both environments.


11. DISTINGUISH OPERATIONAL ERRORS FROM PROGRAMMING ERRORS
- Update your AppError class to identify operational errors.
- Create an operational error by requesting a nonexistent user.
- Create a programming error by deliberately referencing
  an undefined variable.
- Inspect how each error is represented.
- Ensure your global error handler can distinguish them.


12. HANDLE INVALID MONGOOSE OBJECTIDS
- Create a GET endpoint at /api/v1/users/:id.
- Retrieve a user using Mongoose's findById().
- Test the endpoint with an invalid MongoDB ObjectId.
- Detect the resulting CastError using err.name.
- Create a helper function that converts the database
  error into an AppError with a 400 status code.
- Forward the transformed error to the global handler.


13. HANDLE DUPLICATE DATABASE FIELDS
- Create a POST endpoint for registering users.
- Configure a unique email field in your Mongoose schema.
- Attempt to register two users with the same email.
- Detect the duplicate key error using err.code === 11000.
- Extract the duplicate value from the error message.
- Return a meaningful 400 error response.


14. HANDLE MONGOOSE VALIDATION ERRORS
- Create a Mongoose user schema with required fields.
- Add validation rules for the user's name and email.
- Attempt to save a user with invalid or missing fields.
- Detect the resulting ValidationError.
- Extract individual validation messages.
- Combine the messages into a single AppError.
- Return a 400 status code.


15. CREATE DATABASE ERROR HANDLER FUNCTIONS
- Create a separate file named errorController.js.
- Implement three helper functions:
  - handleCastErrorDB()
  - handleDuplicateFieldsDB()
  - handleValidationErrorDB()
- Each function should accept a database error.
- Convert the database error into an appropriate AppError.
- Export the functions for reuse in your global handler.


16. IMPLEMENT A CENTRALIZED ERROR HANDLING WORKFLOW
- Combine your AppError class, catchAsync utility,
  and global error handler.
- Create a controller that retrieves a user by ID.
- Handle the following situations:
  - User does not exist.
  - Invalid MongoDB ObjectId.
  - Database validation failure.
  - Unexpected programming error.
- Ensure every error follows the same centralized
  error-handling workflow.


17. HANDLE UNHANDLED PROMISE REJECTIONS
- Add a process-level listener for unhandledRejection.
- Deliberately create a rejected Promise without a catch handler.
- Log an appropriate error message.
- Exit the Node.js process with a failure exit code.
- Verify that the listener detects the rejection.


18. TEST YOUR ERROR HANDLING WITH POSTMAN
- Create endpoints that intentionally trigger different errors:
  - GET /api/v1/users/invalid-id
  - GET /api/v1/users/nonexistent-id
  - POST /api/v1/users with invalid data
  - GET /api/v1/undefined-route
- Test each endpoint using Postman.
- Verify that the correct HTTP status code is returned.
- Inspect the JSON error response in each case.


19. BUILD A REUSABLE ERROR HANDLING ARCHITECTURE
- Organize your backend using the following structure:

  /src
    /controllers
      errorController.js
      userController.js
    /utils
      AppError.js
      catchAsync.js
    /routes
      userRoutes.js
    app.js
    server.js

- Keep error-related utilities separate from controllers.
- Wrap asynchronous controllers with catchAsync.
- Register the global error handler after your routes.
- Ensure all errors are forwarded consistently.


20. SIMULATE A PRODUCTION-READY EXPRESS ERROR WORKFLOW
- Build a small Express API connected to MongoDB.
- Implement user registration and user retrieval.
- Create a custom AppError class.
- Implement catchAsync for asynchronous controllers.
- Implement centralized error handling.
- Handle the following operational errors:
  - Invalid MongoDB ObjectId.
  - Duplicate email address.
  - Mongoose validation failure.
  - Missing resources and undefined routes.
- Distinguish development and production error responses.
- Test unexpected programming errors.
- Verify that internal stack traces and sensitive details
  are not exposed in production responses.

==========================================
END OF DEBUGGING & ERROR HANDLING EXERCISES
==========================================
*/
