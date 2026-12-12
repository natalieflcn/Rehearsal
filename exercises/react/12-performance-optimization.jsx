/*
 * REACT CODING INTERVIEW PRACTICE
 * Topic: React Performance Optimization
 * Difficulty: Intermediate
 *
 * Instructions:
 * - Use React functional components.
 * - Focus on identifying unnecessary renders.
 * - Use React DevTools Profiler to inspect performance.
 * - Do not apply memoization without a reason.
 */

// ============================================================
// 1. IDENTIFY UNNECESSARY RE-RENDERS
// ============================================================
// Create a Parent component with three child components.
//
// Requirements:
// - Add a counter to the Parent component using useState.
// - Create three independent child components.
// - Make one child display the counter.
// - Make the other two display static information.
// - Add a button that increments the counter.
//
// Use React DevTools Profiler to identify which components
// render when the counter changes.
//
// ============================================================
// 2. ANALYZE COMPONENT PERFORMANCE WITH REACT PROFILER
// ============================================================
// Extend exercise 1.
//
// Requirements:
// - Wrap your component tree with React Profiler.
// - Record several interactions.
// - Identify which components rendered.
// - Compare their render durations.
// - Inspect the Flamegraph and Ranked view.
//
// Document which components render unnecessarily and why.
//
// ============================================================
// 3. PREVENT UNNECESSARY CHILD RE-RENDERS
// ============================================================
// Create a Parent component that renders an expensive
// child component.
//
// Requirements:
// - Give the Parent component its own counter.
// - Make the child receive props from the parent.
// - Wrap the child component with React.memo.
// - Increment the parent's counter.
// - Verify whether the child still re-renders.
//
// ============================================================
// 4. INVESTIGATE OBJECT REFERENCES AS PROPS
// ============================================================
// Extend exercise 3.
//
// Requirements:
// - Pass an object containing user information to
//   your memoized child component.
// - Update unrelated parent state.
// - Observe whether the child re-renders.
// - Investigate why the object prop causes this behavior.
//
// Use React DevTools Profiler to verify your findings.
//
// ============================================================
// 5. MEMOIZE OBJECT VALUES WITH useMemo
// ============================================================
// Refactor exercise 4.
//
// Requirements:
// - Create an object inside your Parent component.
// - Use useMemo to maintain a stable object reference.
// - Pass the object to your memoized child.
// - Change unrelated parent state.
// - Verify whether unnecessary child renders are prevented.
//
// ============================================================
// 6. MEMOIZE CALLBACK FUNCTIONS WITH useCallback
// ============================================================
// Create a Parent component that passes an event handler
// to a memoized Button component.
//
// Requirements:
// - Create an onClick function in the Parent.
// - Wrap the Button component with React.memo.
// - Pass the event handler as a prop.
// - Observe what happens when unrelated parent state changes.
// - Use useCallback to stabilize the function reference.
//
// ============================================================
// 7. BUILD A SEARCH COMPONENT WITH EXPENSIVE FILTERING
// ============================================================
// Create a searchable list containing at least 1,000 items.
//
// Requirements:
// - Add a search input.
// - Filter the list based on the search query.
// - Display the matching results.
// - Create an expensive filtering or transformation function.
// - Use useMemo to avoid recalculating results when
//   unrelated state changes.
//
// ============================================================
// 8. OPTIMIZE A SORTABLE DATA TABLE
// ============================================================
// Create a table containing a collection of users.
//
// Requirements:
// - Display user names, emails, and ages.
// - Implement sorting by name and age.
// - Implement filtering by search query.
// - Use useMemo to optimize derived table data.
// - Ensure sorting and filtering update when their
//   relevant dependencies change.
//
// ============================================================
// 9. OPTIMIZE A COMPONENT WITH MULTIPLE CALLBACKS
// ============================================================
// Create a TodoList component.
//
// Requirements:
// - Display a collection of tasks.
// - Allow users to complete and delete tasks.
// - Create memoized TodoItem components.
// - Pass event handlers from the parent.
// - Use useCallback where appropriate.
// - Verify that changing one task does not unnecessarily
//   re-render every TodoItem.
//
// ============================================================
// 10. OPTIMIZE A CONTEXT PROVIDER
// ============================================================
// Create a ThemeContext with multiple consumers.
//
// Requirements:
// - Store the theme using useState.
// - Provide the theme and a toggleTheme function.
// - Create multiple components that consume the context.
// - Observe which components re-render when the theme changes.
//
// ============================================================
// 11. PREVENT UNNECESSARY CONTEXT VALUE RE-CREATION
// ============================================================
// Extend exercise 10.
//
// Requirements:
// - Create a context value containing multiple properties
//   and functions.
// - Investigate how recreating the provider value object
//   affects context consumers.
// - Use useMemo to stabilize the provider value.
// - Use useCallback for functions included in that value.
// - Verify the effect of your changes using Profiler.
//
// ============================================================
// 12. OPTIMIZE COMPONENT COMPOSITION
// ============================================================
// Create a Parent component that contains an expensive
// child component.
//
// Requirements:
// - Make the Parent component update frequently.
// - Pass the expensive child as a children prop.
// - Compare this approach with creating the child JSX
//   directly inside the Parent.
// - Use React DevTools Profiler to inspect the differences.
//
// ============================================================
// 13. IMPLEMENT CODE SPLITTING WITH React.lazy
// ============================================================
// Create a multi-page application with React Router.
//
// Requirements:
// - Create Home, Dashboard, Reports, and Settings pages.
// - Use React.lazy and dynamic import() to load page components.
// - Avoid importing every page eagerly.
// - Verify that each page is loaded when needed.
//
// ============================================================
// 14. IMPLEMENT SUSPENSE FALLBACK UI
// ============================================================
// Extend exercise 13.
//
// Requirements:
// - Wrap lazy-loaded components with Suspense.
// - Create a reusable loading fallback component.
// - Display the fallback while a page is loading.
// - Test navigation between lazy-loaded routes.
//
// ============================================================
// 15. IMPLEMENT LAZY LOADING FOR HEAVY COMPONENTS
// ============================================================
// Create a dashboard containing a large analytics component.
//
// Requirements:
// - Keep the analytics component separate.
// - Load it only when the user opens the analytics section.
// - Use React.lazy and Suspense.
// - Display an appropriate loading indicator.
// - Compare initial loading behavior before and after
//   implementing lazy loading.
//
// ============================================================
// 16. INVESTIGATE STALE CLOSURES IN useEffect
// ============================================================
// Create a counter component with an interval.
//
// Requirements:
// - Use useState to manage the counter.
// - Create an interval inside useEffect.
// - Increment the counter every second.
// - Observe what happens when the effect references
//   state from an earlier render.
// - Investigate how the dependency array affects behavior.
//
// ============================================================
// 17. FIX useEffect DEPENDENCY PROBLEMS
// ============================================================
// Create a component that fetches data based on a search query.
//
// Requirements:
// - Store the search query using useState.
// - Fetch data inside useEffect.
// - Make the effect respond to query changes.
// - Include the necessary reactive dependencies.
// - Prevent unnecessary API requests.
//
// Ensure the effect does not use outdated query values.
//
// ============================================================
// 18. INVESTIGATE OBJECTS IN useEffect DEPENDENCIES
// ============================================================
// Create a component that fetches filtered products.
//
// Requirements:
// - Create a filter configuration object.
// - Use that object inside useEffect.
// - Include the object in the dependency array.
// - Observe how frequently the effect executes.
// - Refactor your implementation to avoid unnecessary
//   effect executions caused by unstable object references.
//
// ============================================================
// 19. SYNCHRONIZE RELATED PIECES OF STATE
// ============================================================
// Create a shopping cart application.
//
// Requirements:
// - Store cart items using useState.
// - Display the total number of items.
// - Display the total price.
// - Update both values when items are added or removed.
// - Investigate whether derived values should be stored
//   separately or calculated from the cart state.
//
// Avoid unnecessary synchronization between state variables.
//
// ============================================================
// 20. COMPLETE A REACT PERFORMANCE OPTIMIZATION CHALLENGE
// ============================================================
// Create a dashboard application with the following features:
//
// - Searchable user directory.
// - Sortable data table.
// - Multiple dashboard widgets.
// - ThemeContext.
// - Lazy-loaded analytics page.
// - Expensive data transformations.
//
// Requirements:
// - Use React Profiler to identify performance bottlenecks.
// - Apply React.memo to appropriate components.
// - Use useMemo for expensive derived calculations.
// - Use useCallback for relevant event handlers.
// - Optimize context provider values.
// - Implement React.lazy and Suspense.
// - Inspect useEffect dependencies.
// - Avoid unnecessary state synchronization.
//
// Document your performance improvements and explain
// why each optimization was necessary.
//
// ============================================================
// END OF PRACTICE SET
// ============================================================
