// JavaScript practice: destructuring, spread/rest, operators, Sets and Maps (20 exercises)
// ------------------------------------------------------------
// Each exercise has a prompt, examples, and an empty function to fill in.
// Try your answers with console.log or by running:
//   node destructuring-operators-collections-exercises.js
// (The Set methods in exercise 18 need Node 22 or newer.)
// ------------------------------------------------------------

// ============================================================
// 1. Warm-up: predict the output
// ------------------------------------------------------------
// Before you run anything, write down what each line logs. Then
// run them and explain any you got wrong, out loud, the way you
// would to an interviewer.
// ============================================================
// console.log(0 || "default");
// console.log(0 ?? "default");
// console.log("" || null || "last");
// console.log("hi" && 0 && "never");
// console.log("a" && "b" && "c");
// console.log(null ?? undefined ?? 0 ?? "x");
// console.log([..."Ana"]);
// const [a, , b = 10, ...rest] = [1, 2, undefined, 4, 5];
// console.log(a, b, rest);
// const { x = 1, y: why = 2 } = { x: null, y: undefined };
// console.log(x, why);
// console.log(Math.max(...[3, 9, 4]));
// console.log({ ...{ a: 1, b: 2 }, ...{ b: 3 } });

// ============================================================
// 2. Array destructuring: skipping and swapping
// ------------------------------------------------------------
// a) Write firstAndThird(arr). It returns [first, third] using
//    destructuring with a skipped element, and no indexes.
//      firstAndThird(["pizza", "pasta", "salad"])  // ["pizza", "salad"]
//
// b) Write swapEnds(arr). It returns a NEW array with the first
//    and last elements swapped, using [a, b] = [b, a].
//      swapEnds([1, 2, 3, 4])  // [4, 2, 3, 1]
// ============================================================
function firstAndThird(arr) {}
function swapEnds(arr) {}

// ============================================================
// 3. Destructuring a function's return value
// ------------------------------------------------------------
// Write minMax(numbers). It returns [min, max]. Then destructure
// the result into two variables in one line.
//
//   const [low, high] = minMax([7, 2, 9, 4]);
//   console.log(low, high);  // 2 9
//
// Interview follow-up: where have you seen this pattern before?
// (Hint: React's useState.)
// ============================================================
function minMax(numbers) {}

// ============================================================
// 4. Nested arrays and default values
// ------------------------------------------------------------
// Write parseVersion(versionString). It splits a version like
// "2.5.1" and returns { major, minor, patch } as numbers. Any
// missing part defaults to 0. Use array destructuring with
// default values.
//
//   parseVersion("2.5.1")  // { major: 2, minor: 5, patch: 1 }
//   parseVersion("3")      // { major: 3, minor: 0, patch: 0 }
//
// Bonus: destructure const data = ["Ana", ["JavaScript", "SQL"]]
// into name, skill1 and skill2 in a single line.
// ============================================================
function parseVersion(versionString) {}

// ============================================================
// 5. Object destructuring: renaming, defaults and nesting
// ------------------------------------------------------------
// An API sends back users like this:
//   {
//     id: 7,
//     full_name: "Ana Diaz",
//     contact: { email: "ana@mail.com", address: { city: "San Juan" } },
//   }
//
// Write describeUser(apiUser). It returns a string such as:
//   "Ana Diaz (member) lives in San Juan — ana@mail.com"
//
// Rules:
//   - rename full_name to fullName while you destructure it
//   - role defaults to "member" when it's missing
//   - destructure city and email from the nested objects
// ============================================================
function describeUser(apiUser) {}

// ============================================================
// 6. Destructuring function parameters
// ------------------------------------------------------------
// Write createButton(options). It destructures its options right
// in the parameter list, with these defaults:
//   label = "Submit", color = "blue", size = "md", disabled = false
// It returns an HTML string.
//
//   createButton({ label: "Save", disabled: true })
//   // '<button class="btn btn-blue btn-md" disabled>Save</button>'
//   createButton()
//   // '<button class="btn btn-blue btn-md">Submit</button>'
//
// Hint: calling createButton() with no arguments must not crash.
//
// Interview follow-up: why is an options object better than
// createButton(label, color, size, disabled)?
// ============================================================
function createButton(options) {}

// ============================================================
// 7. Spread for immutable updates
// ------------------------------------------------------------
// Write these without changing the original array or object:
//   - addItem(cart, item): returns a new cart with the item at the end
//   - removeItem(cart, index): returns a new cart without that index
//   - updateUser(user, changes): returns a new user with the
//     changes merged in
//
//   const cart = ["apple"];
//   const newCart = addItem(cart, "bread");
//   console.log(cart, newCart);  // ["apple"] ["apple", "bread"]
//
// Interview follow-up: React state works this way. Why does
// React need a new array or object instead of a changed one?
// ============================================================
function addItem(cart, item) {}
function removeItem(cart, index) {}
function updateUser(user, changes) {}

// ============================================================
// 8. The shallow-copy trap  (debugging)
// ------------------------------------------------------------
// This function is supposed to return an updated copy, but it
// also changes the original user. Find out why, then fix it so
// the original stays the same.
//
//   function moveUser(user, newCity) {
//     const copy = { ...user };
//     copy.address.city = newCity;
//     return copy;
//   }
//
//   const ana = { name: "Ana", address: { city: "Ponce", zip: "00716" } };
//   const moved = moveUser(ana, "San Juan");
//   console.log(ana.address.city);  // should still be "Ponce"
// ============================================================
function moveUser(user, newCity) {}

// ============================================================
// 9. Rest parameters
// ------------------------------------------------------------
// a) Write sum(...numbers). It adds up any number of arguments.
//      sum(1, 2, 3)     // 6
//      sum()            // 0
//      sum(...[5, 5])   // 10 (spread going in, rest coming out)
//
// b) Write orderPizza(mainIngredient, ...otherIngredients). It
//    returns a string like:
//      orderPizza("mushrooms", "onion", "olives")
//      // "Pizza with mushrooms, plus: onion, olives"
//      orderPizza("cheese")
//      // "Pizza with cheese"
// ============================================================
function sum(...numbers) {}
function orderPizza(mainIngredient, ...otherIngredients) {}

// ============================================================
// 10. Object rest: removing sensitive fields
// ------------------------------------------------------------
// Before you send a user to the frontend, you have to remove the
// private fields. Write toPublicUser(user). It returns a copy
// WITHOUT password and ssn, using object rest in a single line,
// and without delete or changing the original.
//
//   toPublicUser({ id: 1, name: "Ana", password: "123", ssn: "xxx" })
//   // { id: 1, name: "Ana" }
//
// This comes up all the time in backend code (Express/Node APIs).
// ============================================================
function toPublicUser(user) {}

// ============================================================
// 11. Short-circuiting: || vs ??
// ------------------------------------------------------------
// a) getDisplayName(user): returns the nickname, or the name if
//    there's no nickname, or "Anonymous" if there's neither.
//    Use || and no if statements.
//      getDisplayName({ nickname: "", name: "Ana" })  // "Ana"
//      getDisplayName({})                              // "Anonymous"
//
// b) getGuestCount(reservation): returns reservation.guests, or 10
//    when guests is missing. 0 is a VALID guest count.
//      getGuestCount({ guests: 0 })  // 0   (|| would get this wrong!)
//      getGuestCount({})             // 10
//
// c) Rewrite this with && and no if:
//      if (user.isAdmin) showAdminPanel();
// ============================================================
function getDisplayName(user) {}
function getGuestCount(reservation) {}

// ============================================================
// 12. Logical assignment operators
// ------------------------------------------------------------
// Write prepareSettings(settings). It changes the object in place:
//   - theme: set it to "light" only if it's null or undefined (??=)
//   - username: set it to "guest" if it's any falsy value (||=)
//   - apiKey: if it exists, replace it with "****" (&&=)
//   Return the same object.
//
//   prepareSettings({ theme: null, username: "", apiKey: "abc123" })
//   // { theme: "light", username: "guest", apiKey: "****" }
//   prepareSettings({ theme: "dark", username: "ana" })
//   // { theme: "dark", username: "ana", apiKey: undefined }
// ============================================================
function prepareSettings(settings) {}

// ============================================================
// 13. Optional chaining
// ------------------------------------------------------------
// The data might be incomplete. Use ?. (with ?? for fallbacks) so
// none of these can throw:
//   - getCity(user): returns user.address.city, or "Unknown"
//   - getFirstOrderTotal(user): returns user.orders[0].total, or 0
//   - greet(user): calls user.sayHi() if that method exists,
//     otherwise returns "No greeting"
//
//   getCity({ name: "Leo" })                      // "Unknown"
//   getFirstOrderTotal({ orders: [] })            // 0
//   greet({ sayHi() { return "Hi!"; } })          // "Hi!"
//   greet({})                                     // "No greeting"
//   getCity(null)                                 // "Unknown"
// ============================================================
function getCity(user) {}
function getFirstOrderTotal(user) {}
function greet(user) {}

// ============================================================
// 14. for...of with entries()
// ------------------------------------------------------------
// Write numberedList(items). It returns one string with each item
// on its own numbered line (starting at 1). Use a for...of loop
// over items.entries() and destructure [index, item].
//
//   numberedList(["Focaccia", "Bruschetta", "Garlic Bread"])
//   // "1. Focaccia\n2. Bruschetta\n3. Garlic Bread"
// ============================================================
function numberedList(items) {}

// ============================================================
// 15. Looping over objects
// ------------------------------------------------------------
// Given:
//   const openingHours = {
//     thu: { open: 12, close: 22 },
//     fri: { open: 11, close: 23 },
//     sat: { open: 0, close: 24 },
//   };
//
// a) describeHours(openingHours): loop over Object.entries() and
//    destructure the key AND the nested { open, close } right in
//    the loop. Return an array like:
//      ["On thu we open at 12 and close at 22", ...]
//
// b) openDaysSummary(openingHours): use Object.keys() to return
//      "We are open 3 days: thu, fri, sat"
// ============================================================
function describeHours(openingHours) {}
function openDaysSummary(openingHours) {}

// ============================================================
// 16. Enhanced object literals (refactoring)
// ------------------------------------------------------------
// Rewrite makeProduct using shorthand properties, shorthand
// methods and a computed property key. It should return exactly
// the same object.
//
//   function makeProduct(name, price, category) {
//     const obj = {
//       name: name,
//       price: price,
//       getLabel: function () {
//         return this.name + " - $" + this.price;
//       },
//     };
//     obj["in_" + category] = true;
//     return obj;
//   }
//
//   makeProduct("Coffee", 4, "drinks")
//   // { name: "Coffee", price: 4, getLabel: [Function], in_drinks: true }
// ============================================================
function makeProduct(name, price, category) {}

// ============================================================
// 17. Sets: unique values
// ------------------------------------------------------------
// a) unique(arr): removes duplicates and keeps the original order.
//    Do it in one line.
//      unique(["pizza", "pasta", "pizza", "risotto", "pasta"])
//      // ["pizza", "pasta", "risotto"]
//
// b) countUniqueLetters(word): counts the different letters,
//    ignoring upper and lower case.
//      countUniqueLetters("Mississippi")  // 4
//
// c) hasDuplicates(arr): returns true if any value appears more
//    than once. (Hint: compare .size and .length.)
// ============================================================
function unique(arr) {}
function countUniqueLetters(word) {}
function hasDuplicates(arr) {}

// ============================================================
// 18. Set methods: comparing skills
// ------------------------------------------------------------
// Write compareSkills(mySkills, jobSkills). Both are arrays. It
// returns:
//   {
//     matching: [...],    // in both            (intersection)
//     missing: [...],     // job wants, I lack  (difference)
//     extra: [...],       // I have, job doesn't need
//     allSkills: [...],   // everything, no duplicates (union)
//     noOverlap: boolean, // nothing in common  (isDisjointFrom)
//   }
//
//   compareSkills(["JavaScript", "React", "SQL"],
//                 ["JavaScript", "Node", "SQL", "Docker"])
//   // matching: ["JavaScript", "SQL"], missing: ["Node", "Docker"],
//   // extra: ["React"], ...
//
// Interview follow-up: a.difference(b) and b.difference(a) give
// different results. What does symmetricDifference() return?
// (Note: your notes describe difference() as "unique elements in
// both sets", but that's actually symmetricDifference().)
// ============================================================
function compareSkills(mySkills, jobSkills) {}

// ============================================================
// 19. Maps: counting things
// ------------------------------------------------------------
// a) wordFrequency(text): returns a Map from each lowercased
//    word to how many times it appears.
//      wordFrequency("the cat and the hat")
//      // Map { "the" => 2, "cat" => 1, "and" => 1, "hat" => 1 }
//
// b) topWords(freqMap, n): returns the n most common words as
//    [word, count] pairs, highest first.
//    (Hint: [...map] turns a Map into an array.)
//      topWords(wordFrequency("a b a c a b"), 2)  // [["a", 3], ["b", 2]]
//
// Interview follow-up: give two reasons to use a Map instead of a
// plain object here, and one reason to use an object instead.
// ============================================================
function wordFrequency(text) {}
function topWords(freqMap, n) {}

// ============================================================
// 20. Capstone: working with JSON from an API
// ------------------------------------------------------------
// This JSON string is what a fetch() call might give you:
//
//   const ordersJson = `[
//     { "id": 1, "customer": { "name": "Ana" }, "items": ["taco", "soda"], "total": 12.5 },
//     { "id": 2, "customer": { "name": "Leo" }, "items": ["burrito"], "total": 9 },
//     { "id": 3, "customer": null, "items": ["taco", "taco"], "total": 7 },
//     { "id": 4, "customer": { "name": "Ana" }, "items": ["soda"] }
//   ]`;
//
// Write summarizeOrders(json). It parses the string and returns:
//   {
//     totalRevenue: 28.5,                         // a missing total counts as 0
//     uniqueItems: ["taco", "soda", "burrito"],   // use a Set
//     spendByCustomer: Map { "Ana" => 12.5, "Leo" => 9, "Guest" => 7 },
//     biggestSpender: "Ana",
//   }
//
// Use what you practiced above: destructuring in the loop
// ({ customer, items, total = 0 }), optional chaining and ?? for
// the missing customer, a Set for unique items, and a Map for
// spending.
// ============================================================
function summarizeOrders(json) {}
