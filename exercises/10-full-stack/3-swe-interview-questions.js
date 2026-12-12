/*
1. BIG O NOTATION
Write three functions that search an array for a target:
- One using a linear search.
- One using a nested loop to find matching pairs.
- One using an object or Map for faster lookups.

For each function, explain its time complexity and
compare how it performs as the input grows.
*/

/*
2. ARRAY MANIPULATION
Write a function that accepts an array of numbers
and returns a new array with duplicates removed.

Preserve the original order and do not mutate
the original array.
*/

/*
3. HASH MAP FREQUENCY COUNTER
Write a function that accepts an array of strings
and returns an object containing the frequency
of each string.

Example input: ["apple", "banana", "apple"]
Expected structure: { apple: 2, banana: 1 }

Solve it using an object or Map.
*/

/*
4. TWO-SUM PROBLEM
Write a function that accepts an array of numbers
and a target number.

Return the indices of two numbers that add up
to the target. Aim for an O(n) solution using
a hash map rather than nested loops.
*/

/*
5. STACK IMPLEMENTATION
Create a Stack class with the following methods:
- push(value)
- pop()
- peek()
- isEmpty()
- size()

Use an array internally. Handle attempts to pop
or peek when the stack is empty.
*/

/*
6. QUEUE IMPLEMENTATION
Create a Queue class with the following methods:
- enqueue(value)
- dequeue()
- peek()
- isEmpty()
- size()

Use FIFO behavior and test the order in which
items are added and removed.
*/

/*
7. BINARY SEARCH
Write a function that accepts a sorted array
and a target value.

Implement binary search to return the target's
index, or -1 if it does not exist.

Do not use Array.prototype.indexOf().
*/

/*
8. RECURSION
Write a recursive function that calculates
the factorial of a positive integer.

Include a base case and a recursive case.
Handle invalid input appropriately.
*/

/*
9. RECURSIVE ARRAY FLATTENING
Write a recursive function that accepts a nested
array of numbers and returns a flattened array.

Example: [1, [2, [3, 4]], 5]
Expected: [1, 2, 3, 4, 5]

Do not use Array.prototype.flat().
*/

/*
10. BREADTH-FIRST SEARCH
Represent a tree using objects with value and
children properties.

Write a function that traverses the tree using
breadth-first search and returns the values
in level-by-level order.

Use a queue to manage traversal.
*/

/*
11. DEPTH-FIRST SEARCH
Using the same tree structure, write a function
that traverses the tree using depth-first search.

Return the values in traversal order.
Implement it using recursion.
*/

/*
12. SET OPERATIONS
Write a function that accepts two arrays and
returns an array containing only the values
that appear in both arrays.

Use a Set to optimize membership checks.
Avoid returning duplicate values.
*/

/*
13. OBJECT-ORIENTED PROGRAMMING
Create a BankAccount class with:
- A private balance field.
- A deposit(amount) method.
- A withdraw(amount) method.
- A getBalance() method.

Prevent external code from directly modifying
the balance and reject invalid transactions.
*/

/*
14. COMPOSITION VS. INHERITANCE
Create a notification system supporting email
and SMS notifications.

Implement the notification behaviors using
composition rather than building a deep
inheritance hierarchy.

Allow notification methods to be exchanged
or extended independently.
*/

/*
15. POLYMORPHISM
Create Circle and Rectangle classes.
Each class should implement an area() method.

Store instances in an array and call area()
on each object without checking its specific type.
*/

/*
16. DEPENDENCY INJECTION
Create a UserService class that receives a
database dependency through its constructor.

Implement a method that retrieves a user.
Create a fake database dependency and use it
to test the service without connecting to a
real database.
*/

/*
17. PURE FUNCTIONS
Write a collection of pure utility functions:
- Calculate a discount.
- Calculate a total price.
- Filter products by category.
- Sort products by price.

Ensure the functions return predictable results
without modifying their input data or relying
on external state.
*/

/*
18. IMMUTABLE DATA
Given an array of user objects, write functions
that:
- Update one user's name.
- Add a new user.
- Remove a user by ID.

Return new arrays and objects rather than
mutating the original data.
*/

/*
19. NULL AND UNDEFINED HANDLING
Write a function that accepts a user object
and returns the user's city.

The user, address, or city property may be
missing or null. Use optional chaining and
nullish coalescing to provide a fallback.
*/

/*
20. ERROR HANDLING
Write an asynchronous function that fetches
user data from an API.

Use try/catch to handle network errors and
non-successful HTTP responses. Throw meaningful
Error objects and ensure errors are not silently
swallowed.
*/

/*
21. ASYNCHRONOUS RACE CONDITION
Create a search component that fetches results
whenever the user types into a search field.

Simulate requests that finish in a different order
than they were sent. Prevent an older response
from overwriting newer search results.

Use AbortController to cancel stale requests.
*/

/*
22. PREVENTING DUPLICATE SUBMISSIONS
Create a registration form that submits data
to an API.

Prevent users from accidentally submitting
the form multiple times while a request is
still processing. Display loading and error states.
*/

/*
23. MEMORY LEAK PREVENTION
Create a component that registers an event listener
when it mounts or initializes.

Ensure the listener is removed when the component
is destroyed or unmounted. Explain what could
happen if the listener is never cleaned up.
*/

/*
24. DEBUGGING AND STACK TRACES
Create a sequence of three nested functions where
the final function throws an error.

Use the stack trace to identify where the error
originated and how execution reached that point.
Then fix the problem.
*/

/*
25. QUICKSORT
Implement the quicksort algorithm to sort an
array of numbers in ascending order.

Choose a pivot, partition the array, and recursively
sort the partitions.

Test empty arrays, duplicate values, and
already-sorted arrays.
*/

/*
26. HTTP METHODS AND STATUS CODES
Create an Express router for a resource called
tasks.

Implement:
- GET /tasks
- GET /tasks/:id
- POST /tasks
- PATCH /tasks/:id
- DELETE /tasks/:id

Use appropriate HTTP status codes and JSON
responses. Validate incoming data and handle
missing resources.
*/

/*
27. REST API ERROR HANDLING
Create an Express route that retrieves a user
by ID from a database.

Handle invalid IDs, missing users, database
failures, and unexpected errors.

Use a centralized error-handling middleware
rather than repeating error responses in every route.
*/

/*
28. INNER JOIN VS. LEFT JOIN

Create two tables:
- users (id, name, email)
- orders (id, user_id, total)

Insert sample data, including a user who has
never placed an order.

Write queries using INNER JOIN and LEFT JOIN
to retrieve users and their orders.

Compare which records each query returns.
*/

/*
29. AGGREGATE FUNCTIONS AND GROUP BY

Using the users and orders tables, write a query
that returns each user's:
- Name
- Number of orders
- Total amount spent
- Average order value

Use COUNT(), SUM(), AVG(), and GROUP BY.

Then use HAVING to return only users whose
total spending exceeds a specified amount.
*/

/*
30. SQL INJECTION PREVENTION

Create a backend function that searches for a
user by email using a SQL database.

Implement the query using parameterized inputs
rather than string concatenation.

Test the function with ordinary input and
malicious-looking input to verify that user
input is treated as data, not executable SQL.
*/
