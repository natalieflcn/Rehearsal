/*
========================================================
REACT CODING INTERVIEW PRACTICE
18 Exercises | Junior Frontend / Full-Stack Developer
========================================================

SECTION 1 — COMPONENT LIFECYCLE & STATE
--------------------------------------------------------

1. CONDITIONAL COMPONENT RENDERING

Create a UserProfile component that:
- Renders a user's name and email when mounted.
- Has a button that toggles the profile's visibility.
- Demonstrates what happens to component state when the
  profile is unmounted and mounted again.


2. PREVENTING INFINITE RE-RENDERS

Create a Counter component that:
- Maintains a count using useState.
- Increments the count when a button is clicked.
- Displays the current count.
- Avoids updating state directly during render.


3. PROPS AND RE-RENDERING

Create a parent component called ProductDashboard
and a child component called ProductCard.

- Store an array of products in the parent.
- Pass individual products to the child through props.
- Add a button that updates a product's price in the parent.
- Demonstrate how the child responds to updated props.


4. CONTEXT AND RE-RENDERING

Create a ThemeContext that:
- Provides a light or dark theme.
- Allows a child component to consume the context.
- Includes a button that toggles the theme.
- Updates the child component when the context changes.


SECTION 2 — USEEFFECT & SIDE EFFECTS
--------------------------------------------------------

5. DOCUMENT TITLE SYNCHRONIZATION

Create a PageTitle component that:
- Maintains a counter.
- Updates document.title whenever the counter changes.
- Uses an appropriate effect dependency array.
- Restores the original document title when unmounted.


6. FETCHING DATA ON MOUNT

Create a UserList component that:
- Fetches users from:
  https://jsonplaceholder.typicode.com/users
- Fetches data when the component mounts.
- Stores the response in state.
- Displays each user's name and email.
- Prevents unnecessary API requests when unrelated
  state changes.


7. LOADING AND ERROR STATES

Extend your UserList component to:
- Display a loading message while fetching.
- Display an error message if the request fails.
- Display the users when the request succeeds.
- Ensure the loading state resets appropriately after
  the request completes.


8. SEARCH WITH USEEFFECT

Create a PokemonSearch component that:
- Accepts a Pokémon name through an input.
- Fetches matching Pokémon data from the PokéAPI.
- Displays the Pokémon's name, image, and ID.
- Only triggers a request when the search term changes.
- Handles invalid Pokémon names gracefully.


9. USEEFFECT CLEANUP

Create a WindowSize component that:
- Tracks the browser window's width and height.
- Registers a resize event listener when mounted.
- Updates its state when the window is resized.
- Removes the event listener when unmounted.


10. ASYNC FUNCTIONS INSIDE USEEFFECT

Create a PostList component that:
- Fetches posts from:
  https://jsonplaceholder.typicode.com/posts
- Uses an asynchronous function to perform the request.
- Stores the results in state.
- Handles loading and error states.
- Does not make the effect callback itself an async function.


SECTION 3 — RACE CONDITIONS & REQUEST MANAGEMENT
--------------------------------------------------------

11. PREVENTING RACE CONDITIONS

Extend your PokemonSearch component:
- Allow users to search for different Pokémon quickly.
- Prevent an older request from overwriting the results
  of a newer request.
- Ensure the displayed Pokémon always corresponds to
  the latest search term.


12. ABORTCONTROLLER

Refactor your PokemonSearch component to:
- Use AbortController to cancel previous fetch requests.
- Abort the previous request when the search term changes.
- Handle AbortError separately from actual API errors.
- Clean up outstanding requests when the component unmounts.


13. DEBOUNCED SEARCH

Extend your Pokémon search functionality:
- Wait 500 milliseconds after the user stops typing
  before fetching.
- Cancel the previous timeout when the search term changes.
- Combine debouncing with request cancellation.
- Display a loading indicator while the current request
  is processing.


SECTION 4 — PRACTICAL REACT PATTERNS
--------------------------------------------------------

14. EVENT HANDLERS VS. USEEFFECT

Create a ShoppingCart component that:
- Maintains an array of cart items.
- Allows users to add and remove products.
- Updates the cart when buttons are clicked.
- Calculates and displays the total price.
- Avoids using useEffect for calculations that can be
  derived directly from state.


15. AVOIDING OBJECT MUTATION

Create a TodoList component that:
- Stores an array of todo objects in state.
- Allows users to add new todos.
- Allows users to mark todos as completed.
- Allows users to delete todos.
- Updates state without directly mutating existing
  objects or arrays.


16. STRICT MODE AND EFFECT BEHAVIOR

Create a component that:
- Fetches data using useEffect.
- Wraps your application in React StrictMode.
- Observes what happens to the effect during development.
- Ensures cleanup is implemented correctly.
- Prevents duplicate subscriptions or other unintended
  side effects.


17. CUSTOM HOOK: USEFETCH

Extract your fetching logic into a reusable useFetch
custom hook.

Your hook should:
- Accept a URL.
- Return data, loading, and error.
- Fetch data when the URL changes.
- Handle failed requests.
- Cancel outdated requests.
- Clean up when the consuming component unmounts.


18. CUSTOM HOOK: USEWINDOWSIZE

Extract the functionality from Exercise 9 into a
reusable useWindowSize hook.

Your hook should:
- Return the current window width and height.
- Register a resize listener.
- Clean up the listener.
- Allow multiple components to consume the hook
  independently.


*/
