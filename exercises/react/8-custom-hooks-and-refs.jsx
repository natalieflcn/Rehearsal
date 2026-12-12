/*
========================================================
REACT CODING INTERVIEW PRACTICE
18 Exercises | Junior Full-Stack Developer
========================================================

SECTION 1 — HOOKS & STATE
--------------------------------------------------------

1. BUILD A COUNTER WITH USESTATE

Create a Counter component that:
- Uses useState to maintain a count.
- Has buttons to increment, decrement, and reset.
- Displays the current count.
- Demonstrates how updating state triggers a re-render.


2. INITIAL STATE & LAZY INITIALIZATION

Create a Settings component that:
- Initializes state using an expensive calculation
  (for example, generating an array of 10,000 numbers).
- Uses lazy initialization for the initial state.
- Includes a button that updates the state.
- Demonstrates that the initial calculation should
  not run again on every re-render.


3. UPDATE OBJECT STATE WITHOUT MUTATION

Create a UserProfile component that:
- Stores a user object in state with name, email,
  and location properties.
- Provides inputs to update each property.
- Updates individual properties without mutating
  the original object.
- Displays the updated user information.


4. UPDATE ARRAY STATE WITHOUT MUTATION

Create a TodoList component that:
- Stores an array of todo objects in state.
- Allows users to add new todos.
- Allows users to mark todos as completed.
- Allows users to delete todos.
- Updates the array without directly mutating it.


5. FOLLOW THE RULES OF HOOKS

Create a UserDashboard component that:
- Uses multiple React hooks.
- Conditionally renders different content based
  on whether a user is authenticated.
- Demonstrates proper hook placement.
- Does not call hooks inside conditions, loops,
  or nested functions.


SECTION 2 — REFS VS. STATE
--------------------------------------------------------

6. BUILD A DOM INPUT REFERENCE

Create a SearchInput component that:
- Uses useRef to reference an input element.
- Automatically focuses the input when the
  component mounts.
- Includes a button that clears the input.
- Demonstrates direct DOM access through a ref.


7. TRACK A VALUE WITHOUT RE-RENDERING

Create a RenderTracker component that:
- Uses useState to count how many times the
  component renders.
- Uses useRef to track another value that persists
  between renders.
- Includes a button that updates the ref value.
- Demonstrates the difference between updating
  state and updating a ref.


8. BUILD A TIMER WITH USEREF

Create a Timer component that:
- Uses useState to display elapsed seconds.
- Uses useRef to store the interval ID.
- Includes Start, Stop, and Reset buttons.
- Prevents multiple intervals from running.
- Cleans up the interval when the component unmounts.


SECTION 3 — USEEFFECT & CLEANUP
--------------------------------------------------------

9. SYNCHRONIZE LOCAL STORAGE WITH STATE

Create a Preferences component that:
- Stores a user's preferred theme in state.
- Provides a button to toggle between light and dark.
- Synchronizes the theme with localStorage.
- Restores the saved preference when the component
  initially mounts.


10. FETCH DATA WHEN A COMPONENT MOUNTS

Create a UserList component that:
- Fetches users from:
  https://jsonplaceholder.typicode.com/users
- Stores the response in state.
- Displays each user's name and email.
- Fetches data when the component mounts.
- Handles loading and error states.


11. USE EFFECT DEPENDENCIES

Create a ProductSearch component that:
- Accepts a search term through an input.
- Fetches matching products when the search term changes.
- Demonstrates how an effect's dependency array
  determines when the effect runs.
- Avoids unnecessary requests.


12. IMPLEMENT EFFECT CLEANUP

Create a WindowSize component that:
- Tracks the browser window's width and height.
- Registers a resize event listener.
- Updates state when the window is resized.
- Removes the event listener when the component
  unmounts.


13. HANDLE ASYNCHRONOUS EFFECTS

Create a PostList component that:
- Fetches posts from:
  https://jsonplaceholder.typicode.com/posts
- Uses an asynchronous function inside useEffect.
- Displays loading, success, and error states.
- Handles the possibility that the component unmounts
  before the request finishes.


SECTION 4 — CUSTOM HOOKS
--------------------------------------------------------

14. CREATE A CUSTOM HOOK: USELOCALSTORAGE

Create a reusable useLocalStorage hook that:
- Accepts a storage key and initial value.
- Initializes state from localStorage when possible.
- Updates localStorage whenever the state changes.
- Returns the current value and a setter function.
- Can be reused by multiple components.


15. CREATE A CUSTOM HOOK: USEFETCH

Create a reusable useFetch hook that:
- Accepts a URL.
- Fetches data when the URL changes.
- Returns data, loading, and error states.
- Handles failed requests.
- Cleans up outstanding requests when necessary.
- Can be reused by different components.


16. EXTRACT COMPONENT LOGIC INTO A CUSTOM HOOK

Create a useWindowSize custom hook that:
- Tracks the current window width and height.
- Registers a resize event listener.
- Cleans up the listener when no longer needed.
- Returns the current dimensions.
- Can be consumed by multiple components.


SECTION 5 — COMBINING REACT CONCEPTS
--------------------------------------------------------

17. BUILD A SEARCH COMPONENT WITH REFS AND EFFECTS

Create a MovieSearch component that:
- Accepts a movie title through an input.
- Uses useState to manage the search term.
- Uses useRef to reference the input element.
- Uses useEffect to fetch results when the search term
  changes.
- Includes a button to focus the input.
- Displays loading, error, and search results.


18. BUILD A PERSISTENT SHOPPING CART

Create a ShoppingCart component that:
- Stores an array of products in state.
- Allows users to add and remove products.
- Updates product quantities.
- Calculates the cart total.
- Persists the cart in localStorage.
- Uses immutable state updates.
- Extracts reusable logic into a custom hook.

========================================================
END OF PRACTICE SET
========================================================
*/
