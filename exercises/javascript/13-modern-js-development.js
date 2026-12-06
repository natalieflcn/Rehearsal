// JavaScript practice: modules, tooling and functional programming (20 exercises)
// ------------------------------------------------------------
// Some exercises ask you to create your own files and folders
// (modules only make sense across files). Make a practice folder
// for those, e.g. ~/js-practice/modules. The other exercises have
// an empty function right here to fill in.
//
// To use ES modules in Node, either name files .mjs, or add
// "type": "module" to package.json (exercise 9 does this).
// ------------------------------------------------------------


// ============================================================
// PART 1: MODULES
// ============================================================

// ------------------------------------------------------------
// 1. Named exports, renaming and namespace imports
// ------------------------------------------------------------
// Create shoppingCart.js that exports:
//   - `cart` (an array)
//   - `addToCart(product, quantity)`: pushes { product, quantity }
//     and logs it
//   - `totalPrice` and `totalQuantity`, exported together in ONE
//     export statement at the bottom, with totalQuantity
//     exported under the name `tq`
//
// In main.js, import it three different ways:
//   a) import { addToCart, totalPrice as price, tq } from "./shoppingCart.js";
//   b) import * as ShoppingCart from "./shoppingCart.js";
//   c) try importing something that ISN'T exported. What error
//      do you get, and WHEN (before or after any code runs)?
//
// Then add one item and log `cart` from main.js.


// ------------------------------------------------------------
// 2. Default vs named exports
// ------------------------------------------------------------
// Create formatCurrency.js:
//   - DEFAULT export: a function formatCurrency(amount) that
//     returns a "$1,234.50" style string (Intl.NumberFormat)
//   - NAMED export: `CURRENCY = "USD"`
//
// In main.js:
//   a) import both in a SINGLE line
//   b) import the default under a different name, like
//      `money`. Why doesn't a default import need `as`?
//
// Interview follow-up: some teams ban default exports. What
// problems do they cause with renaming, auto-imports and
// refactoring?


// ------------------------------------------------------------
// 3. Live bindings
// ------------------------------------------------------------
// Create counter.js:
//   export let count = 0;
//   export function increment() { count++; }
//
// In main.js:
//   a) log count, call increment() twice, then log count again.
//      What do you get, and what does that tell you about imports
//      (copy or reference)?
//   b) try `count = 10;` in main.js. What happens, and why?
//   c) Bonus: rebuild it with CommonJS (exercise 7) and run the
//      same steps. Is the result different?


// ------------------------------------------------------------
// 4. Module scope, strict mode and execution order
// ------------------------------------------------------------
// a) In a module, log `this` at the top level, and use a
//    variable you never declared (`oops = 5`). Then do the same
//    in a classic <script> or a plain CommonJS file. Explain
//    the differences.
//
// b) Add console.log("Loading shoppingCart") at the top of
//    shoppingCart.js. In main.js, put console.log("main start")
//    ABOVE the import line. Predict the order of the logs, then
//    run it. Why does "Loading shoppingCart" print first?
//
// c) Can you put an import inside an if block? What do you use
//    if you only need a module sometimes?
//    (Look up dynamic import().)


// ------------------------------------------------------------
// 5. Top-level await
// ------------------------------------------------------------
// Create config.js. It uses TOP-LEVEL await to fetch
//   https://jsonplaceholder.typicode.com/users/1
// and exports `currentUser`.
//
// In main.js, log "main start", then import currentUser and log
// its name.
//   a) What does main.js do while config.js is waiting?
//   b) Wrap the fetch in a 3-second wait first. What happens to
//      EVERY module that imports config.js?
//   c) When is top-level await a good idea, and when is it a
//      bad one?


// ------------------------------------------------------------
// 6. The module pattern (before ES6)
// ------------------------------------------------------------
// Before ES modules existed, developers used an IIFE plus a
// closure. Write ShoppingCartModule in that style:
//   - `cart` and `shippingCost` are PRIVATE
//   - the returned public API has addToCart(product, qty),
//     getCart() (which returns a copy) and getTotalItems()
//
//   ShoppingCartModule.addToCart("pizza", 2);
//   ShoppingCartModule.getTotalItems();  // 2
//   ShoppingCartModule.shippingCost;     // undefined
//
// Why is the cart still there after the IIFE has finished
// running? (Name the concept.)
const ShoppingCartModule = undefined; // TODO: replace with an IIFE


// ------------------------------------------------------------
// 7. CommonJS vs ES modules
// ------------------------------------------------------------
// Rewrite shoppingCart.js and main.js from exercise 1 as
// CommonJS (require and module.exports), as .cjs files.
//
// Then write a short comparison (as comments) covering:
//   - syntax: require/module.exports vs import/export
//   - loading: synchronous vs asynchronous, and where each
//     can appear
//   - live bindings vs copied values (see exercise 3)
//   - which one an Express backend usually uses, and which one
//     React/Vite projects use
//   - how to switch a Node project to ES modules
//     ("type": "module")


// ============================================================
// PART 2: TERMINAL, NPM AND BUILD TOOLS
// ============================================================

// ------------------------------------------------------------
// 8. Terminal practice
// ------------------------------------------------------------
// Using ONLY terminal commands (and no file explorer), build
// this structure, and write down every command you used:
//
//   budget-app/
//   ├── index.html
//   ├── src/
//   │   ├── main.js
//   │   └── modules/
//   │       ├── budget.js
//   │       └── format.js
//   └── notes.txt
//
// Then:
//   a) move notes.txt into src/ (mv), then rename it to todo.txt
//   b) go into src/modules, then back up two levels with ONE command
//   c) list everything, including hidden files (ls -a / ls -la)
//   d) delete todo.txt, then make an empty folder and delete it
//      with rmdir
//   e) what does `rm -rf` do, and why should you be careful with it?
//
// (Note: the "move" command is mv, not my.)


// ------------------------------------------------------------
// 9. npm and package.json
// ------------------------------------------------------------
// Inside budget-app:
//   a) run npm init -y and read through every field of the
//      package.json it creates
//   b) add "type": "module"
//   c) install lodash-es as a dependency and nodemon as a
//      devDependency. Where does each one appear in package.json?
//   d) add scripts: "start": "node src/main.js" and
//      "dev": "nodemon src/main.js", and run both with npm run
//   e) in main.js, import cloneDeep from lodash-es. Deep-clone a
//      nested object, change the clone's nested property, and
//      show that the original didn't change. Then do the same
//      with spread and show that it DID change.
//
// Interview follow-ups:
//   - What do "^4.17.21" and "~4.17.21" mean in package.json?
//   - What's package-lock.json for? Should you commit it?
//   - Why is node_modules in .gitignore? How does a teammate get
//     those packages back? (npm install vs npm ci)
//   - dependencies vs devDependencies: name two packages that go
//     in each for a React + Express app.


// ------------------------------------------------------------
// 10. Bundling with Parcel (or Vite)
// ------------------------------------------------------------
// a) In budget-app, install Parcel as a devDependency and add:
//      "dev": "parcel index.html",
//      "build": "parcel build index.html"
//    Load src/main.js from index.html with <script type="module">.
// b) Run the dev server. Change some text that main.js renders,
//    save, and see Hot Module Replacement update the page.
// c) Run npm run build and open the dist/ folder. Compare the
//    output JS with your source code. What changed?
// d) Import ONLY one function from lodash-es, build again, and
//    check the bundle size. Then import the whole library
//    (import _ from "lodash") and compare.
//    What's the name for removing unused code?
//
// Interview follow-up: explain the build process in your own
// words. Why don't we send the browser 40 separate module files
// in production?
//
// (Vite is what most React projects use today. If you have time,
// do the same thing with npm create vite@latest.)


// ------------------------------------------------------------
// 11. Transpiling vs polyfilling
// ------------------------------------------------------------
// a) Sort each of these into "SYNTAX (Babel can transpile it)"
//    or "FEATURE (needs a polyfill)":
//      arrow functions, Promise, class, optional chaining ?.,
//      Array.prototype.at, async/await, Object.fromEntries,
//      spread ..., String.prototype.replaceAll, ?? operator
//
// b) Write a polyfill for Array.prototype.at(index). It should:
//      - only be added if the browser doesn't already have it
//      - support negative indexes: [1, 2, 3].at(-1) → 3
//      - return undefined when the index is out of range
//    (Writing to a built-in prototype is OK for a polyfill. Why
//    is it a bad idea anywhere else?)
//
// c) What does the "browserslist" field in package.json control?
function polyfillAt() {}


// ============================================================
// PART 3: FUNCTIONAL PROGRAMMING
// ============================================================

// ------------------------------------------------------------
// 12. Imperative vs declarative
// ------------------------------------------------------------
// Rewrite this declaratively with filter, map and reduce, with
// no loops and no `let`:
//
//   const expenses = [
//     { description: "Pizza 🍕", value: -45, user: "jonas" },
//     { description: "Salary 👔", value: 3000, user: "ana" },
//     { description: "Rent 🏠", value: -900, user: "ana" },
//     { description: "Going to movies 🍿", value: -12, user: "ana" },
//   ];
//
//   function anaSpendingReport(expenses) {
//     let total = 0;
//     const descriptions = [];
//     for (let i = 0; i < expenses.length; i++) {
//       if (expenses[i].user === "ana" && expenses[i].value < 0) {
//         total += Math.abs(expenses[i].value);
//         descriptions.push(expenses[i].description.toUpperCase());
//       }
//     }
//     return { total, descriptions };
//   }
//
// Expected: { total: 912, descriptions: ["RENT 🏠", "GOING TO MOVIES 🍿"] }
function anaSpendingReport(expenses) {}


// ------------------------------------------------------------
// 13. Pure or impure?
// ------------------------------------------------------------
// For each function, decide whether it's pure. If it isn't,
// name the side effect or the outside dependency, and write a
// pure version.
//
//   let taxRate = 0.115;
//   function addTax(price) { return price * (1 + taxRate); }
//
//   function addItem(cart, item) { cart.push(item); return cart; }
//
//   function greet(name) { console.log(`Hi ${name}`); }
//
//   function double(n) { return n * 2; }
//
//   function getAge(birthYear) { return new Date().getFullYear() - birthYear; }
//
//   function sortScores(scores) { return scores.sort((a, b) => b - a); }  // 👀
//
// Interview follow-up: a real app needs side effects (APIs, the
// DOM, the database). Where do they belong, if not in your pure
// functions?


// ------------------------------------------------------------
// 14. Immutability and Object.freeze
// ------------------------------------------------------------
//   const budget = Object.freeze([
//     { value: 250, description: "Sold old TV 📺", user: "jonas" },
//     { value: -45, description: "Groceries 🥑", user: "jonas" },
//   ]);
//   const spendingLimits = Object.freeze({ jonas: 1500, ana: 100 });
//
// a) Try budget.push(...) and budget[0].value = 9999. Which one
//    fails, and why does the other one still work? (Object.freeze
//    is SHALLOW.)
//
// b) Write a PURE addExpense(state, limits, value, description,
//    user = "jonas"). It returns a NEW array with the expense
//    added (as a negative value) ONLY if it's within the user's
//    limit. Otherwise it returns the original state unchanged.
//    Lowercase the user name.
//
//   const newBudget = addExpense(budget, spendingLimits, 10, "Pizza 🍕");
//   budget.length;     // 2 (untouched)
//   newBudget.length;  // 3
//
// c) Write a pure checkExpenses(state, limits) that returns a NEW
//    array where every expense over its user's limit gets
//    flag: "limit". Don't change any of the original objects.
function addExpense(state, limits, value, description, user = "jonas") {}
function checkExpenses(state, limits) {}


// ------------------------------------------------------------
// 15. Currying
// ------------------------------------------------------------
// a) Write a curried add(a)(b)(c).
//      add(1)(2)(3)  // 6
//
// b) Something practical: write createLogger(level), which
//    returns a function (message) => `[LEVEL] message`.
//      const logError = createLogger("error");
//      logError("DB connection failed");  // "[ERROR] DB connection failed"
//
// c) Write a curried hasRole(role)(user) and use it with filter:
//      users.filter(hasRole("admin"))
//
// d) Bonus: write a general curry(fn) that turns any
//    fixed-argument function into a curried one, so that
//    curry((a, b, c) => a + b + c)(1)(2)(3) returns 6.
function add(a) {}
function createLogger(level) {}
function hasRole(role) {}
function curry(fn) {}


// ------------------------------------------------------------
// 16. Composition
// ------------------------------------------------------------
// a) Write pipe(...fns). It returns a function that sends a value
//    through every fn from LEFT to RIGHT (hint: reduce).
//
// b) Use it to build slugify out of small pure functions
//    (trim, toLowerCase, replace spaces with "-", remove any
//    character that isn't a-z, 0-9 or -):
//      slugify("  Hello World! JS 2026  ")  // "hello-world-js-2026"
//
// c) Write compose(...fns), which works RIGHT to LEFT. When would
//    you pick one over the other?
function pipe(...fns) {}
function compose(...fns) {}
const slugify = undefined; // TODO: build it with pipe


// ============================================================
// PART 4: INTERVIEW FUNDAMENTALS
// ============================================================

// ------------------------------------------------------------
// 17. Closures
// ------------------------------------------------------------
// a) makeCounter(start = 0) returns { increment, decrement, value }.
//    The count must be impossible to change from outside except
//    through those functions. Two counters must not share a count.
//
// b) once(fn) returns a function that runs fn only the FIRST
//    time, and returns that same result on every later call.
//      const init = once(() => { console.log("Init!"); return 42; });
//      init(); init();  // logs "Init!" once, returns 42 both times
//
// c) memoize(fn) caches results by argument, so a slow function
//    only does its work once for each input. Show the speedup
//    with console.time.
//
// Interview follow-up: explain a closure in one sentence, then
// give a real example from React or Express.
function makeCounter(start = 0) {}
function once(fn) {}
function memoize(fn) {}


// ------------------------------------------------------------
// 18. The classic closure bug
// ------------------------------------------------------------
// Predict the output, then run it:
//
//   for (var i = 1; i <= 3; i++) {
//     setTimeout(() => console.log(i), i * 100);
//   }
//
// a) Why does it log 4, 4, 4?
// b) Fix it by changing ONE word.
// c) Fix it WITHOUT changing var, using a closure (an IIFE or a
//    helper function).
// d) Explain why the one-word fix works: what does each loop
//    iteration get?


// ------------------------------------------------------------
// 19. var, let and const
// ------------------------------------------------------------
// Predict each result (a value or an error), then check:
//
//   console.log(a);  var a = 1;
//   console.log(b);  let b = 2;
//
//   if (true) { var c = 3; let d = 4; }
//   console.log(c);
//   console.log(d);
//
//   const user = { name: "Ana" };
//   user.name = "Leo";       // ?
//   user = { name: "Mia" };  // ?
//
//   function test() { e = 5; }  test();  console.log(e);  // in a script? in a module?
//
// Then explain hoisting, the temporal dead zone, and block vs
// function scope. What's your rule for choosing between const,
// let and var?


// ------------------------------------------------------------
// 20. Capstone: refactor into modules and pure functions
// ------------------------------------------------------------
// Here's some messy, impure "spaghetti" code. In budget-app/,
// refactor it so that:
//   - src/modules/budget.js has ONLY pure functions (use your
//     addExpense and checkExpenses from exercise 14)
//   - src/modules/format.js has a default export that formats
//     money
//   - src/main.js is the ONLY file with side effects (it builds
//     the state and logs the report)
//   - nothing is ever mutated: every step returns new data
//   - imports use named exports, except for the formatter
//
//   var budget = [
//     { value: 250, description: "Sold old TV 📺", user: "jonas" },
//     { value: -45, description: "Groceries 🥑", user: "jonas" },
//     { value: -1100, description: "Going to Bali 🌴", user: "jonas" },
//     { value: -20, description: "Candy 🍭", user: "ana" },
//   ];
//   var limits = { jonas: 1500, ana: 100 };
//
//   var add = function (value, description, user) {
//     if (!user) user = "jonas";
//     user = user.toLowerCase();
//     var lim;
//     if (limits[user]) lim = limits[user]; else lim = 0;
//     if (value <= lim) budget.push({ value: -value, description: description, user: user });
//   };
//   add(10, "Pizza 🍕");
//   add(100, "Movies 🍿", "Ana");
//   add(200, "Stuff", "Jay");
//
//   var check = function () {
//     for (var el of budget) {
//       var lim = limits[el.user] || 0;
//       if (el.value < -lim) el.flag = "limit";
//     }
//   };
//   check();
//
//   var logBig = function (bigLimit) {
//     var output = "";
//     for (var el of budget) if (el.value <= -bigLimit) output += el.description.slice(-2) + " / ";
//     output = output.slice(0, -2);
//     console.log(output);
//   };
//   logBig(100);
//
// When you're done, run it with npm start AND bundle it with
// npm run build. Then explain to an imaginary interviewer what
// you changed and why.