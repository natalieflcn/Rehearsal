/*
 * REACT JUNIOR DEVELOPER INTERVIEW PRACTICE
 *
 * Complete each exercise without looking up a solution first.
 * Focus on writing clean, reusable components and understanding
 * why your implementation works.
 */

// 1. Build a reusable component.
// Create a UserCard component that accepts name, email, and role
// as props. Render the user's information inside a card.
// Provide default values for optional props.

// 2. Practice component composition.
// Create a Card component that accepts children as a prop.
// Use it to wrap different content, such as a UserProfile,
// a ProductCard, and a Notification.

// 3. Render a dynamic list.
// Given an array of users with id, name, and email properties,
// render them using .map().
// Assign each item a stable, unique key.
// Include a button that deletes a user from the list.

// 4. Implement conditional rendering.
// Create a component that displays:
// - A loading message while data is loading.
// - An error message if the request fails.
// - An empty message if there are no users.
// - A list of users when data is available.

// 5. Manage component state with useState.
// Create a counter with increment, decrement, and reset buttons.
// Ensure the counter never goes below zero.
// Use the functional state update form when appropriate.

// 6. Update objects in state without mutation.
// Create a user profile component with name, email, and age.
// Add buttons that update individual properties.
// Preserve the other properties when updating the object.

// 7. Update arrays in state without mutation.
// Create a todo list that allows users to:
// - Add a new todo.
// - Mark a todo as completed.
// - Delete a todo.
// Use map(), filter(), and spread syntax where appropriate.

// 8. Share state between sibling components.
// Create a SearchInput component and a UserList component.
// Both should receive the necessary data and callbacks from
// their common parent.
// Store the search query in the parent and filter the users
// based on the query.

// 9. Build a controlled form.
// Create a registration form with name, email, and password.
// Store the input values in React state.
// Use value and onChange to control each input.
// Handle submission with onSubmit and preventDefault().

// 10. Create a reusable form change handler.
// Build a form with firstName, lastName, email, and password.
// Use one onChange handler for all inputs.
// Use each input's name attribute to determine which
// state property should be updated.

// 11. Implement form validation.
// Add validation to the registration form.
// Require a valid email and a password of at least
// eight characters.
// Display errors only after the user submits the form.
// Revalidate as the user corrects their input.

// 12. Prevent duplicate form submissions.
// Add an asynchronous submit handler that sends form data
// to an API endpoint.
// Track the submitting state, disable the submit button
// while the request is running, and reset the state in finally.

// 13. Handle checkbox inputs correctly.
// Add a terms-and-conditions checkbox to a form.
// Store its checked state as a boolean.
// Prevent submission until the checkbox is selected.
// Use the correct input property and event value.

// 14. Access a DOM element with useRef.
// Create a search input and a button.
// When the button is clicked, focus the input programmatically.
// Do not use state to store the DOM element.

// 15. Create a custom hook.
// Build a useToggle custom hook that manages a boolean value.
// Return the current value and a function that toggles it.
// Use the hook in two separate components and verify that
// each component maintains its own independent state.

// 16. Fetch data using useEffect.
// Fetch a list of posts from /api/posts when the component
// first mounts.
// Store the posts in state and render them.
// Include loading and error states.
// Check res.ok before attempting to use the response data.

// 17. Handle useEffect cleanup.
// Create a component that adds a window resize event listener.
// Use useEffect to register the listener.
// Return a cleanup function that removes the same listener
// when the component unmounts.

// 18. Fetch data when a dependency changes.
// Create a UserProfile component that receives userId as a prop.
// Fetch the corresponding user whenever userId changes.
// Include the dependency array and clean up obsolete requests
// using AbortController.

// 19. Prevent stale API responses.
// Create a search component that fetches results as the user
// searches for different terms.
// Prevent an older, slower request from overwriting newer
// search results.
// Cancel obsolete requests or use another stale-response guard.

// 20. Implement a debounced search.
// Create a search input that waits approximately 300ms after
// the user stops typing before making an API request.
// Use setTimeout inside useEffect and clear the timeout
// during cleanup.

// 21. Practice event handling and propagation.
// Create a clickable UserCard with a nested Delete button.
// Clicking the card should open the user's profile.
// Clicking Delete should delete the user without opening
// the profile.
// Use the appropriate event method.

// 22. Build a reusable Context provider.
// Create an AuthContext that shares the current user and
// authentication status with nested components.
// Build an AuthProvider and a custom useAuth hook.
// Consume the context from components several levels deep.

// 23. Implement client-side routing.
// Set up React Router with the following pages:
// - Home
// - Users
// - User Details
// - Not Found
// Use dynamic route parameters to display an individual user.
// Include navigation links and programmatic navigation.

// 24. Build a route with protected access.
// Create a ProtectedRoute component that checks whether
// a user is authenticated.
// Redirect unauthenticated users to the Login page.
// Allow authenticated users to access the protected Dashboard.

// 25. Use useMemo for an expensive calculation.
// Given an array of products, create a component that filters
// and sorts products by price.
// Use useMemo to cache the computed result.
// Recalculate only when the relevant dependencies change.

// 26. Prevent unnecessary component re-renders.
// Create a parent component with a counter and a child
// UserCard component.
// Use React.memo to prevent the child from re-rendering
// when its props have not changed.
// Use the React DevTools Profiler to investigate renders.

// 27. Use useCallback for a stable function reference.
// Create a parent component that passes an onDelete callback
// to a memoized child component.
// Use useCallback to keep the callback reference stable.
// Include any necessary dependencies.

// 28. Implement lazy loading and code splitting.
// Create a Dashboard page that is loaded only when the
// user navigates to its route.
// Use React.lazy and Suspense.
// Display a fallback while the component is loading.

// 29. Implement dark mode with Context.
// Create a theme provider that manages light and dark modes.
// Use CSS variables to define theme colors.
// Add a toggle button and persist the user's preference
// in localStorage.

// 30. Build a complete API-driven React feature.
// Create a Posts page that:
// - Fetches posts from an API.
// - Displays loading, error, empty, and success states.
// - Allows users to create a post through a controlled form.
// - Allows users to delete a post.
// - Updates the UI after successful API requests.
// - Prevents duplicate submissions.
// - Uses reusable components and separates API logic
//   from presentation components.
