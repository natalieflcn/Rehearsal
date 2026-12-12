/*
==================================================
EXPRESS.JS CODING EXERCISES
AUTHENTICATION, AUTHORIZATION & SECURITY
Junior Full-Stack Developer Interview Prep
==================================================

1. CREATE A MONGOOSE USER MODEL
- Create a User model using Mongoose.
- Define the following schema fields:
  - name (String, required)
  - email (String, required, unique)
  - password (String, required)
  - passwordConfirm (String, required)
  - role (String, default: "user")
- Import the validator package.
- Add a custom email validator.
- Add a custom passwordConfirm validator that checks
  whether password and passwordConfirm match.
- Ensure passwordConfirm is not persisted in the database.


2. IMPLEMENT PASSWORD HASHING
- Install bcryptjs.
- Add pre-save middleware to your User schema.
- Hash the user's password before saving it.
- Use a salt factor of 12.
- Only hash the password if it has been modified.
- Remove passwordConfirm before saving the document.
- Ensure plain-text passwords are never stored in MongoDB.


3. CREATE A USER SIGNUP ENDPOINT
- Create an authController.js file.
- Implement a signup controller.
- Create a POST endpoint at /api/v1/users/signup.
- Accept name, email, password, and passwordConfirm.
- Create a new user using the submitted information.
- Do NOT pass req.body directly into your database creation.
- Explicitly select which fields are allowed.
- Return a JSend response containing the created user.
- Use HTTP status code 201.


4. IMPLEMENT JWT GENERATION
- Install jsonwebtoken.
- Store a JWT secret and expiration time in your
  environment variables.
- Create a reusable signToken() function.
- Accept a user ID as the JWT payload.
- Generate a signed JWT using jwt.sign().
- Configure the token expiration time.
- Return the generated token to the client.


5. IMPLEMENT USER LOGIN
- Create a POST endpoint at /api/v1/users/login.
- Accept email and password through req.body.
- Validate that both fields are provided.
- Find the user by email.
- Explicitly select the password field since it is
  excluded from query results by default.
- Compare the submitted password against the stored
  password hash using bcrypt.
- Return a 401 error if the credentials are incorrect.
- Generate and return a JWT when authentication succeeds.
- Use a generic error message for incorrect credentials.


6. CREATE A PASSWORD COMPARISON INSTANCE METHOD
- Add a correctPassword() instance method to your
  Mongoose User schema.
- Accept candidatePassword and userPassword as arguments.
- Compare the candidate password against the stored hash.
- Return a boolean indicating whether they match.
- Use this method inside your login controller.


7. CREATE JWT PROTECTION MIDDLEWARE
- Create a protect middleware function in authController.js.
- Extract the Authorization header from the request.
- Check that the header follows the format:
  Bearer <token>
- Return a 401 error if no token is provided.
- Extract the JWT from the header.
- Verify the token using jwt.verify().
- Decode the user ID from the token.
- Retrieve the corresponding user from MongoDB.
- Attach the authenticated user to req.user.
- Pass control to the next middleware or route handler.


8. CREATE A PROTECTED ROUTE
- Create a GET endpoint at /api/v1/users/me.
- Apply your protect middleware.
- Return the currently authenticated user's information.
- Retrieve the user from req.user rather than req.params.
- Ensure unauthenticated requests receive a 401 response.


9. IMPLEMENT ROLE-BASED AUTHORIZATION
- Add a role field to your User schema.
- Support the following roles:
  - user
  - guide
  - admin
- Create a restrictTo() middleware factory.
- Accept one or more permitted roles as arguments.
- Check whether req.user.role is included in the permitted roles.
- Return a 403 error when the user lacks permission.
- Apply the middleware to an admin-only endpoint.


10. IMPLEMENT PASSWORD RESET TOKEN GENERATION
- Create a POST endpoint at /api/v1/users/forgotPassword.
- Accept the user's email address.
- Find the corresponding user in MongoDB.
- Generate a random reset token using Node's crypto module.
- Hash the reset token using SHA-256.
- Store the hashed token in the database.
- Add a passwordResetExpires field to your schema.
- Set an expiration time for the reset token.
- Generate a reset URL containing the original token.


11. IMPLEMENT PASSWORD RESET EMAIL DELIVERY
- Install Nodemailer.
- Create a reusable email utility in /utils/email.js.
- Configure a transporter using Mailtrap for development.
- Define the email recipient, subject, and message.
- Include the password reset URL in the email.
- Send the email using sendMail().
- Handle email delivery failures.
- If email delivery fails, clear the stored reset token
  and expiration fields before forwarding the error.


12. IMPLEMENT THE RESET PASSWORD ENDPOINT
- Create a PATCH endpoint at /api/v1/users/resetPassword/:token.
- Retrieve the incoming reset token from req.params.
- Hash the incoming token using SHA-256.
- Find a user with a matching stored reset token.
- Verify that the reset token has not expired.
- Accept a new password and passwordConfirm.
- Update the user's password using document.save().
- Clear the password reset token and expiration fields.
- Generate a new JWT after a successful password reset.


13. IMPLEMENT AUTHENTICATED PASSWORD UPDATES
- Create a PATCH endpoint at /api/v1/users/updateMyPassword.
- Protect the route using your authentication middleware.
- Accept the user's current password, new password,
  and new password confirmation.
- Retrieve the authenticated user.
- Manually select the stored password when necessary.
- Verify the current password using correctPassword().
- Update the password using document.save().
- Return a newly generated JWT.


14. IMPLEMENT SOFT ACCOUNT DELETION
- Add an active Boolean field to your User schema.
- Set its default value to true.
- Exclude the active field from normal query results.
- Create a DELETE endpoint at /api/v1/users/deleteMe.
- Protect the endpoint using your protect middleware.
- Update the authenticated user's active field to false.
- Return HTTP status code 204 with no response body.
- Do not permanently delete the user document.


15. IMPLEMENT MONGOOSE QUERY MIDDLEWARE
- Create pre-find middleware on your User schema.
- Use a regular expression to target find queries.
- Automatically filter out users whose active field is false.
- Ensure inactive accounts do not appear in user queries.
- Test the middleware using User.find().


16. IMPLEMENT JWT COOKIE AUTHENTICATION
- Modify your signup and login controllers.
- Instead of returning the JWT exclusively in the JSON body,
  send it through an HTTP cookie.
- Configure the cookie with:
  - httpOnly: true
  - secure: true in production
  - An appropriate expiration time.
- Return the user's information separately.
- Inspect the cookie using Postman.
- Ensure the browser cannot access the cookie through
  client-side JavaScript.


17. IMPLEMENT RATE LIMITING
- Install express-rate-limit.
- Create a rate limiter for your API.
- Configure a maximum number of requests per IP
  within a specified time window.
- Return a 429 status code when the limit is exceeded.
- Apply the rate limiter specifically to routes
  beginning with /api.


18. IMPLEMENT EXPRESS SECURITY MIDDLEWARE
- Install and configure Helmet.
- Add Helmet to your Express middleware stack.
- Configure express.json() with a 10kb body size limit.
- Install and configure express-mongo-sanitize.
- Add hpp middleware to protect against HTTP parameter
  pollution.
- Organize your middleware so request parsing occurs
  before data sanitization.
- Test your security middleware using Postman.


19. AUTOMATE AUTHENTICATION TESTING IN POSTMAN
- Create Postman environments for development and production.
- Define a URL variable for each environment.
- Create signup and login requests.
- Capture the JWT from successful authentication responses
  and save it as an environment variable named "jwt".
- Configure protected requests to automatically use:
  Bearer {{jwt}}
- Test authenticated and unauthenticated requests.
- Test requests using different user roles.


20. BUILD A COMPLETE AUTHENTICATION & AUTHORIZATION SYSTEM
- Combine your previous exercises into a modular Express API.

Project structure:

  /src
    /controllers
      authController.js
      userController.js
    /models
      userModel.js
    /routes
      userRoutes.js
      authRoutes.js
    /utils
      AppError.js
      catchAsync.js
      email.js
    /app.js
    /server.js

- Implement user signup and login.
- Implement JWT generation and verification.
- Implement protected routes.
- Implement role-based authorization.
- Implement password hashing and comparison.
- Implement forgot-password and reset-password flows.
- Implement authenticated password updates.
- Implement soft account deletion.
- Add rate limiting and security middleware.
- Ensure sensitive information is never exposed in API responses.
- Test the complete authentication workflow using Postman.

==================================================
END OF AUTHENTICATION & SECURITY EXERCISES
==================================================
*/
