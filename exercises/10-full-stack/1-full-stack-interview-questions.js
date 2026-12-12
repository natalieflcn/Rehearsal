/*
=========================================================
FULL-STACK JAVASCRIPT — JUNIOR DEVELOPER INTERVIEW PRACTICE
=========================================================

FRONTEND: HTML, CSS, JAVASCRIPT, REACT
BACKEND: NODE.JS, EXPRESS
DATABASE: MONGODB / MONGOOSE
=========================================================


1. FULL-STACK REQUEST-RESPONSE CYCLE

Build a small React component that displays a list of
tasks retrieved from an Express API.

Requirements:
- Create a GET /api/tasks endpoint in Express.
- Return an array of mock tasks as JSON.
- Fetch the data from React using fetch().
- Store the response in component state.
- Render the tasks dynamically.
- Display a loading state while fetching.
- Display an error message if the request fails.

Trace the complete request-response cycle in code comments.


2. REST API CRUD OPERATIONS

Build a REST API for managing users.

Implement:
- GET /api/users       → Retrieve all users.
- GET /api/users/:id   → Retrieve one user.
- POST /api/users      → Create a user.
- PATCH /api/users/:id → Update a user.
- DELETE /api/users/:id → Delete a user.

Use appropriate HTTP methods and status codes.
Start with mock data before connecting a database.


3. REACT STATE AND PROPS

Create a reusable TaskList component.

Requirements:
- Store an array of tasks in the parent component using useState.
- Pass the tasks into TaskList using props.
- Render each task inside the child component.
- Create a child component that receives an individual task.
- Implement a function that allows a child component
  to trigger a state update in its parent.

Demonstrate the difference between props and state.


4. REACT HOOKS: useState AND useEffect

Create a React component that fetches a list of users
when the component initially renders.

Requirements:
- Use useState to store users, loading, and error.
- Use useEffect to perform the API request.
- Update state when the request succeeds.
- Handle errors.
- Prevent unnecessary repeated requests.
- Clean up the request when appropriate.

Explain what happens when the component re-renders.


5. REACT FORM HANDLING

Build a registration form with:
- Name
- Email
- Password
- Confirm password

Requirements:
- Manage form values using React state.
- Validate required fields.
- Validate email format.
- Ensure passwords match.
- Display validation errors.
- Submit the form to POST /api/register.

Prevent submission when validation fails.


6. REACT STATE MANAGEMENT

Build a shopping cart using React.

Requirements:
- Store cart items in state.
- Add products to the cart.
- Remove products from the cart.
- Increase and decrease item quantities.
- Calculate the total price.
- Prevent direct mutation of existing state.

After completing the exercise, refactor the cart state
into a Context provider so multiple components can access it.


7. REACT RE-RENDERING

Create a parent component with two child components.

Requirements:
- One child displays a counter.
- Another child displays a static list of products.
- Update the counter repeatedly.
- Observe which components re-render.
- Experiment with React.memo, useMemo, and useCallback.

Explain when memoization is useful and when it is unnecessary.


8. RESPONSIVE DESIGN

Build a responsive dashboard using HTML and CSS.

Requirements:
- Create a navigation bar.
- Create a main content area.
- Create a sidebar.
- Display dashboard cards in a grid.
- Use Flexbox and CSS Grid appropriately.
- Implement mobile-first styling.
- Add media queries for larger screens.

Ensure the layout works on mobile, tablet, and desktop.


9. SEMANTIC HTML AND ACCESSIBILITY

Build an accessible login page using semantic HTML.

Requirements:
- Use appropriate semantic elements.
- Associate labels with form inputs.
- Use buttons for interactive actions.
- Add appropriate input types.
- Include accessible error messages.
- Ensure the page can be navigated using a keyboard.

Avoid using div elements for every section.


10. JAVASCRIPT DOM MANIPULATION

Create a vanilla JavaScript task manager.

Requirements:
- Select DOM elements using querySelector.
- Add tasks using createElement().
- Insert elements into the document.
- Remove tasks using event listeners.
- Update task completion status.
- Use classList to toggle CSS classes.

Use textContent rather than innerHTML for user-generated text.


11. DATABASE CONNECTION

Create a MongoDB connection using Mongoose.

Requirements:
- Create a database configuration file.
- Store the connection string in an environment variable.
- Load environment variables using dotenv.
- Connect to MongoDB.
- Handle connection errors.
- Export the connection function.
- Import it into your server entry point.

Do not hardcode database credentials.


12. MONGOOSE SCHEMAS AND CRUD

Create a Mongoose User model.

Include:
- name (String, required)
- email (String, required, unique)
- password (String, required)
- createdAt (Date)

Implement database operations to:
- Create a user.
- Find all users.
- Find a user by ID.
- Update a user.
- Delete a user.

Use async/await and handle database errors.


13. RELATIONAL VS NON-RELATIONAL DATABASES

Create a relational database schema for:
- Users
- Projects
- Tasks

Requirements:
- Define primary keys.
- Define foreign keys.
- Implement a one-to-many relationship between users
  and projects.
- Implement a one-to-many relationship between projects
  and tasks.
- Write a SQL query using JOIN to retrieve a user's
  projects and associated tasks.

Add a comment explaining how this differs from MongoDB.


14. MONGODB: EMBEDDING VS REFERENCING

Create two Mongoose models: User and Order.

Requirements:
- A user can have multiple orders.
- Each order belongs to one user.
- Reference the user using ObjectId.
- Retrieve a user's orders using populate().
- Explain when embedding documents would be more
  appropriate than referencing them.


15. PASSWORD HASHING

Build a registration endpoint using bcrypt.

Requirements:
- Accept an email and password.
- Validate the incoming data.
- Hash the password before saving it.
- Store only the password hash.
- Never return the password hash in the response.

Create a corresponding login endpoint that compares
the submitted password against the stored hash.


16. JWT AUTHENTICATION

Implement JWT authentication for your application.

Requirements:
- Generate a token after successful login.
- Include the user's ID in the token payload.
- Set an expiration time.
- Verify the token in authentication middleware.
- Attach the authenticated user to req.user.
- Protect a GET /api/profile endpoint.

Store the signing secret in an environment variable.


17. AUTHENTICATION VS AUTHORIZATION

Create an application with three user roles:
- Explorer
- Ambassador
- Admin

Requirements:
- Authenticate users using JWT middleware.
- Create role-based authorization middleware.
- Allow all authenticated users to access /api/profile.
- Allow ambassadors to access /api/ambassador.
- Allow only admins to access /api/admin.

Return 401 for unauthenticated requests and 403
for authenticated users without sufficient permissions.


18. API VALIDATION AND ERROR HANDLING

Create a POST /api/tasks endpoint.

Requirements:
- Validate the request body using a schema.
- Require a non-empty task title.
- Reject invalid data with HTTP 400.
- Create the task if validation succeeds.
- Return HTTP 201 with the created task.
- Forward unexpected errors to centralized
  Express error-handling middleware.

Use a consistent JSON response structure.


19. API PAGINATION

Create GET /api/products?page=1&limit=10.

Requirements:
- Read pagination values from req.query.
- Convert strings into numbers.
- Validate the page and limit.
- Set a maximum limit of 100.
- Calculate the skip value.
- Retrieve the correct database records.
- Return pagination metadata, including total records,
  current page, and total pages.


20. CORS CONFIGURATION

Configure CORS between a React frontend and an
Express backend running on different origins.

Requirements:
- Install and configure the cors package.
- Allow requests from your frontend origin.
- Configure credentials if using cookie authentication.
- Test an API request from your frontend.

Explain why CORS is enforced by browsers and why
it is not a replacement for authentication.


21. ASYNCHRONOUS JAVASCRIPT

Create two independent asynchronous functions:
- getUserProfile()
- getUserOrders()

Create an endpoint that retrieves both results.

Requirements:
- Use async/await.
- Execute independent operations concurrently
  using Promise.all().
- Return both results in one JSON response.
- Handle rejected Promises appropriately.

Explain why sequential execution would be slower.


22. FETCH AND API ERROR HANDLING

Build a reusable API service in your React application.

Requirements:
- Create a function that fetches data from an endpoint.
- Check whether the HTTP response was successful.
- Parse the JSON response.
- Handle network errors.
- Handle unsuccessful HTTP status codes.
- Return the data to the calling component.

Test it against an endpoint that returns HTTP 404.


23. FRONTEND AND BACKEND DEBUGGING

Create a React form that submits data to an Express
endpoint.

Intentionally introduce a bug where the frontend
sends an incorrectly formatted request body.

Use the following tools to debug it:
- Browser developer tools.
- Network tab.
- Browser console.
- Express server logs.
- Postman.

Identify whether the issue originates in the frontend,
backend, or the communication between them.

Fix the issue and verify the complete request flow.


24. ENVIRONMENT VARIABLES AND PROJECT CONFIGURATION

Create a Node.js project with separate development
and production configurations.

Requirements:
- Create a .env file.
- Store PORT, DATABASE_URL, and JWT_SECRET.
- Load variables using dotenv.
- Access them using process.env.
- Add .env to .gitignore.
- Create a .env.example file without actual secrets.
- Configure npm scripts in package.json.

Ensure sensitive credentials are never committed to Git.


25. MVC ARCHITECTURE

Refactor a basic Express CRUD application into MVC.

Create separate folders for:
- models/
- views/ (if applicable)
- controllers/
- routes/
- middleware/
- config/

Requirements:
- Move database operations into the model.
- Move request-handling logic into controllers.
- Define endpoints in route files.
- Import and register routes in app.js.

Explain the responsibility of each layer.


26. GIT WORKFLOW

Practice a collaborative Git workflow.

Requirements:
- Initialize a Git repository.
- Create a feature branch.
- Implement a new API endpoint.
- Stage and commit your changes.
- Push the feature branch to GitHub.
- Create a pull request.
- Merge the branch into the main branch.

Practice resolving a merge conflict between two branches.


27. API TESTING WITH POSTMAN

Create a Postman collection for your REST API.

Requirements:
- Test GET, POST, PATCH, and DELETE endpoints.
- Send JSON request bodies.
- Include authorization headers.
- Test missing and invalid input.
- Inspect response status codes.
- Verify response data.
- Save the requests in a collection.

Test both successful and unsuccessful scenarios.


28. FULL-STACK SECURITY

Review and secure an existing MERN application.

Implement or configure:
- Password hashing with bcrypt.
- JWT verification middleware.
- Role-based authorization.
- Input validation.
- Protected environment variables.
- Restricted CORS.
- Rate limiting.
- Helmet security headers.

Add comments explaining what each security measure
protects against.


29. DEPLOYMENT

Prepare a full-stack application for production deployment.

Requirements:
- Build the React frontend.
- Deploy the frontend to a hosting provider.
- Deploy the Express backend.
- Connect a hosted MongoDB database.
- Configure production environment variables.
- Configure CORS for the deployed frontend.
- Enable HTTPS.
- Verify that the deployed frontend can communicate
  with the deployed backend.

Test the application without relying on localhost.


30. PERFORMANCE OPTIMIZATION

Audit an existing full-stack application for performance.

Investigate:
- Large frontend bundles.
- Unoptimized images.
- Unnecessary React re-renders.
- Excessive API requests.
- Missing pagination.
- Slow database queries.
- Missing database indexes.

Use Lighthouse and browser developer tools to
identify bottlenecks.

Implement at least three improvements and compare
performance before and after your changes.

=========================================================
END OF EXERCISES
=========================================================
*/
