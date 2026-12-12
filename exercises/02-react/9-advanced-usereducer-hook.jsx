/*
 * REACT CODING INTERVIEW PRACTICE
 * Topic: useReducer, State Management & useEffect
 * Difficulty: Beginner → Intermediate
 *
 * Instructions:
 * - Complete each exercise without looking up solutions.
 * - Use React functional components.
 * - Keep reducer logic separate from your components.
 * - Test your implementations in the browser.
 */

// ============================================================
// 1. CREATE A BASIC REDUCER
// ============================================================
// Create a counter component using useReducer instead of useState.
// Your reducer should support three actions:
// - increment: increase the count by 1.
// - decrement: decrease the count by 1.
// - reset: return the count to 0.
//
// Display the current count and provide three buttons to
// trigger each action.
//
// ============================================================
// 2. IMPLEMENT A REDUCER WITH PAYLOADS
// ============================================================
// Modify your counter reducer to accept a payload.
// Create an action that allows the user to increment or
// decrement the count by a custom amount.
//
// Your action objects should contain a type and payload.
//
// ============================================================
// 3. HANDLE UNKNOWN ACTIONS
// ============================================================
// Update your reducer to handle unexpected action types.
// Implement a default case that throws an error when an
// unsupported action is dispatched.
//
// ============================================================
// 4. MANAGE MULTIPLE RELATED STATE VALUES
// ============================================================
// Create a form component using useReducer.
// Your initial state should contain:
// - name
// - email
// - password
//
// Implement actions to update each field and reset the form.
// Keep all state update logic inside the reducer.
//
// ============================================================
// 5. BUILD A SHOPPING CART REDUCER
// ============================================================
// Create a shopping cart component using useReducer.
// Each cart item should have an id, name, price, and quantity.
//
// Implement actions to:
// - Add an item to the cart.
// - Remove an item from the cart.
// - Increase an item's quantity.
// - Decrease an item's quantity.
// - Clear the entire cart.
//
// Calculate the total cart price based on the current state.
//
// ============================================================
// 6. IMPLEMENT LOADING, SUCCESS, AND ERROR STATES
// ============================================================
// Create an API-driven component that fetches a list of users.
// Your reducer state should contain:
// - data
// - status
// - error
//
// Support the following status values:
// - loading
// - ready
// - error
//
// Dispatch appropriate actions when the request starts,
// succeeds, or fails.
//
// Conditionally render a loading message, user list,
// or error message based on the current status.
//
// ============================================================
// 7. FETCH DATA WITH useEffect
// ============================================================
// Refactor exercise 6 to fetch data inside useEffect.
// Dispatch an action when the request begins.
// Dispatch a success action with the returned data.
// Dispatch an error action if the request fails.
//
// Make sure your effect does not create an infinite
// rendering loop.
//
// ============================================================
// 8. BUILD A MULTI-STEP QUIZ
// ============================================================
// Create a quiz application using useReducer.
//
// Your initial state should contain:
// - questions
// - index
// - answer
// - points
// - status
//
// Implement actions to:
// - Select an answer.
// - Move to the next question.
// - Update the score.
// - Finish the quiz.
//
// When moving to the next question, reset the selected
// answer to null.
//
// ============================================================
// 9. CALCULATE SCORES INSIDE THE REDUCER
// ============================================================
// Extend your quiz application.
//
// Each question should contain a correct answer and
// a corresponding point value.
//
// When a user selects an answer, compare it against
// the correct answer and update the score.
//
// Keep score calculations inside the reducer rather
// than distributing them across event handlers.
//
// ============================================================
// 10. CALCULATE DERIVED STATE
// ============================================================
// Extend your quiz application to calculate:
// - The maximum possible points.
// - The current question number.
// - The percentage of quiz completion.
//
// Use JavaScript array methods to calculate derived
// values rather than unnecessarily storing duplicate
// information in reducer state.
//
// ============================================================
// 11. IMPLEMENT QUIZ COMPLETION
// ============================================================
// Add a finish action to your quiz reducer.
//
// When the user answers the final question:
// - Change the status to finished.
// - Display their final score.
// - Display their percentage score.
//
// Conditionally render a results screen when the
// quiz status is finished.
//
// ============================================================
// 12. TRACK A HIGH SCORE
// ============================================================
// Extend your quiz application to track a high score.
//
// When a quiz finishes, compare the current score
// against the previous high score.
//
// Update the high score only when the new score
// is higher.
//
// Preserve the high score when restarting the quiz.
//
// ============================================================
// 13. IMPLEMENT A QUIZ RESTART
// ============================================================
// Create a restart action in your reducer.
//
// When dispatched:
// - Reset the current question index.
// - Reset the selected answer.
// - Reset the current score.
// - Restore the initial quiz status.
// - Preserve the existing high score.
//
// Allow the user to start another attempt.
//
// ============================================================
// 14. BUILD A COUNTDOWN TIMER
// ============================================================
// Add a countdown timer to your quiz application.
//
// Add secondsRemaining to your reducer state.
//
// Implement a tick action that decreases the remaining
// seconds by one.
//
// When the timer reaches zero, automatically finish
// the quiz.
//
// ============================================================
// 15. CONTROL THE TIMER WITH useEffect
// ============================================================
// Implement a timer using setInterval inside useEffect.
//
// Requirements:
// - Start the timer only when the quiz begins.
// - Dispatch a tick action every second.
// - Stop the interval when the quiz finishes.
// - Clean up the interval when the effect reruns
//   or the component unmounts.
//
// Avoid creating multiple active intervals.
//
// ============================================================
// 16. FORMAT THE COUNTDOWN TIMER
// ============================================================
// Create a reusable function that converts secondsRemaining
// into a minutes-and-seconds format.
//
// Display the countdown in your quiz interface.
//
// Ensure that single-digit seconds display with a leading
// zero (example: 02:09).
//
// ============================================================
// 17. BUILD AN ASYNC SEARCH COMPONENT
// ============================================================
// Create a search component that fetches data from an API
// based on a user-entered search query.
//
// Use useReducer to manage:
// - searchQuery
// - results
// - status
// - error
//
// Implement loading, success, and error actions.
//
// Display the appropriate UI for each request state.
//
// ============================================================
// 18. HANDLE ASYNC REQUEST RACE CONDITIONS
// ============================================================
// Extend your search component.
//
// Imagine a user searches for "React" and immediately
// searches for "JavaScript".
//
// The first request might finish after the second request.
//
// Prevent outdated responses from overwriting newer results.
//
// Use an appropriate cleanup or cancellation strategy.
//
// ============================================================
// 19. CREATE A FAKE REST API
// ============================================================
// Set up json-server to create a mock REST API.
//
// Create a resource containing a collection of tasks.
// Each task should have an id, title, and completed property.
//
// Fetch the tasks from your React application.
//
// Implement actions to:
// - Add a task.
// - Mark a task as completed.
// - Delete a task.
//
// Keep your UI synchronized with the API responses.
//
// ============================================================
// 20. CHOOSE BETWEEN useState AND useReducer
// ============================================================
// Create two small components:
//
// Component A:
// Build a simple toggle button using useState.
//
// Component B:
// Build a multi-step form with validation, submission,
// loading, success, and error states using useReducer.
//
// Be prepared to explain:
// - Why you chose each hook.
// - How their state management differs.
// - When you would choose one over the other.
// - Why centralizing related state transitions can
//   improve maintainability.
//
