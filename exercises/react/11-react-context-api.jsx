/*
 * REACT CODING INTERVIEW PRACTICE
 * Topic: Context API, Custom Hooks, Global State & Authentication
 * Difficulty: Beginner → Intermediate
 *
 * Instructions:
 * - Use functional components.
 * - Use React Context and useContext where appropriate.
 * - Keep state management logic organized.
 * - Avoid unnecessary prop drilling.
 */

// ============================================================
// 1. CREATE YOUR FIRST REACT CONTEXT
// ============================================================
// Create a ThemeContext to manage your application's theme.
//
// Requirements:
// - Create a context using createContext.
// - Create a ThemeProvider component.
// - Provide a theme value to its children.
// - Create a component that consumes the context using
//   useContext.
// - Display the current theme in the UI.
//
// ============================================================
// 2. IMPLEMENT GLOBAL THEME SWITCHING
// ============================================================
// Extend your ThemeContext application.
//
// Requirements:
// - Manage the theme using useState inside ThemeProvider.
// - Support light and dark themes.
// - Provide both the current theme and a toggleTheme function.
// - Create a button in a deeply nested component that
//   switches the application theme.
// - Apply different styles based on the current theme.
//
// Verify that multiple components respond to theme changes
// without manually passing props through every component.
//
// ============================================================
// 3. ELIMINATE PROP DRILLING
// ============================================================
// Create a user profile application with the following
// component hierarchy:
//
// App
//  └── Dashboard
//       └── Sidebar
//            └── UserProfile
//
// Requirements:
// - Store user information in a parent component.
// - First implement the application by passing user data
//   through props.
// - Refactor the application to use UserContext.
// - Access user information directly from UserProfile.
//
// Compare the two approaches and identify the benefits
// of using Context in this scenario.
//
// ============================================================
// 4. CREATE A REUSABLE CUSTOM CONTEXT HOOK
// ============================================================
// Refactor your UserContext application.
//
// Requirements:
// - Create a custom useUser hook.
// - Encapsulate the useContext call inside the hook.
// - Export the hook so other components can consume it.
// - Replace direct useContext calls with useUser.
//
// ============================================================
// 5. HANDLE CONTEXT PROVIDER ERRORS
// ============================================================
// Improve your custom useUser hook.
//
// Requirements:
// - Add an error check when the context value is unavailable.
// - Throw a descriptive error if useUser is called outside
//   the UserProvider.
// - Test the behavior by temporarily rendering a component
//   outside the provider.
//
// ============================================================
// 6. CREATE A GLOBAL AUTHENTICATION CONTEXT
// ============================================================
// Build an AuthContext for a basic application.
//
// Your authentication state should contain:
// - user
// - isAuthenticated
// - isLoading
//
// Requirements:
// - Create an AuthProvider.
// - Provide authentication state to child components.
// - Create a component that displays the current user's
//   authentication status.
// - Make authentication information accessible throughout
//   the application without prop drilling.
//
// ============================================================
// 7. SEPARATE STATE BY DOMAIN
// ============================================================
// Refactor your application to use separate contexts.
//
// Create:
// - AuthContext for authentication information.
// - ThemeContext for UI theme preferences.
// - CartContext for shopping cart information.
//
// Requirements:
// - Give each context its own provider.
// - Create reusable custom hooks for consuming each context.
// - Organize providers and hooks into separate files.
// - Consume each context in the appropriate components.
//
// ============================================================
// 8. COMBINE CONTEXT API WITH useReducer
// ============================================================
// Create a ShoppingCartContext using useReducer.
//
// Your initial state should contain:
// - items
// - totalQuantity
//
// Implement reducer actions to:
// - Add an item.
// - Remove an item.
// - Increase quantity.
// - Decrease quantity.
// - Clear the cart.
//
// Requirements:
// - Define the reducer outside the provider component.
// - Provide state and dispatch through context.
// - Consume the context from a deeply nested component.
//
// ============================================================
// 9. CREATE A CUSTOM CART HOOK
// ============================================================
// Refactor your ShoppingCartContext application.
//
// Requirements:
// - Create a useCart custom hook.
// - Return the cart state and dispatch function.
// - Throw an error if the hook is used outside CartProvider.
// - Replace direct context consumption throughout the app.
//
// ============================================================
// 10. CENTRALIZE CART CALCULATIONS
// ============================================================
// Extend your shopping cart application.
//
// Requirements:
// - Calculate the total price of all cart items.
// - Calculate the total number of items.
// - Display both values in a CartSummary component.
// - Avoid unnecessarily duplicating derived values in state.
// - Keep calculations organized and reusable.
//
// ============================================================
// 11. HANDLE ASYNCHRONOUS LOGIC WITH CONTEXT
// ============================================================
// Create a PostsContext that fetches posts from an API.
//
// Requirements:
// - Use useEffect to initiate the API request.
// - Manage loading, success, and error states.
// - Store the returned posts in context.
// - Create a PostsList component that consumes the context.
// - Display appropriate UI for each request status.
//
// Keep asynchronous operations outside your reducer.
//
// ============================================================
// 12. COMBINE ASYNC FUNCTIONS WITH REDUCER DISPATCH
// ============================================================
// Refactor your PostsContext to use useReducer.
//
// Your reducer should support:
// - posts/loading
// - posts/loaded
// - posts/error
//
// Requirements:
// - Keep the reducer synchronous and pure.
// - Perform the API request inside an asynchronous function.
// - Dispatch the appropriate action after the request.
// - Keep the API logic separate from the reducer.
//
// ============================================================
// 13. CREATE REUSABLE ASYNC EVENT HANDLERS
// ============================================================
// Extend your PostsContext application.
//
// Requirements:
// - Create a reusable fetchPosts function inside the provider.
// - Expose fetchPosts through the context value.
// - Allow a nested component to trigger a new API request.
// - Display loading and error states during requests.
// - Ensure the component does not need to know how the
//   API request or reducer is implemented.
//
// ============================================================
// 14. IMPLEMENT POST CREATION
// ============================================================
// Extend your PostsContext application.
//
// Requirements:
// - Create a form for submitting a new post.
// - Send a POST request to your API.
// - Dispatch an action after successful creation.
// - Update the global posts state.
// - Handle API failures without crashing the application.
//
// Keep asynchronous request logic outside the reducer.
//
// ============================================================
// 15. BUILD A FRONT-END LOGIN FLOW
// ============================================================
// Create a Login component.
//
// Requirements:
// - Create email and password inputs.
// - Handle form submission.
// - Send the credentials to an authentication API.
// - Display a loading indicator during authentication.
// - Display an error message if authentication fails.
// - Update the global authentication state after success.
//
// Never store the user's password in React context or
// persistent client-side storage.
//
// ============================================================
// 16. IMPLEMENT AUTHENTICATION STATE PERSISTENCE
// ============================================================
// Extend your authentication application.
//
// Requirements:
// - Maintain the authenticated user's state across page
//   refreshes using an appropriate authentication strategy.
// - Check the user's authentication status when the app
//   initially loads.
// - Display a loading state while checking authentication.
// - Update the AuthContext after authentication is verified.
//
// Consider how the backend should securely handle
// authentication credentials and session management.
//
// ============================================================
// 17. CREATE A REUSABLE PROTECTED ROUTE
// ============================================================
// Build a ProtectedRoute component using React Router.
//
// Requirements:
// - Access authentication state through useAuth.
// - Allow authenticated users to access protected pages.
// - Redirect unauthenticated users to the Login page.
// - Preserve the originally requested destination.
// - Return users to their intended page after login.
//
// ============================================================
// 18. IMPLEMENT ROLE-BASED ROUTE PROTECTION
// ============================================================
// Extend your ProtectedRoute component.
//
// Your application should support three roles:
// - explorer
// - ambassador
// - admin
//
// Requirements:
// - Store the authenticated user's role in AuthContext.
// - Allow routes to specify which roles can access them.
// - Redirect users who do not have the required role.
// - Prevent unauthorized navigation to restricted pages.
//
// Remember that front-end route protection is not a
// substitute for backend authorization.
//
// ============================================================
// 19. BUILD A COMPLETE GLOBAL AUTHENTICATION PROVIDER
// ============================================================
// Refactor your authentication architecture.
//
// Requirements:
// - Create an AuthContext.
// - Create an AuthProvider.
// - Manage authentication state with useReducer.
// - Create a useAuth custom hook.
// - Implement login, logout, and authentication checking.
// - Keep asynchronous API operations outside the reducer.
// - Expose reusable authentication functions through
//   the provider.
//
// Organize your implementation into separate files.
//
// ============================================================
// 20. BUILD A MINI APPLICATION USING GLOBAL STATE
// ============================================================
// Create a small application that combines the concepts
// from the previous exercises.
//
// Application: Community Resource Platform
//
// Features:
// - User authentication.
// - User profile.
// - Global theme preferences.
// - Posts fetched from an API.
// - Ability to create a post.
// - Protected dashboard.
// - Role-based access for administrators.
//
// Requirements:
// - Use separate contexts for separate state domains.
// - Use useReducer for complex related state.
// - Create custom hooks for context consumption.
// - Keep asynchronous operations outside reducers.
// - Use React Router for navigation.
// - Implement reusable protected routes.
// - Keep backend authorization separate from frontend
//   route protection.
//
// ============================================================
// END OF PRACTICE SET
// ============================================================
