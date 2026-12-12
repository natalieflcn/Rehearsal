/*
 * REACT CODING INTERVIEW PRACTICE
 * Topic: React Architecture, React Router Data APIs & CRUD
 * Difficulty: Intermediate
 *
 * Instructions:
 * - Use React functional components.
 * - Use React Router 6.4+ data APIs.
 * - Use createBrowserRouter and RouterProvider.
 * - Separate features, reusable UI, services, and utilities.
 */

// ============================================================
// 1. ORGANIZE A REACT APPLICATION BY FEATURE
// ============================================================
// Create a small task management application.
//
// Organize your project using a feature-based folder structure.
//
// Requirements:
// - Create a features folder.
// - Create a tasks feature folder.
// - Create a users feature folder.
// - Create a ui folder for reusable components.
// - Create a services folder for API interactions.
// - Create a utils folder for stateless helper functions.
//
// Place each component and function in the appropriate folder.
//
// ============================================================
// 2. CREATE REUSABLE UI COMPONENTS
// ============================================================
// Build three reusable UI components:
//
// - Button
// - Card
// - LoadingSpinner
//
// Requirements:
// - Place them inside the shared UI folder.
// - Allow components to receive customizable props.
// - Use them in multiple feature components.
// - Avoid duplicating the same UI implementation.
//
// ============================================================
// 3. SEPARATE API LOGIC FROM COMPONENTS
// ============================================================
// Create a service module for your tasks feature.
//
// Requirements:
// - Create functions to fetch all tasks.
// - Create a function to fetch an individual task.
// - Create a function to add a task.
// - Create a function to update a task.
// - Create a function to delete a task.
//
// Keep fetch requests outside your React components.
// Use your service functions throughout the application.
//
// ============================================================
// 4. CONFIGURE ROUTING WITH createBrowserRouter
// ============================================================
// Create a multi-page task management application.
//
// Requirements:
// - Import createBrowserRouter and RouterProvider.
// - Define your routes using an array of route objects.
// - Create routes for Home, Tasks, and About.
// - Render the application using RouterProvider.
// - Verify that each route renders the correct component.
//
// ============================================================
// 5. CREATE A SHARED LAYOUT ROUTE
// ============================================================
// Create an AppLayout component.
//
// Requirements:
// - Include a persistent Navbar.
// - Include a shared application header.
// - Include an Outlet for nested route content.
// - Create a layout route without a path.
// - Nest Home, Tasks, and About routes inside it.
//
// Verify that the shared layout remains visible
// when navigating between child routes.
//
// ============================================================
// 6. FETCH ROUTE DATA USING A LOADER
// ============================================================
// Create a Tasks page that fetches tasks from an API.
//
// Requirements:
// - Create a loader function for the Tasks route.
// - Use your tasks service to fetch the data.
// - Attach the loader to the route configuration.
// - Access the returned data using useLoaderData.
// - Render the tasks in your component.
//
// Do not fetch the same initial route data inside useEffect.
//
// ============================================================
// 7. IMPLEMENT DYNAMIC ROUTE PARAMETERS IN LOADERS
// ============================================================
// Create an individual TaskDetails page.
//
// Requirements:
// - Create a dynamic route using /tasks/:taskId.
// - Implement a loader for the route.
// - Access taskId through the loader's params argument.
// - Fetch the corresponding task from your API.
// - Access the returned task using useLoaderData.
// - Display the task details.
//
// ============================================================
// 8. CREATE A ROUTE-LEVEL LOADING INDICATOR
// ============================================================
// Extend your AppLayout component.
//
// Requirements:
// - Use useNavigation to monitor navigation state.
// - Display a loading indicator while route data loads.
// - Display the indicator in the shared layout.
// - Hide it when navigation returns to the idle state.
//
// Also investigate the difference between loading
// and submitting navigation states.
//
// ============================================================
// 9. IMPLEMENT ROUTE ERROR HANDLING
// ============================================================
// Create a reusable ErrorPage component.
//
// Requirements:
// - Configure an errorElement for your routes.
// - Use useRouteError to access the error.
// - Display a meaningful error message.
// - Handle errors from failed loaders.
// - Include a link that allows users to return home.
//
// ============================================================
// 10. IMPLEMENT NESTED ROUTE ERROR HANDLING
// ============================================================
// Extend exercise 9.
//
// Requirements:
// - Add error handling to the parent layout route.
// - Add a separate error element to the TaskDetails route.
// - Trigger an error inside a child loader.
// - Observe how errors bubble to parent routes.
// - Verify that child errors can be handled independently.
//
// ============================================================
// 11. CREATE A FORM USING REACT ROUTER ACTIONS
// ============================================================
// Build a form that allows users to create a new task.
//
// Requirements:
// - Create an action function for the route.
// - Use React Router's Form component.
// - Set the form method to POST.
// - Include inputs for task title and description.
// - Access submitted form data inside the action.
// - Send a POST request using your tasks service.
//
// ============================================================
// 12. REDIRECT AFTER FORM SUBMISSION
// ============================================================
// Extend exercise 11.
//
// Requirements:
// - After successfully creating a task, redirect users
//   to the Tasks page.
// - Use React Router's redirect function inside the action.
// - Verify that the newly created task appears in the list.
//
// ============================================================
// 13. IMPLEMENT FORM SUBMISSION FEEDBACK
// ============================================================
// Extend your task creation form.
//
// Requirements:
// - Use useNavigation to monitor form submission.
// - Display a submitting indicator.
// - Change the submit button text while submitting.
// - Disable the submit button during submission.
// - Restore the original button state when submission ends.
//
// ============================================================
// 14. IMPLEMENT ACTION-BASED FORM VALIDATION
// ============================================================
// Extend your task creation form.
//
// Requirements:
// - Validate that the title is not empty.
// - Validate that the description meets a minimum length.
// - Return an errors object when validation fails.
// - Prevent invalid data from being submitted to the API.
// - Return valid submission data when validation succeeds.
//
// ============================================================
// 15. DISPLAY VALIDATION ERRORS WITH useActionData
// ============================================================
// Extend exercise 14.
//
// Requirements:
// - Use useActionData to access returned action data.
// - Display an error message beneath each invalid input.
// - Use optional chaining when accessing error properties.
// - Preserve the user's previously entered values.
// - Clear or update validation feedback appropriately
//   when the user submits the form again.
//
// ============================================================
// 16. IMPLEMENT A TASK UPDATE FORM
// ============================================================
// Create an edit task page.
//
// Requirements:
// - Use a loader to fetch the existing task.
// - Populate the form with the existing task information.
// - Use a React Router action to handle submission.
// - Send a PUT or PATCH request to your API.
// - Redirect to the updated task after success.
// - Display validation errors if the update fails.
//
// ============================================================
// 17. IMPLEMENT TASK DELETION
// ============================================================
// Create a delete functionality for individual tasks.
//
// Requirements:
// - Create an action that handles task deletion.
// - Use a React Router Form with method DELETE.
// - Include the task ID in the submitted form data.
// - Send a DELETE request to your API.
// - Redirect to the Tasks page after successful deletion.
// - Prevent accidental deletion through a confirmation step.
//
// ============================================================
// 18. BUILD A SEARCHABLE TASK DIRECTORY
// ============================================================
// Extend your Tasks page.
//
// Requirements:
// - Add a search form.
// - Store the search query in the URL.
// - Read query parameters inside the route loader.
// - Fetch or filter tasks based on the search query.
// - Render the filtered results using useLoaderData.
// - Preserve the search query when navigating between pages.
//
// ============================================================
// 19. BUILD A COMPLETE TASK CRUD APPLICATION
// ============================================================
// Combine your previous exercises into a complete application.
//
// Features:
// - Display all tasks.
// - View individual task details.
// - Create a task.
// - Edit a task.
// - Delete a task.
// - Search and filter tasks.
//
// Requirements:
// - Use createBrowserRouter.
// - Use a shared layout with Outlet.
// - Use loaders for data retrieval.
// - Use actions for data mutations.
// - Use useNavigation for loading and submission feedback.
// - Use useActionData for validation errors.
// - Use redirects after successful mutations.
// - Implement route-level error handling.
// - Keep API requests inside service modules.
//
// ============================================================
// 20. BUILD A MINI FULL-STACK RESOURCE MANAGEMENT APP
// ============================================================
// Expand your task application into a community resource
// management platform.
//
// Features:
// - Dashboard.
// - Resource directory.
// - Individual resource details.
// - Resource creation.
// - Resource editing.
// - Resource deletion.
// - Search and filtering.
//
// Requirements:
// - Organize the application by feature.
// - Create reusable UI components.
// - Separate API services from React components.
// - Configure routing with createBrowserRouter.
// - Implement nested layout routes.
// - Use loaders to fetch route data.
// - Use actions to handle form submissions.
// - Implement form validation.
// - Display loading and submission feedback.
// - Implement error boundaries.
// - Redirect users after successful mutations.
//
// Your application should communicate with a REST API
// rather than relying exclusively on hardcoded data.
//
// ============================================================
// END OF PRACTICE SET
// ============================================================
