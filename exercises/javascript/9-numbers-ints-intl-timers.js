// JavaScript practice: numbers, dates, Intl and timers (20 exercises)
// ------------------------------------------------------------
// Each exercise has a prompt, examples, and an empty function to fill in.
// Try your answers with console.log or by running: node numbers-dates-timers-exercises.js
// ------------------------------------------------------------

// ============================================================
// 1. Warm-up: predict the output
// ------------------------------------------------------------
// Before you run anything, write down what each line logs. Then
// run them and explain any you got wrong, out loud, the way you
// would to an interviewer.
// ============================================================
// console.log(0.1 + 0.2 === 0.3);
// console.log(Number.parseInt("30px", 10));
// console.log(Number("30px"));
// console.log(Number.parseFloat("  2.5rem"));
// console.log(+"  42  ");
// console.log(Math.trunc(-4.7), Math.floor(-4.7));
// console.log(typeof (2.7).toFixed(2));
// console.log(Number("1_000"));
// console.log(20n === 20, 20n == 20, 20n > 19);
// console.log(11n / 3n);
// console.log(typeof 10n);
// console.log(new Date(2026, 0, 31).getMonth());

// ============================================================
// 2. Floating-point money
// ------------------------------------------------------------
// Write addPrices(...prices). It returns the total, correct to
// 2 decimal places, as a NUMBER (not a string).
//
//   addPrices(0.1, 0.2)          // 0.3
//   addPrices(19.99, 5.01, 0.1)  // 25.1
//   addPrices()                  // 0
//
// Interview follow-up: why does 0.1 + 0.2 give
// 0.30000000000000004? How do real payment systems avoid this?
// ============================================================
function addPrices(...prices) {}

// ============================================================
// 3. Parsing strings into numbers
// ------------------------------------------------------------
// Write parseCssValue(value). It takes a CSS string and returns
// the number at the start of it, or null if there isn't one.
//
//   parseCssValue("30px")    // 30
//   parseCssValue("2.5rem")  // 2.5
//   parseCssValue(" 100% ")  // 100
//   parseCssValue("auto")    // null
//
// Hint: which parse function keeps the decimals?
// ============================================================
function parseCssValue(value) {}

// ============================================================
// 4. Validating numeric input
// ------------------------------------------------------------
// A shopping cart only accepts whole, positive quantities. Write
// isValidQuantity(value). It returns true only for real numbers
// that are integers and greater than 0.
//
//   isValidQuantity(3)         // true
//   isValidQuantity(2.5)       // false
//   isValidQuantity(0)         // false
//   isValidQuantity("3")       // false (strings aren't allowed)
//   isValidQuantity(NaN)       // false
//   isValidQuantity(Infinity)  // false
//
// Interview follow-up: why is Number.isFinite() usually a better
// check than Number.isNaN()? And how is the global isNaN()
// different from Number.isNaN()?
// ============================================================
function isValidQuantity(value) {}

// ============================================================
// 5. Random integers
// ------------------------------------------------------------
// Write randomInt(min, max). It returns a random whole number
// between min and max, INCLUDING both of them.
//
//   randomInt(1, 6)    // a dice roll: 1, 2, 3, 4, 5 or 6
//   randomInt(-3, 3)   // any whole number from -3 to 3
//
// Check yourself: call it 10,000 times and count how often each
// value comes up. Every value should appear, and about equally
// often.
// ============================================================
function randomInt(min, max) {}

// ============================================================
// 6. Rounding to decimal places
// ------------------------------------------------------------
// Write roundTo(num, decimals). It returns a NUMBER rounded to
// the given number of decimal places.
//
//   roundTo(3.14159, 2)  // 3.14
//   roundTo(2.5, 0)      // 3
//   roundTo(10, 2)       // 10
//
// Then, in one sentence each, explain how Math.round, Math.ceil,
// Math.floor and Math.trunc treat -2.5.
// ============================================================
function roundTo(num, decimals) {}

// ============================================================
// 7. The remainder operator: FizzBuzz
// ------------------------------------------------------------
// Write fizzBuzz(n). It returns an array covering 1 to n where:
//   - multiples of 3 become "Fizz"
//   - multiples of 5 become "Buzz"
//   - multiples of both become "FizzBuzz"
//   - every other number stays as a number
//
//   fizzBuzz(15)
//   // [1, 2, "Fizz", 4, "Buzz", "Fizz", 7, 8, "Fizz", "Buzz",
//   //  11, "Fizz", 13, 14, "FizzBuzz"]
//
// Bonus: write isEven(n) using %, and make sure it works for
// negative numbers too.
// ============================================================
function fizzBuzz(n) {}

// ============================================================
// 8. Math.max and Math.min with arrays
// ------------------------------------------------------------
// Write getStats(numbers). It returns { min, max, range }, where
// range is max - min. For an empty array, return null.
//
//   getStats([4, 12, -3, 7])  // { min: -3, max: 12, range: 15 }
//   getStats([])              // null
//
// Hint: Math.max(arr) doesn't work. Why not, and what's the fix?
// ============================================================
function getStats(numbers) {}

// ============================================================
// 9. Square roots: distance between two points
// ------------------------------------------------------------
// Write distance(p1, p2). It returns the straight-line distance
// between two points given as { x, y }, rounded to 2 decimal
// places (as a number).
//
//   distance({ x: 0, y: 0 }, { x: 3, y: 4 })   // 5
//   distance({ x: 1, y: 1 }, { x: 4, y: 5 })   // 5
//   distance({ x: 0, y: 0 }, { x: 1, y: 1 })   // 1.41
//
// Write it once with Math.sqrt and once with ** 0.5.
// ============================================================
function distance(p1, p2) {}

// ============================================================
// 10. BigInt: exact big numbers
// ------------------------------------------------------------
// Write bigFactorial(n). It returns n! as a BigInt that's exact
// even for large n.
//
//   bigFactorial(5)   // 120n
//   bigFactorial(25)  // 15511210043330985984000000n
//
// Then compare it with a regular-number version for n = 25.
// What's different, and why? (Look up Number.MAX_SAFE_INTEGER.)
// ============================================================
function bigFactorial(n) {}

// ============================================================
// 11. Mixing BigInt and regular numbers
// ------------------------------------------------------------
// A file-storage API sends some sizes as BigInt and some as
// regular numbers. Write totalBytes(sizes). It returns the total
// as a BigInt.
//
//   totalBytes([10n, 5, 2n])                   // 17n
//   totalBytes([9007199254740993n, 1])         // 9007199254740994n
//
// Hint: 10n + 5 throws a TypeError. Convert first.
// ============================================================
function totalBytes(sizes) {}

// ============================================================
// 12. Creating dates (watch out for zero-based months)
// ------------------------------------------------------------
// Users type months as 1–12, but JavaScript counts them 0–11.
// Write createDate(year, month, day), where month is 1–12, and
// have it return the correct Date.
//
//   createDate(2026, 12, 25).getMonth()  // 11
//   createDate(2026, 12, 25).getDate()   // 25
//
// Bonus: what does new Date(2026, 1, 30) give you, and why?
// ============================================================
function createDate(year, month, day) {}

// ============================================================
// 13. Day of the week
// ------------------------------------------------------------
// Write isWeekend(date). It returns true for Saturday or Sunday.
//
//   isWeekend(new Date(2026, 11, 5))  // true  (Saturday)
//   isWeekend(new Date(2026, 11, 7))  // false (Monday)
// ============================================================
function isWeekend(date) {}

// ============================================================
// 14. Days between two dates
// ------------------------------------------------------------
// Write daysBetween(date1, date2). It returns the number of whole
// days between two dates. The order of the arguments shouldn't
// matter.
//
//   daysBetween(new Date(2026, 11, 1), new Date(2026, 11, 25))  // 24
//   daysBetween(new Date(2026, 11, 25), new Date(2026, 11, 1))  // 24
//   daysBetween(new Date(2026, 0, 1), new Date(2027, 0, 1))     // 365
// ============================================================
function daysBetween(date1, date2) {}

// ============================================================
// 15. Relative dates ("2 days ago")
// ------------------------------------------------------------
// Write formatRelativeDate(date, now = new Date()). It returns:
//   - "Today" for 0 days ago
//   - "Yesterday" for 1 day ago
//   - "X days ago" for 2 to 7 days ago
//   - otherwise, the date formatted for "en-US" (e.g. "11/20/2026")
//
//   const now = new Date(2026, 11, 5);
//   formatRelativeDate(new Date(2026, 11, 5), now)   // "Today"
//   formatRelativeDate(new Date(2026, 11, 4), now)   // "Yesterday"
//   formatRelativeDate(new Date(2026, 11, 1), now)   // "4 days ago"
//   formatRelativeDate(new Date(2026, 10, 20), now)  // "11/20/2026"
//
// Hint: reuse daysBetween from exercise 14.
// ============================================================
function formatRelativeDate(date, now = new Date()) {}

// ============================================================
// 16. Formatting dates with Intl
// ------------------------------------------------------------
// Write formatLongDate(date, locale). It uses Intl.DateTimeFormat
// to show the weekday, the full month name, the day and the year.
//
//   const d = new Date(2026, 11, 5);
//   formatLongDate(d, "en-US")  // "Saturday, December 5, 2026"
//   formatLongDate(d, "es-PR")  // "sábado, 5 de diciembre de 2026"
//
// Bonus: get the user's locale from the browser (navigator.language)
// instead of hard-coding it.
// ============================================================
function formatLongDate(date, locale) {}

// ============================================================
// 17. Formatting currency with Intl
// ------------------------------------------------------------
// Write formatCurrency(amount, locale, currency) using
// Intl.NumberFormat.
//
//   formatCurrency(1234.5, "en-US", "USD")  // "$1,234.50"
//   formatCurrency(1234.5, "de-DE", "EUR")  // "1.234,50 €"
//   formatCurrency(1234.5, "ja-JP", "JPY")  // "￥1,235"
//
// Note: some locales put a non-breaking space before the symbol,
// so a plain === comparison with a normal space can fail.
//
// Interview follow-up: why is the locale separate from the
// currency? (Think about a US user looking at a price in euros.)
// ============================================================
function formatCurrency(amount, locale, currency) {}

// ============================================================
// 18. Formatting percentages and units with Intl
// ------------------------------------------------------------
// a) formatPercent(value, locale): shows the value as a
//    percentage with at most 1 decimal place.
//      formatPercent(0.256, "en-US")  // "25.6%"
//      formatPercent(0.5, "en-US")    // "50%"
//
// b) formatSpeed(mph, locale): shows a speed using the "unit"
//    style.
//      formatSpeed(88, "en-US")  // "88 mph"
//
// c) formatPlain(number, locale): shows a large number WITHOUT
//    grouping separators (hint: useGrouping).
//      formatPlain(1234567, "en-US")  // "1234567"
// ============================================================
function formatPercent(value, locale) {}
function formatSpeed(mph, locale) {}
function formatPlain(number, locale) {}

// ============================================================
// 19. setTimeout and clearTimeout: debounce
// ------------------------------------------------------------
// Write debounce(fn, delay). It returns a new function that waits
// until it HASN'T been called for `delay` ms, then calls fn once
// with the latest arguments. A search box uses this so it doesn't
// send a request on every keystroke.
//
//   const search = debounce((query) => console.log("Searching:", query), 300);
//   search("j");
//   search("ja");
//   search("jav");
//   // ~300ms later, only this is logged: Searching: jav
//
// Interview follow-up: why can't you just call setTimeout again?
// What does clearTimeout need from you?
// ============================================================
function debounce(fn, delay) {}

// ============================================================
// 20. setInterval: countdown timer (capstone)
// ------------------------------------------------------------
// Write startCountdown(seconds, onTick, onDone):
//   - call onTick right away with the time as "MM:SS", then once
//     every second after that
//   - when it reaches "00:00", stop the interval and call onDone
//   - return a function that cancels the countdown early
//
//   const stop = startCountdown(
//     90,
//     (time) => console.log(time),   // "01:30", "01:29", ... "00:00"
//     () => console.log("Time's up! You've been logged out.")
//   );
//   // stop();  // cancels it early
//
// Hint: you'll need Math.trunc, %, and String.prototype.padStart.
// ============================================================
function startCountdown(seconds, onTick, onDone) {}
