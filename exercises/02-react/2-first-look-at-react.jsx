// React practice: state, effects and how React works (20 exercises)
// ------------------------------------------------------------
// You'll build a small "Advice App" one piece at a time, plus a
// few standalone drills.
//
// SETUP:
//   npm create vite@latest advice-app -- --template react
//   cd advice-app && npm install && npm run dev
// Copy this file into src/ and render <App /> from main.jsx.
// Write each component under its exercise. Move components into
// their own files whenever you like.
//
// API used: https://api.adviceslip.com/advice
//   → { "slip": { "id": 117, "advice": "..." } }
// (This API caches responses for about 2 seconds, so clicking
// very fast can return the same advice.)
// ------------------------------------------------------------

import { useEffect, useState } from "react";

// ============================================================
// PART 1: WHY REACT EXISTS
// ============================================================

// ------------------------------------------------------------
// 1. Vanilla JS vs React
// ------------------------------------------------------------
// Build the SAME mini app twice: a <p> showing a count, a
// "+1" button, and a line that says "Even" or "Odd".
//   a) In plain HTML + JavaScript (a separate .html file):
//      keep the count in a variable and update the DOM yourself
//      with querySelector and textContent.
//   b) In React with useState.
//
// Then add a SECOND place on the page that shows the count (a
// badge in the header) to both versions. What did you have to
// change in each one?
//
// Interview follow-up: in one or two sentences, what problem
// does React solve? Use the phrase "keeping the UI in sync with
// state".
// ------------------------------------------------------------
function CounterReact() {
  return null;
}

// ------------------------------------------------------------
// 2. "Pure" React: no JSX, no build step
// ------------------------------------------------------------
// Make a file pure-react.html. Without Vite, Babel or JSX, load
// React from a CDN as ES modules:
//
//   <div id="root"></div>
//   <script type="module">
//     import React from "https://esm.sh/react@19";
//     import { createRoot } from "https://esm.sh/react-dom@19/client";
//     // your code here
//   </script>
//
// Using ONLY React.createElement, render:
//   <div>
//     <h1>Pure React 🧪</h1>
//     <Greeting name="Ana" />   ← a component you also write with createElement
//   </div>
//
// a) What are the three arguments of createElement?
// b) Why does almost nobody write React this way?
// c) Which library does each job: `react` vs `react-dom`?
//    Why are they separate? (Hint: React Native.)
// ------------------------------------------------------------

// ------------------------------------------------------------
// 3. The root element
// ------------------------------------------------------------
// a) Open index.html and main.jsx in your Vite project. Trace
//    how <App /> ends up inside <div id="root">.
// b) Change the id in index.html to "app" without updating
//    main.jsx. What error do you get?
// c) Run npm run build, open dist/index.html, and look at what's
//    inside the root div. Then open the running app and compare
//    "View Page Source" with the Elements tab. Why are they
//    different? (Keep this in mind for exercise 19.)
// ------------------------------------------------------------

// ------------------------------------------------------------
// 4. Library vs framework
// ------------------------------------------------------------
// React by itself only handles the UI. For each need below,
// write down which library a React team might add (look them up
// if you need to):
//   routing between pages, fetching and caching server data,
//   forms and validation, global state, styling, testing
//
// Then compare that with a framework like Next.js. What does it
// include out of the box?
//
// Interview follow-up: "Is React a framework?" Answer in two
// sentences and mention one advantage and one disadvantage of
// it being "just a library".
// ------------------------------------------------------------

// ============================================================
// PART 2: STATE WITH useState
// ============================================================

// ------------------------------------------------------------
// 5. useState basics
// ------------------------------------------------------------
// Write StepCounter:
//   - `step` state (starts at 1) with − and + buttons
//   - `count` state (starts at 0) with − and + buttons that
//     change it by `step`
//   - a line: "Today is Sat Dec 05 2026", moved by `count` days
//     (e.g. count = 3 → "3 days from today is ...")
//
// a) What does useState return, and why is it destructured
//    into an array instead of an object?
// b) Why must useState be called at the TOP of the component,
//    and never inside an if or a loop?
// ------------------------------------------------------------
function StepCounter() {
  return null;
}

// ------------------------------------------------------------
// 6. The "+3" bug: updater functions
// ------------------------------------------------------------
// This button is supposed to add 3, but it only adds 1:
//
//   function handleAddThree() {
//     setCount(count + 1);
//     setCount(count + 1);
//     setCount(count + 1);
//   }
//
// a) Explain why. (Hint: what is `count` during this render?)
// b) Fix it with the updater-function form of setCount.
// c) When should you ALWAYS use the updater form?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 7. Predict the output: state is a snapshot
// ------------------------------------------------------------
//   function Snapshot() {
//     const [count, setCount] = useState(0);
//     console.log("render", count);
//
//     function handleClick() {
//       setCount(count + 1);
//       console.log("after set", count);
//       setTimeout(() => console.log("in timeout", count), 1000);
//     }
//     return <button onClick={handleClick}>{count}</button>;
//   }
//
// Click once. Predict EVERY log and its value, then check.
// (StrictMode may double the "render" log in development. Why?)
// ------------------------------------------------------------

// ------------------------------------------------------------
// 8. Objects in state  (debugging)
// ------------------------------------------------------------
// The input doesn't update when you type. Why? Fix it WITHOUT
// splitting the state into separate useStates.
//
//   function ProfileForm() {
//     const [user, setUser] = useState({ name: "", email: "" });
//
//     function handleNameChange(e) {
//       user.name = e.target.value;
//       setUser(user);
//     }
//     return (
//       <>
//         <input value={user.name} onChange={handleNameChange} />
//         <input value={user.email} onChange={/* TODO */} />
//         <p>{user.name} — {user.email}</p>
//       </>
//     );
//   }
//
// Bonus: write ONE change handler for both inputs, using the
// input's name attribute and a computed key: [e.target.name].
// ------------------------------------------------------------
function ProfileForm() {
  return null;
}

// ------------------------------------------------------------
// 9. Arrays in state
// ------------------------------------------------------------
// Write a FavoritesList that keeps an array of advice objects
// { id, text, pinned } in state. Write these WITHOUT push,
// splice or direct assignment:
//   - addFavorite(text): adds a new item to the end (spread)
//   - removeFavorite(id): filter
//   - togglePinned(id): map, returning a NEW object for the
//     item that changes
//   - pinned items are shown first (sort a COPY, not the state)
//
// Why does React need a NEW array or object to notice a change?
// ------------------------------------------------------------
function FavoritesList() {
  return null;
}

// ------------------------------------------------------------
// 10. Controlled inputs
// ------------------------------------------------------------
// Write AdviceForm:
//   - a <textarea> controlled by state (value + onChange)
//   - a live counter: "42 / 140 characters", which turns red
//     past 140
//   - a Submit button that's disabled when the text is empty
//     or too long
//   - on submit: prevent the page reload, log the text, and
//     clear the textarea
//
// Should the character count have its own useState? Why or
// why not?
// ------------------------------------------------------------
function AdviceForm() {
  return null;
}

// ------------------------------------------------------------
// 11. Derived state  (refactoring)
// ------------------------------------------------------------
// This component keeps three pieces of state, but it only NEEDS
// one. Refactor it so the others are worked out while
// rendering, and explain what bug the original invites.
//
//   function Cart() {
//     const [items, setItems] = useState([{ name: "Pizza", price: 12 }]);
//     const [itemCount, setItemCount] = useState(1);
//     const [total, setTotal] = useState(12);
//
//     function addItem(item) {
//       setItems([...items, item]);
//       setItemCount(itemCount + 1);
//       setTotal(total + item.price);
//     }
//     // ...
//   }
// ------------------------------------------------------------
function Cart() {
  return null;
}

// ============================================================
// PART 3: SIDE EFFECTS WITH useEffect
// ============================================================

// ------------------------------------------------------------
// 12. Fetching data when the component mounts
// ------------------------------------------------------------
// Write AdviceOfTheDay. It fetches one piece of advice when it
// first appears on screen and shows it.
//   - use useEffect with an empty dependency array
//   - store the advice in state
//   - show "Loading..." until it arrives
//
// a) Why can't you fetch directly in the component body,
//    outside useEffect?
// b) In development, the request runs TWICE. Check the Network
//    tab. Why? Does that happen in production?
// ------------------------------------------------------------
function AdviceOfTheDay() {
  return null;
}

// ------------------------------------------------------------
// 13. Predict the output: the dependency array
// ------------------------------------------------------------
//   function EffectsDemo() {
//     const [count, setCount] = useState(0);
//     const [text, setText] = useState("");
//
//     useEffect(() => console.log("A: no array"));
//     useEffect(() => console.log("B: empty array"), []);
//     useEffect(() => console.log("C: [count]"), [count]);
//     console.log("D: render");
//
//     return (
//       <>
//         <button onClick={() => setCount((c) => c + 1)}>{count}</button>
//         <input value={text} onChange={(e) => setText(e.target.value)} />
//       </>
//     );
//   }
//
// Predict which letters log, and in what order:
//   a) on the first render
//   b) after clicking the button
//   c) after typing one letter
// Is D logged before or after the effects? What does that tell
// you about WHEN effects run?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 14. Infinite loops  (debugging)
// ------------------------------------------------------------
// Each of these freezes the browser or floods the Network tab.
// Explain why, and fix each one.
//
//   a) useEffect(() => {
//        setCount(count + 1);
//      });
//
//   b) const [advice, setAdvice] = useState("");
//      fetch("https://api.adviceslip.com/advice")
//        .then((r) => r.json())
//        .then((d) => setAdvice(d.slip.advice));
//
//   c) const options = { tag: "life" };
//      useEffect(() => { fetchAdvice(options).then(setAdvice); }, [options]);
// ------------------------------------------------------------

// ------------------------------------------------------------
// 15. Keeping something outside React in sync
// ------------------------------------------------------------
// a) Update the browser tab title to "(3) Advice App" whenever
//    the number of pieces of advice read changes. Which
//    dependency do you need?
// b) Save the favourites from exercise 9 to localStorage
//    whenever they change, and LOAD them when the app starts by
//    passing a function to useState (lazy initial state):
//      useState(() => JSON.parse(localStorage.getItem("favorites")) ?? [])
//    Why pass a function instead of the value itself?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 16. Cleanup functions
// ------------------------------------------------------------
// a) Write Clock. It shows the current time and updates it every
//    second with setInterval. Return a cleanup function that
//    clears the interval.
// b) Add a "Hide clock" toggle in the parent. Remove your cleanup
//    and watch the console as you toggle a few times
//    (log something inside the interval). What goes wrong?
// c) Write WindowWidth. It shows window.innerWidth and updates on
//    "resize". Which listener does the cleanup need to remove?
//
// When does React run the cleanup? (Name two moments.)
// ------------------------------------------------------------
function Clock() {
  return null;
}
function WindowWidth() {
  return null;
}

// ------------------------------------------------------------
// 17. Async functions inside effects
// ------------------------------------------------------------
// a) Why is this wrong? What does an async function return, and
//    what does React expect an effect to return?
//      useEffect(async () => { const res = await fetch(url); ... }, []);
//
// b) Rewrite it correctly with an async function INSIDE the
//    effect. Handle three states: loading, error (with
//    try/catch/finally) and success.
//
// c) Check res.ok and show your own error message for HTTP
//    errors. Test it by breaking the URL.
// ------------------------------------------------------------

// ------------------------------------------------------------
// 18. Race conditions when fetching
// ------------------------------------------------------------
// Write AdviceById({ id }). It fetches
//   https://api.adviceslip.com/advice/${id}
// whenever `id` changes. In the parent, add buttons for ids 1–5.
//
// a) Use Network throttling ("Slow 4G") and click 1, 2, 3 quickly.
//    Can the screen end up showing advice #1 even though #3 was
//    the last click? Why?
// b) Fix it with an AbortController in the cleanup (abort the
//    previous request when the id changes). Ignore the
//    AbortError in your catch.
//
// Interview follow-up: libraries like TanStack Query exist to
// solve this kind of problem. Name two other things they handle
// for you.
// ------------------------------------------------------------
function AdviceById({ id }) {
  return null;
}

// ============================================================
// PART 4: THE BIG PICTURE
// ============================================================

// ------------------------------------------------------------
// 19. Server-side rendering vs single-page applications
// ------------------------------------------------------------
// a) Using what you saw in exercise 3c, explain why a Vite React
//    app is a single-page application. What does the server
//    actually send?
// b) Fill in this comparison for SPA vs SSR: who builds the HTML,
//    what the first load is like, SEO, how page changes work, and
//    an example tool for each (Vite + React Router vs Next.js).
// c) Look up "hydration". Explain it in one sentence.
//
// Interview follow-up: you're building (1) a marketing site that
// has to rank on Google and (2) an internal admin dashboard.
// Which approach would you pick for each, and why?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 20. Capstone: Advice App
// ------------------------------------------------------------
// Build App with reusable components (each in its own file):
//   - AdviceCard({ advice, onSave, isSaved }): shows the advice
//     and a ☆/★ save button
//   - Message({ count }): "You have read 3 pieces of advice"
//   - Button({ onClick, disabled, children })
//
// Behavior:
//   - fetch one piece of advice when the app loads
//   - "Get advice" fetches a new one and increases the
//     read count with an updater function
//   - the button is disabled and shows "Loading..." during a
//     request, and errors show a friendly message
//   - save or unsave the current advice into favourites (an
//     immutable array update); no duplicate ids
//   - favourites are saved to localStorage and loaded on start
//   - the tab title shows the read count
//
// Then practise explaining one click out loud, from start to
// finish: event → handler → setState → re-render → effect →
// fetch → setState → re-render. Where does each piece of state
// live, and why there?
// ------------------------------------------------------------
export default function App() {
  return null;
}
