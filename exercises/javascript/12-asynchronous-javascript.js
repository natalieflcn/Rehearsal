// JavaScript practice: asynchronous JavaScript (30 exercises)
// ------------------------------------------------------------
// Each exercise has a prompt and, where it fits, an empty
// function to fill in.
// Run with Node 18+ (it has fetch built in):
//   node async-javascript-exercises.js
// Exercises marked 🌐 use the browser (paste them into the
// DevTools console). Everything else runs in Node or the browser.
//
// The real HTTP calls use JSONPlaceholder, a free fake REST API:
//   GET  /users/1             one user
//   GET  /users/999           404 Not Found
//   GET  /posts?userId=1      that user's posts
//   GET  /comments?postId=1   a post's comments
//   POST /posts               creates a fake post and returns 201
// ------------------------------------------------------------

const API = "https://jsonplaceholder.typicode.com";

// ------------------------------------------------------------
// GIVEN: an old-style callback API that uses error-first
// callbacks, like Node's.
// Don't change it. You'll use it in exercises 5, 9 and 12.
// ------------------------------------------------------------
const db = {
  users: { 1: { id: 1, name: "Ana" }, 2: { id: 2, name: "Leo" } },
  posts: { 1: [{ id: 10, title: "My first post" }], 2: [] },
  comments: { 10: ["Nice!", "Great post"] },
};

function getUserCb(id, callback) {
  setTimeout(() => {
    const user = db.users[id];
    user ? callback(null, user) : callback(new Error(`User ${id} not found`));
  }, 500);
}

function getPostsCb(userId, callback) {
  setTimeout(() => {
    const posts = db.posts[userId];
    posts
      ? callback(null, posts)
      : callback(new Error(`No posts for user ${userId}`));
  }, 500);
}

function getCommentsCb(postId, callback) {
  setTimeout(() => {
    const comments = db.comments[postId];
    comments
      ? callback(null, comments)
      : callback(new Error(`No comments for post ${postId}`));
  }, 500);
}

// ============================================================
// PART 1: SYNC vs ASYNC AND THE EVENT LOOP
// ============================================================

// ------------------------------------------------------------
// 1. Predict the output: microtasks vs callbacks
// ------------------------------------------------------------
// Write down the order of the logs BEFORE you run this. Then
// explain it using the words call stack, callback queue,
// microtask queue and event loop.
//
//   console.log("1: start");
//   setTimeout(() => console.log("2: timeout 0"), 0);
//   Promise.resolve("3: resolved promise").then((v) => console.log(v));
//   queueMicrotask(() => console.log("4: microtask"));
//   console.log("5: end");

// ------------------------------------------------------------
// 2. Predict the output: async/await
// ------------------------------------------------------------
// Same idea, but harder. Where exactly does the function pause?
//
//   async function run() {
//     console.log("A");
//     await null;
//     console.log("B");
//   }
//   console.log("C");
//   setTimeout(() => console.log("D"), 0);
//   run();
//   Promise.resolve().then(() => console.log("E"));
//   console.log("F");

// ------------------------------------------------------------
// 3. Does a callback make code async?
// ------------------------------------------------------------
// Predict the order, then explain which of these callbacks are
// async and which aren't:
//
//   console.log("before");
//   [1, 2, 3].forEach((n) => console.log("forEach", n));
//   setTimeout(() => console.log("timeout"), 0);
//   ["b", "a"].sort((x, y) => { console.log("sort compare"); return x.localeCompare(y); });
//   console.log("after");
//
// Interview follow-up: does addEventListener make code async?
// What actually runs in the background?

// ------------------------------------------------------------
// 4. Blocking the event loop
// ------------------------------------------------------------
// Write blockFor(ms). It keeps the main thread busy with a
// while loop until ms milliseconds have passed (use Date.now()).
// Then:
//   - start a setTimeout of 0ms that logs how late it actually
//     ran (record a start time before you schedule it)
//   - call blockFor(2000) right after it
//
// Why didn't the "0ms" timer run after 0ms? What does this mean
// for a Node server that runs heavy synchronous code inside a
// request handler?
function blockFor(ms) {}

// ============================================================
// PART 2: CALLBACKS AND BUILDING PROMISES
// ============================================================

// ------------------------------------------------------------
// 5. Callback hell
// ------------------------------------------------------------
// Use the GIVEN callback API at the top. Write
// showFirstPostComments(userId, done). It:
//   1. gets the user
//   2. then gets their posts
//   3. then gets the comments on their FIRST post
//   4. calls done(null, { user: user.name, post: title, comments })
// Handle the error at EVERY level and pass it to done(err).
//
//   showFirstPostComments(1, (err, result) => console.log(err?.message ?? result));
//   showFirstPostComments(2, ...)   // user 2 has no posts. Handle it!
//   showFirstPostComments(99, ...)  // user not found
//
// Pay attention to how the code looks. You'll rewrite it in
// exercises 12 and 21.
function showFirstPostComments(userId, done) {}

// ------------------------------------------------------------
// 6. Promisifying setTimeout
// ------------------------------------------------------------
// Write wait(seconds). It returns a promise that resolves after
// that many seconds.
//
//   wait(2).then(() => console.log("2 seconds passed"));
//
// You'll use wait() in a lot of the later exercises.
function wait(seconds) {}

// ------------------------------------------------------------
// 7. Chaining instead of nesting
// ------------------------------------------------------------
// Using wait(), log "1 second passed", "2 seconds passed",
// "3 seconds passed" and then "Done!", one second apart.
//   a) write it as a FLAT .then() chain, with no nesting
//   b) write it again as an async function with await
//
// Bonus: write it with nested setTimeouts too, and compare.

// ------------------------------------------------------------
// 8. The Promise constructor
// ------------------------------------------------------------
// Write lotteryDraw(). It returns a new Promise that:
//   - logs "Drawing... 🔮" right away (when does the executor run?)
//   - after 1 second, resolves with "You WIN 💰" half the time
//   - otherwise rejects with new Error("You lost 💩")
// Consume it with .then, .catch and .finally (log "Draw over").
//
// Interview follow-up: why reject with an Error object instead of
// a string? (Hint: stack traces.)
function lotteryDraw() {}

// ------------------------------------------------------------
// 9. Promisifying callback functions
// ------------------------------------------------------------
// a) Write getUser(id), getPosts(userId) and getComments(postId).
//    Each one returns a promise and wraps the matching callback
//    function from the GIVEN code.
//
// b) Bonus: write a general promisify(fn) that works on ANY
//    error-first callback function:
//      const getUserP = promisify(getUserCb);
//      getUserP(1).then(console.log);  // { id: 1, name: "Ana" }
//
// (Node has this built in as util.promisify. Look at it after
// you've written your own.)
function getUser(id) {}
function getPosts(userId) {}
function getComments(postId) {}
function promisify(fn) {}

// ------------------------------------------------------------
// 10. 🌐 Promisifying image loading
// ------------------------------------------------------------
// Write loadImage(src). It creates an <img>, sets its src, and
// returns a promise that:
//   - resolves with the img element when its "load" event fires
//   - rejects with an Error when its "error" event fires
//
// Then load two images one after the other: show the first for
// 2 seconds, hide it, then show the second. Use a flat chain or
// async/await, plus wait().
//   Good: https://picsum.photos/400/300
//   Broken: https://picsum.photos/this-does-not-exist.jpg
//
// Why is loading an image async when setting .src is a single
// line?
function loadImage(src) {}

// ------------------------------------------------------------
// 11. Promise.resolve() and Promise.reject()
// ------------------------------------------------------------
// Write getCachedUser(id). It keeps a cache (a Map) of users it
// has already fetched:
//   - if the user is cached, return Promise.resolve(cachedUser)
//   - if id isn't a positive integer, return
//     Promise.reject(new Error("Invalid id")) without fetching
//   - otherwise fetch from `${API}/users/${id}`, save the user in
//     the cache, and return them
//
// Why should the function ALWAYS return a promise, even when the
// answer is already known?
function getCachedUser(id) {}

// ============================================================
// PART 3: CONSUMING PROMISES
// ============================================================

// ------------------------------------------------------------
// 12. Getting out of callback hell with promises
// ------------------------------------------------------------
// Rewrite exercise 5 using your promise functions from exercise
// 9 as ONE flat .then() chain:
//   - a single .catch() at the end handles every error
//   - .finally() logs "Request finished"
//   - it returns the same { user, post, comments } object
//
// Hint: user and post are needed at the end. How do you keep
// them in scope in a flat chain?
function showFirstPostCommentsP(userId) {}

// ------------------------------------------------------------
// 13. Predict the output: how values move through a chain
// ------------------------------------------------------------
//   Promise.resolve(1)
//     .then((x) => x + 1)
//     .then((x) => { x * 10; })
//     .then((x) => { console.log("A", x); return Promise.resolve(5); })
//     .then((x) => { console.log("B", x); throw new Error("oops"); })
//     .then(() => console.log("C"))
//     .catch((err) => { console.log("D", err.message); return "recovered"; })
//     .then((x) => console.log("E", x))
//     .finally(() => console.log("F"));
//
// Which .then does .catch skip over? What does .catch pass on to
// the next .then?

// ------------------------------------------------------------
// 14. Debugging: the missing return
// ------------------------------------------------------------
// This is supposed to log the user's name and then the number of
// their posts, but the second log is undefined. Find both bugs
// and fix them.
//
//   fetch(`${API}/users/1`)
//     .then((res) => res.json())
//     .then((user) => {
//       console.log(user.name);
//       fetch(`${API}/posts?userId=${user.id}`).then((res) => res.json());
//     })
//     .then((posts) => console.log(posts.length))
//     .catch((err) => console.error(err));

// ============================================================
// PART 4: THE FETCH API
// ============================================================

// ------------------------------------------------------------
// 15. A first fetch
// ------------------------------------------------------------
// Write fetchUser(id) using fetch and .then() (no async/await
// yet). It returns a promise for the user object.
//
//   fetchUser(1).then((user) => console.log(user.name, user.email));
//
// Why does res.json() return ANOTHER promise instead of the data?
//
// Interview follow-ups (answer these out loud):
//   - Walk through what happens between fetch() and the
//     response: DNS lookup → TCP/IP connection → HTTP request
//     → HTTP response.
//   - What is CORS, and whose job is it to "fix" a CORS error,
//     the frontend's or the server's?
function fetchUser(id) {}

// ------------------------------------------------------------
// 16. fetch doesn't reject on 404
// ------------------------------------------------------------
// a) Call fetchUser(999). Does .catch run? Log res.ok and
//    res.status to see why.
//
// b) Write getJSON(url, errorMsg = "Something went wrong"). It
//    fetches, THROWS new Error(`${errorMsg} (${res.status})`)
//    when the response isn't ok, and otherwise returns the
//    parsed JSON. Use it for every fetch from here on.
//
//   getJSON(`${API}/users/999`, "User not found")
//     .catch((err) => console.error(err.message));  // "User not found (404)"
function getJSON(url, errorMsg = "Something went wrong") {}

// ------------------------------------------------------------
// 17. Network errors vs HTTP errors
// ------------------------------------------------------------
// Call getJSON with:
//   a) `${API}/users/999`                  (the server says 404)
//   b) "https://this-domain-does-not-exist.invalid/users"  (no server)
// Compare the error you get in each case.
//
// Write a function describeFetchError(err) that returns a
// friendly message for a user, e.g. "Check your internet
// connection" vs "We couldn't find that".
function describeFetchError(err) {}

// ------------------------------------------------------------
// 18. Sending data: POST
// ------------------------------------------------------------
// Write createPost({ title, body, userId }). It POSTs to
// `${API}/posts` with:
//   - method "POST"
//   - a Content-Type: application/json header
//   - a JSON body (what do you need to call on the object?)
// Log res.status (it should be 201) and return the created post.
//
// Interview follow-up: what are GET, POST, PUT, PATCH and DELETE
// for? Which status codes go with "created", "bad request",
// "unauthorized" and "server error"?
function createPost({ title, body, userId }) {}

// ============================================================
// PART 5: ASYNC / AWAIT
// ============================================================

// ------------------------------------------------------------
// 19. Rewriting with async/await
// ------------------------------------------------------------
// Rewrite getJSON (exercise 16) as getJSONAsync using
// async/await and try...catch. It should behave the same way.
// Inside the catch, log the error AND rethrow it.
//
// Why rethrow? What happens to the caller if you don't?
async function getJSONAsync(url, errorMsg = "Something went wrong") {}

// ------------------------------------------------------------
// 20. What does an async function return?
// ------------------------------------------------------------
//   async function getUserName(id) {
//     const user = await getJSONAsync(`${API}/users/${id}`);
//     return user.name;
//   }
//   const name = getUserName(1);
//   console.log(name);  // what does this log, and why?
//
// a) Log the actual name using .then()
// b) Log the actual name using an async IIFE:
//    (async () => { ... })();
// c) Handle an error from getUserName(999) both ways.

// ------------------------------------------------------------
// 21. Callback hell, third version
// ------------------------------------------------------------
// Rewrite exercise 5 one last time with async/await and your
// promise functions from exercise 9, using a single try/catch.
// Put all three versions (5, 12, 21) next to each other. Which
// would you rather debug?
async function showFirstPostCommentsAsync(userId) {}

// ------------------------------------------------------------
// 22. Sequential vs parallel
// ------------------------------------------------------------
// This works, but it's slow:
//
//   async function getThreeUsers() {
//     const u1 = await getJSONAsync(`${API}/users/1`);
//     const u2 = await getJSONAsync(`${API}/users/2`);
//     const u3 = await getJSONAsync(`${API}/users/3`);
//     return [u1.name, u2.name, u3.name];
//   }
//
// a) Time it with console.time / console.timeEnd.
// b) Rewrite it with Promise.all so the three requests run in
//    parallel, and time it again.
// c) When MUST requests be sequential? (Think about exercise 21.)
async function getThreeUsersFast() {}

// ------------------------------------------------------------
// 23. Debugging: await inside forEach
// ------------------------------------------------------------
// This is supposed to log "All done" AFTER the three titles,
// but it doesn't:
//
//   async function logPostTitles(ids) {
//     ids.forEach(async (id) => {
//       const post = await getJSONAsync(`${API}/posts/${id}`);
//       console.log(post.title);
//     });
//     console.log("All done");
//   }
//   logPostTitles([1, 2, 3]);
//
// a) Explain why it happens.
// b) Fix it with for...of (sequential, in order).
// c) Fix it with map + Promise.all (parallel), still logging the
//    titles in order 1, 2, 3.

// ============================================================
// PART 6: PROMISE COMBINATORS
// ============================================================

// ------------------------------------------------------------
// 24. Promise.race: timeouts
// ------------------------------------------------------------
// a) Write timeout(seconds). It returns a promise that REJECTS
//    with Error("Request took too long!") after that many seconds.
// b) Write fetchWithTimeout(url, seconds) using Promise.race
//    between getJSON and timeout.
//
//   fetchWithTimeout(`${API}/users/1`, 5)     // resolves with the user
//   fetchWithTimeout(`${API}/users/1`, 0.01)  // rejects: too long
//
// Bonus: race doesn't actually CANCEL the slow request. Look up
// AbortController and AbortSignal.timeout().
function timeout(seconds) {}
function fetchWithTimeout(url, seconds) {}

// ------------------------------------------------------------
// 25. Promise.allSettled: a dashboard
// ------------------------------------------------------------
// A dashboard loads three widgets at the same time. One of the
// endpoints is broken:
//   `${API}/users/1`, `${API}/posts/1`, `${API}/nope/1`
//
// Write loadDashboard(urls). It returns:
//   { loaded: [...the data that worked], failed: [...error messages] }
// so the page can show the widgets that loaded instead of
// crashing.
//
// Why would Promise.all be the wrong choice here?
async function loadDashboard(urls) {}

// ------------------------------------------------------------
// 26. Promise.any: the first one to succeed
// ------------------------------------------------------------
// Write fetchFromFastestMirror(urls). It returns the data from
// the FIRST request that succeeds, and ignores the ones that fail.
//
//   fetchFromFastestMirror([
//     "https://this-domain-does-not-exist.invalid/users/1",
//     `${API}/users/1`,
//   ])  // resolves with the user
//
// What happens if ALL of them fail? Log err.constructor.name
// and err.errors.
async function fetchFromFastestMirror(urls) {}

// ------------------------------------------------------------
// 27. Predict the output: the combinators side by side
// ------------------------------------------------------------
// Use wait() from exercise 6.
//
//   const fast = wait(1).then(() => "fast");
//   const slow = wait(2).then(() => "slow");
//   const fail = wait(1.5).then(() => { throw new Error("fail"); });
//
//   Promise.all([fast, slow, fail]).then(console.log).catch((e) => console.log("all:", e.message));
//   Promise.race([slow, fail, fast]).then((v) => console.log("race:", v));
//   Promise.allSettled([fast, fail]).then((r) => console.log("allSettled:", r));
//   Promise.any([fail, slow]).then((v) => console.log("any:", v));
//
// For each one, predict the result AND roughly when it logs.
// (Note: Promise.all doesn't wait for everything to settle. It
// rejects as soon as ONE promise fails.)

// ============================================================
// PART 7: PUTTING IT TOGETHER
// ============================================================

// ------------------------------------------------------------
// 28. Retry with backoff
// ------------------------------------------------------------
// APIs fail now and then. Write retry(fn, attempts = 3,
// delaySeconds = 1). It:
//   - calls fn() (which returns a promise)
//   - on failure, waits and tries again, DOUBLING the wait each
//     time (1s, 2s, 4s...)
//   - logs each failed attempt
//   - after the last attempt fails, rejects with that error
//
//   retry(() => lotteryDraw(), 5).then(console.log).catch((e) => console.log("Gave up:", e.message));
async function retry(fn, attempts = 3, delaySeconds = 1) {}

// ------------------------------------------------------------
// 29. 🌐 Loading and error states in the UI
// ------------------------------------------------------------
// Build the pattern every frontend uses. Write loadPosts(userId)
// for a page that has a <button id="load">, a <p id="status">
// and a <ul id="posts">:
//   - before the request: disable the button and show "Loading..."
//   - on success: render the post titles as <li>s
//   - on failure: show a friendly message (reuse describeFetchError)
//   - ALWAYS (whether it worked or not): re-enable the button
//     and clear "Loading..."
//
// Which part of try/catch/finally (or .then/.catch/.finally)
// does each step belong in?
async function loadPosts(userId) {}

// ------------------------------------------------------------
// 30. Capstone: user report
// ------------------------------------------------------------
// Write buildUserReport(userIds). For each user it:
//   1. fetches the user AND their posts in PARALLEL
//      (`${API}/users/${id}` and `${API}/posts?userId=${id}`)
//   2. runs all users in parallel too, but one bad id must NOT
//      break the whole report
//   3. gives up on any request that takes longer than 5 seconds
//      (reuse fetchWithTimeout)
// It returns:
//   {
//     report: [{ name: "Leanne Graham", city: "Gwenborough", postCount: 10 }, ...],
//     //       sorted by postCount, highest first
//     errors: ["User 999: not found (404)"],
//   }
//
//   buildUserReport([1, 2, 999, 3]).then(console.table);
//
// Look back at which exercises you reused. Those are the
// patterns interviewers want to see.
async function buildUserReport(userIds) {}
