/*
 * REACT CODING INTERVIEW PRACTICE
 * Topic: Vite, React Router, SPA Architecture & CSS Modules
 * Difficulty: Beginner → Intermediate
 *
 * Instructions:
 * - Complete each exercise independently.
 * - Use React functional components.
 * - Use react-router-dom for routing.
 * - Test your routes directly in the browser.
 */

// ============================================================
// 1. CREATE A REACT APPLICATION WITH VITE
// ============================================================
// Create a new React application using Vite.
//
// Requirements:
// - Initialize a Vite project.
// - Select React as your framework.
// - Start the development server.
// - Remove unnecessary starter content.
// - Create a clean App component.
//
// ============================================================
// 2. CONFIGURE ESLINT
// ============================================================
// Configure ESLint in your Vite React application.
//
// Requirements:
// - Install the necessary ESLint dependencies.
// - Create an ESLint configuration file.
// - Configure React-specific linting rules.
// - Integrate ESLint with your Vite configuration.
//
// Make sure your application builds without linting errors.
//
// ============================================================
// 3. BUILD A BASIC SINGLE-PAGE APPLICATION
// ============================================================
// Create a simple SPA with three pages:
// - Home
// - About
// - Contact
//
// Requirements:
// - Create a separate component for each page.
// - Organize your page components inside a pages folder.
// - Install and configure react-router-dom.
// - Render the appropriate page based on the current URL.
//
// ============================================================
// 4. CONFIGURE YOUR APPLICATION ROUTES
// ============================================================
// Configure BrowserRouter, Routes, and Route.
//
// Requirements:
// - Create a route for the homepage.
// - Create routes for About and Contact.
// - Use the path property to define each URL.
// - Use the element property to render each page.
//
// Verify that navigating between routes does not
// trigger a full browser page reload.
//
// ============================================================
// 5. CREATE A PERSISTENT NAVIGATION BAR
// ============================================================
// Create a reusable Navbar component.
//
// Requirements:
// - Include links to Home, About, and Contact.
// - Use React Router's Link component.
// - Place the Navbar outside individual Route elements.
// - Make sure it remains visible when navigating
//   between different pages.
//
// ============================================================
// 6. IMPLEMENT ACTIVE NAVIGATION STYLING
// ============================================================
// Refactor your Navbar to use NavLink instead of Link.
//
// Requirements:
// - Apply a different CSS class to the active route.
// - Make the active page visually distinguishable.
// - Ensure the correct link becomes active when
//   navigating between pages.
//
// ============================================================
// 7. BUILD A CUSTOM 404 PAGE
// ============================================================
// Create a NotFound component.
//
// Requirements:
// - Configure a wildcard route.
// - Display a custom 404 message for undefined URLs.
// - Include a button or link that returns users home.
//
// ============================================================
// 8. IMPLEMENT NESTED ROUTES
// ============================================================
// Create a dashboard application with the following pages:
// - Dashboard overview
// - Profile
// - Settings
// - Notifications
//
// Requirements:
// - Create a parent Dashboard route.
// - Nest Profile, Settings, and Notifications routes
//   inside the parent route.
// - Create a shared DashboardLayout component.
// - Use Outlet to render nested route content.
//
// The dashboard sidebar should remain visible when
// navigating between nested pages.
//
// ============================================================
// 9. CREATE AN INDEX ROUTE
// ============================================================
// Extend your dashboard application.
//
// Requirements:
// - Create an index route inside the Dashboard parent.
// - Display the Dashboard overview by default.
// - Ensure the overview appears when visiting /dashboard.
// - Ensure nested pages render when their URLs match.
//
// ============================================================
// 10. IMPLEMENT DYNAMIC ROUTE PARAMETERS
// ============================================================
// Create a simple application that displays individual
// user profile pages.
//
// Requirements:
// - Create a route with a dynamic :id parameter.
// - Create a UserDetails component.
// - Use useParams to access the ID.
// - Display the selected user's ID on the page.
//
// Test multiple user IDs using different URLs.
//
// ============================================================
// 11. BUILD A DYNAMIC DETAIL PAGE
// ============================================================
// Create a collection of sample products.
//
// Requirements:
// - Display all products on a Products page.
// - Give each product a unique ID.
// - Create a dynamic product details route.
// - Navigate to the appropriate product using its ID.
// - Use useParams to identify which product to display.
//
// Display a custom message if the product does not exist.
//
// ============================================================
// 12. MANAGE URL QUERY PARAMETERS
// ============================================================
// Create a product listing page with search functionality.
//
// Requirements:
// - Add a search input.
// - Store the search query in the URL.
// - Use useSearchParams to read the query parameter.
// - Update the URL when the user searches.
// - Preserve the search value when the page reloads.
//
// ============================================================
// 13. IMPLEMENT URL-BASED FILTERING
// ============================================================
// Extend your product listing application.
//
// Requirements:
// - Add category filters.
// - Store the selected category in the query string.
// - Read the selected category using useSearchParams.
// - Filter products based on the URL value.
// - Allow users to share or bookmark filtered results.
//
// ============================================================
// 14. IMPLEMENT URL-BASED SORTING
// ============================================================
// Extend your product listing application.
//
// Requirements:
// - Add sorting options for price and name.
// - Store the selected sorting option in the URL.
// - Read the sorting option from the query string.
// - Update the displayed products when sorting changes.
// - Preserve existing query parameters when updating
//   the sorting option.
//
// ============================================================
// 15. IMPLEMENT PROGRAMMATIC NAVIGATION
// ============================================================
// Create a login form component.
//
// Requirements:
// - Include email and password inputs.
// - Handle form submission.
// - Simulate a successful login.
// - Use useNavigate to redirect the user to /dashboard
//   after successful submission.
// - Display an error message when authentication fails.
//
// ============================================================
// 16. IMPLEMENT BACK AND FORWARD NAVIGATION
// ============================================================
// Create a small application with multiple pages.
//
// Requirements:
// - Use useNavigate to create a Back button.
// - Use navigate(-1) to return to the previous page.
// - Create a Forward button using navigate(1).
// - Disable or appropriately handle navigation when
//   there is no meaningful previous page.
//
// ============================================================
// 17. IMPLEMENT ROUTE-BASED REDIRECTS
// ============================================================
// Create a basic authentication flow.
//
// Requirements:
// - Create a Login page and Dashboard page.
// - Maintain an authentication state.
// - Redirect unauthenticated users away from Dashboard.
// - Use Navigate for declarative redirection.
// - Use the replace prop when appropriate.
//
// Make sure users cannot access the protected page
// simply by entering its URL directly.
//
// ============================================================
// 18. CREATE A REUSABLE PROTECTED ROUTE
// ============================================================
// Refactor exercise 17 into a reusable ProtectedRoute
// component.
//
// Requirements:
// - Accept children as a prop.
// - Check whether the user is authenticated.
// - Render the protected content when authenticated.
// - Redirect unauthenticated users to Login.
// - Preserve the intended destination so the user
//   can return after successfully logging in.
//
// ============================================================
// 19. IMPLEMENT CSS MODULES
// ============================================================
// Create a reusable Card component.
//
// Requirements:
// - Create a Card.module.css file.
// - Import the stylesheet into your component.
// - Apply locally scoped styles using the imported object.
// - Create multiple Card instances with different content.
// - Verify that component styles do not unintentionally
//   conflict with other components.
//
// Also create a global stylesheet for shared body,
// typography, and application-wide styles.
//
// ============================================================
// 20. BUILD A COMPLETE MULTI-PAGE APPLICATION
// ============================================================
// Combine the concepts from the previous exercises.
//
// Build a small job board application with:
//
// Pages:
// - Home
// - Jobs
// - Job Details
// - Dashboard
// - Login
// - Not Found
//
// Requirements:
// - Configure all routes using React Router.
// - Create a persistent Navbar.
// - Use NavLink for active navigation styling.
// - Create a nested Dashboard layout with an Outlet.
// - Use an index route for the Dashboard overview.
// - Use dynamic route parameters for individual jobs.
// - Use query parameters for job search and filtering.
// - Use useNavigate for programmatic navigation.
// - Protect the Dashboard behind authentication.
// - Use CSS Modules for component-specific styling.
//
// ============================================================
// END OF PRACTICE SET
// ============================================================
