/*
 * JAVASCRIPT JUNIOR DEVELOPER INTERVIEW PRACTICE
 *
 * Complete each exercise without looking up a solution first.
 * Focus on understanding the underlying JavaScript concepts.
 */

// 1. Practice variable scope.
// Create examples using var, let, and const.
// Demonstrate the differences between function scope and block scope.
// Try accessing variables before and after their declarations.
// Explain what happens with the temporal dead zone.

// 2. Transform and filter arrays.
// Given an array of user objects containing id, name, age,
// and isActive properties:
// - Use map() to return an array of user names.
// - Use filter() to return users over age 25.
// - Use find() to locate a user by id.
// - Use some() to check whether any user is inactive.
// - Use every() to check whether all users are over 18.

// 3. Use reduce() to transform data.
// Given an array of product objects containing name,
// price, and quantity:
// - Calculate the total inventory value.
// - Calculate the total quantity of products.
// - Group products by category into an object.
// Complete each task using reduce().

// 4. Sort an array of objects.
// Given an array of users with name and age properties:
// - Sort users by age in ascending order.
// - Sort users by age in descending order.
// - Sort users alphabetically by name.
// Avoid mutating the original array.

// 5. Remove duplicate values.
// Given an array containing repeated numbers and strings:
// - Remove duplicates using Set.
// - Write another function that removes duplicates without Set.
// - Return a new array without modifying the original.

// 6. Transform and combine objects.
// Given two objects representing a user's profile and settings:
// - Combine them into one object using spread syntax.
// - Update one property without modifying the original.
// - Extract selected properties using destructuring.
// - Use default values for missing properties.

// 7. Work with optional properties.
// Given a nested user object containing profile, address,
// and contact information:
// - Safely access nested properties using optional chaining.
// - Provide fallback values using nullish coalescing.
// - Demonstrate how ?? differs from || when a value is 0
//   or an empty string.

// 8. Create a deep clone.
// Given an object containing nested objects and arrays:
// - Create a shallow copy.
// - Create a deep copy using structuredClone().
// - Modify a nested property in each copy.
// - Verify whether the original object was affected.

// 9. Write a pure function.
// Create a function that accepts an array of products and
// returns products with a discounted price.
// Do not modify the original array or its objects.
// Ensure the function produces the same result for the
// same input and has no side effects.

// 10. Build a closure-based counter.
// Create a function called createCounter() that:
// - Starts counting from an optional initial value.
// - Returns increment(), decrement(), and getCount() methods.
// - Keeps the count variable private.
// - Preserves its value between function calls.

// 11. Implement a private bank account.
// Create a createBankAccount(initialBalance) function.
// Return methods that allow a user to:
// - Check their balance.
// - Deposit money.
// - Withdraw money.
// - Reject withdrawals greater than the current balance.
// Keep the balance private using a closure.

// 12. Implement a debounce utility.
// Create a debounce(fn, delay) function that:
// - Accepts another function and a delay.
// - Returns a new function.
// - Delays execution until calls stop for the specified time.
// - Clears the previous timer whenever it is called again.
// Test it with a simulated search input.

// 13. Implement a throttle utility.
// Create a throttle(fn, limit) function that:
// - Accepts another function and a time limit.
// - Returns a new function.
// - Ensures the callback runs at most once per interval.
// Test it with a simulated scroll or resize event.

// 14. Practice currying.
// Create a curriedAdd(a)(b) function that returns the sum.
// Then create a curriedMultiply(a)(b) function.
// Extend the exercise by creating a reusable discount
// function that accepts a percentage and then a price.

// 15. Practice this binding.
// Create an object with a name property and a greet method.
// Extract the greet method into a separate variable.
// Pass it to setTimeout() and observe what happens.
// Then use bind() to preserve the correct this reference.

// 16. Implement call(), apply(), and bind().
// Create a function called introduce() that uses this.name
// and accepts greeting and punctuation arguments.
// Invoke it using:
// - call()
// - apply()
// - bind()
// Observe when each function executes and how arguments
// are passed.

// 17. Understand closures in asynchronous callbacks.
// Create a for loop that schedules three setTimeout callbacks.
// First use var as the loop variable.
// Then replace it with let.
// Explain why the output differs and how each iteration
// captures its variable.

// 18. Practice Promises.
// Create a function called fetchUser() that returns a Promise.
// - Resolve with a user object after a simulated delay.
// - Reject if the user cannot be found.
// - Consume the Promise using then() and catch().
// - Add finally() to perform cleanup.

// 19. Convert Promise chains to async/await.
// Create an asynchronous function that:
// - Fetches a user.
// - Uses the returned user ID to fetch their posts.
// - Returns the user's information and posts together.
// Handle errors using try/catch.

// 20. Handle multiple asynchronous operations.
// Create three functions that each return a Promise.
// Use Promise.all() to execute them concurrently.
// Then repeat using Promise.allSettled().
// Compare what happens when one of the operations rejects.

// 21. Build a sequential Promise chain.
// Create a Promise chain that:
// - Fetches a user.
// - Fetches that user's posts.
// - Counts the posts.
// - Returns the final count.
// Make sure every .then() handler returns the value
// or Promise needed by the next step.

// 22. Practice error handling.
// Create an asynchronous function that attempts to fetch
// data from an API.
// - Check response.ok.
// - Throw an error for unsuccessful HTTP responses.
// - Catch and handle network and HTTP errors.
// - Use finally() to reset a loading indicator.

// 23. Understand the event loop.
// Write a script containing:
// - A synchronous console.log().
// - A setTimeout() callback.
// - A Promise.resolve().then() callback.
// - Another synchronous console.log().
// Predict the execution order before running the code.
// Then add queueMicrotask() and observe the result.

// 24. Work with the DOM.
// Create an HTML page containing a heading, button,
// and list.
// Using JavaScript:
// - Select elements with querySelector().
// - Update heading text using textContent.
// - Add a CSS class using classList.
// - Create a new list item with createElement().
// - Append the new item to the list.

// 25. Practice event listeners and cleanup.
// Attach a click event listener to a button.
// Update a counter whenever the button is clicked.
// Then remove the event listener using removeEventListener().
// Make sure you use the same function reference.

// 26. Implement event delegation.
// Create a list containing several buttons.
// Instead of attaching an event listener to every button,
// attach one listener to the parent list.
// Use event.target to identify which button was clicked.
// Make the implementation work for dynamically added buttons.

// 27. Work with localStorage and JSON.
// Create a function that saves a user's preferences.
// - Convert an object into a JSON string.
// - Store it in localStorage.
// - Retrieve and parse the stored data.
// - Handle missing or invalid stored data.
// Add a function that removes the stored preferences.

// 28. Build a reusable data-fetching function.
// Create an async function called apiRequest(url, options).
// - Make a request using fetch().
// - Check response.ok.
// - Parse the JSON response.
// - Handle errors consistently.
// - Return the response data.
// Use the function for both GET and POST requests.

// 29. Traverse a nested tree structure.
// Given a nested folder structure represented by objects
// containing name and children properties:
// - Implement depth-first search using recursion.
// - Implement breadth-first search using a queue.
// - Find and return a folder by name.
// - Handle nodes with no children.
// Include a base case to prevent infinite recursion.

// 30. Build a complete JavaScript data-processing feature.
// Given an array of users retrieved from an API:
// - Filter out inactive users.
// - Sort the remaining users by age.
// - Group users by role.
// - Calculate the average age.
// - Remove duplicate email addresses.
// - Handle missing or undefined properties.
// Keep the original data unchanged and organize your
// implementation into small reusable functions.
