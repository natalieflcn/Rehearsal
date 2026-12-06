// 1. Given const arr = [10, 20, 30, 40, 50], use slice to get: [30, 40, 50], [20, 30], the last two elements, and a shallow copy. Confirm arr is unchanged after each.

// 2. Use slice(-1) to get the last element. Look at what it returns (an array or the element?), then get the actual element with at(-1).

// 3. Use splice to remove the last element, then to remove two elements starting at index 1, then to insert "x" at index 2 without removing anything. Log arr after each to see the mutation.

// 4. Explain in a comment why slice is called non-destructive and splice destructive. Which would you use inside a React state update, and why?

// 5. Combine [1, 2], [3, 4], and [5, 6] into one array with concat. Then do it again with the spread operator.

// 6. Turn ["Hello", "world", "from", "JS"] into the string "Hello world from JS" with join. Then produce "Hello-world-from-JS".

// 7. Reverse [1, 2, 3, 4] with reverse, and observe that the original changes. Then reverse it without mutating the original, once using slice().reverse() and once using toReversed().

// 8. Write a function last(arr) that returns the last element using at. Test it on an empty array.

// 9. Use forEach to log each element of ["a", "b", "c"] as "0: a", "1: b", "2: c" (use the index parameter).

// 10. Use forEach to compute the sum of an array of numbers by updating an outer variable. Then try to break out of the loop early and note what happens. Rewrite using for...of so you can break.

// 11. Create a Map with three entries and a Set with three values. Use forEach on each and log the arguments the callback receives. What’s different about the Set’s arguments?

// 12. Given const nums = [1, 2, 3, 4, 5, 6], use map to double each value, then filter to keep only evens, then reduce to sum them.

// 13. Given an array of product objects { name, price, inStock }, use map to produce an array of just the names. Use filter to get only the in-stock products.

// 14. Write reduce to find the maximum value in [3, 9, 2, 7] (don’t use Math.max).

// 15. Use reduce to count word frequencies in ["apple", "banana", "apple", "cherry", "banana", "apple"]. Expected: { apple: 3, banana: 2, cherry: 1 }.

// 16. Use reduce to turn an array of { id, name } objects into an object keyed by id.

// 17. Call map on an array while using all three callback parameters (element, index, array). Log what the third one is.

// 18. Why does [1, 2, 3].forEach(n => n * 2) return undefined, while map returns a new array? Write your answer as a comment, then demonstrate it.

// 19. Given an array of order objects { id, total, status }, chain filter (status is "paid"), map (extract totals), and reduce (sum) to get total revenue in a single expression.

// 20. Take a chain from #19 and debug it by inserting console.log calls (or a .map(x => { console.log(x); return x; }) step) between each link.

// 21. Write a chain that includes a destructive method (like reverse or sort) on the original array. Observe the side effect, then fix it using a non-destructive alternative.

// 22. Given an array of users { id, name, role }, use find to get the user with id === 3. What does it return if no match exists?

// 23. Use findIndex to get the position of the first negative number in [4, 8, -2, 5, -9]. What does it return if there’s no match?

// 24. Use findLast to get the last user with role === "admin".

// 25. Explain in a comment when you’d use find versus filter. Show an example where using filter(...)[0] is wasteful.

// 26. Check whether ["red", "green", "blue"] includes "green" and "yellow". Try includes on an array of objects and explain why it fails for object literals.

// 27. Given an array of ages, use some to check if anyone is under 18, and every to check if everyone is 18 or older.

// 28. Write validateForm(fields) that takes an array of { name, value } objects and returns true only if every field has a non-empty value. Then write hasErrors(fields) using some.

// 29. What do some and every return on an empty array? Test it and explain the result.

// 30. Flatten [1, [2, 3], [4, [5, 6]]] one level, then two levels, then completely using Infinity.

// 31. iven accounts = [{ owner: "A", movements: [100, -50] }, { owner: "B", movements: [200, -30, 10] }], get a single array of all movements with flatMap. Then total them with reduce.

// 32. Rewrite #31 using map followed by flat, and confirm it gives the same result.

// 33. Sort ["banana", "apple", "cherry"] alphabetically. Then sort [10, 9, 1, 100, 25] with no comparator and explain the odd result.

// 34. Sort that numeric array ascending and descending using a comparator.

// 35. Sort an array of product objects by price (ascending), then by name alphabetically using localeCompare.

// 36. Sort a copy of an array using toSorted() and prove the original isn’t changed.

// 37. Given const movements = [200, -100, 340, -300, -20, 50], use Object.groupBy to group into "deposits" and "withdrawals".

// 38. Given an array of people { name, city }, use Object.groupBy to group them by city.

// 39. Create an array of 7 zeros using new Array(7).fill(0). Then fill only indices 2 to 4 with 1.

// 40. Use Array.from({ length: 5 }, (_, i) => i + 1) to create [1, 2, 3, 4, 5]. Then generate an array of 10 random dice rolls.

// 41. In the browser, select all <p> tags with querySelectorAll, convert the result to a real array with Array.from, and use map to get their text content.

// 42. Given const arr = [1, 2, 3], use with(1, 2000) to produce [1, 2000, 3] while leaving arr unchanged.

// 43. Use toSpliced to remove an element and then to insert one, without mutating the original.

// 44. Write a function removeItem(list, index) that returns a new array with that item removed, without mutating the input. Do it once with toSpliced and once with filter.

// 45. Write updateUser(users, id, changes) that returns a new array where the matching user has the changes applied (map plus spread). This pattern shows up constantly in React state.

// 46. Given an array of { name, price } objects, build an HTML string for each as a <li> and insert them into a <ul> using insertAdjacentHTML("beforeend", html). Try the "afterbegin" position too.

// Try these without looking anything up, and explain your approach out loud as if to an interviewer.

// 47. Write removeDuplicates(arr) using filter and indexOf (and then with Set).

// 48. Write chunk(arr, size) so chunk([1,2,3,4,5], 2) returns [[1,2],[3,4],[5]].

// 49. Write flatten(arr) that recursively flattens any depth without using flat.

// 50. Write groupBy(arr, keyFn) yourself using reduce, without Object.groupBy.

// 51. Write second Largest(arr) that returns the second largest number in an array.

// 52. Implement your own versions of map, filter, and reduce as standalone functions (myMap(arr, cb), etc.).

// 53. Given ["listen", "silent", "enlist", "google"], write code that groups anagrams together.
// 54. Given an array of transactions, return the top 3 customers by total spend (reduce, Object.entries, sort, slice, map).

// 54. Mini project: Bank account analytics. Create an array of account objects with owner, movements, and interestRate. Using only array methods, produce:
// - Each account’s balance
// - All deposits and withdrawals across all accounts (flatMap + filter)
// - The largest single withdrawal and who made it
// - Whether any account has a balance over 5,000 (some) and whether all have positive balances (every)
// - Accounts sorted by balance descending, without mutating the original array
// - Movements grouped as deposits and withdrawals per account
// - A rendered HTML list of the results inserted into the page
