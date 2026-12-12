// React practice: how React works behind the scenes (20 exercises)
// ------------------------------------------------------------
// Most of these exercises are "predict, then check": you'll add
// console.logs, use the React DevTools browser extension, and
// explain what you see. Being able to explain what's going on
// under the hood is what interviewers are looking for here.
//
// SETUP:
//   npm create vite@latest react-internals -- --template react
//   cd react-internals && npm install && npm run dev
// Install React DevTools for your browser, then open
// Components → ⚙️ → enable "Highlight updates when components render".
//
// Tip: <StrictMode> in main.jsx renders every component twice in
// development. Leave it on, but remember it's there when you count
// console.logs (exercise 6 is about exactly this).
// ------------------------------------------------------------

import { useEffect, useLayoutEffect, useState, useTransition } from "react";
import { flushSync } from "react-dom";


// ============================================================
// PART 1: COMPONENTS, INSTANCES AND ELEMENTS
// ============================================================

// ------------------------------------------------------------
// 1. Component vs instance vs element vs DOM element
// ------------------------------------------------------------
//   function Card({ title }) {
//     return <div className="card"><h3>{title}</h3></div>;
//   }
//
// a) Inside App, log each of these and look at the output:
//      console.log(Card);
//      console.log(<Card title="Closures" />);
//      console.log(<div className="card">hi</div>);
//    What are $$typeof, type, props and key in the element?
//    Why is `type` a function in one and a string in the other?
//
// b) Render <Card /> three times with different titles. Using
//    React DevTools, how many COMPONENTS are there, how many
//    INSTANCES, and how many DOM elements?
//
// c) Explain the four terms, in order, as if you're talking to
//    an interviewer: component → instance → React element → DOM
//    element.
// ------------------------------------------------------------


// ------------------------------------------------------------
// 2. Calling a component like a function  (debugging)
// ------------------------------------------------------------
//   function Likes() {
//     const [likes, setLikes] = useState(0);
//     return <button onClick={() => setLikes((l) => l + 1)}>❤️ {likes}</button>;
//   }
//
//   function App() {
//     const [showExtra, setShowExtra] = useState(false);
//     return (
//       <>
//         {Likes()}                       // 👈 called as a function
//         {showExtra && Likes()}
//         <button onClick={() => setShowExtra((s) => !s)}>Toggle</button>
//       </>
//     );
//   }
//
// a) Open React DevTools. Is there a <Likes> in the tree? Whose
//    state do those useState calls actually belong to?
// b) Click Toggle. What error do you get, and which rule of
//    hooks did it break?
// c) Fix it with <Likes />, and explain the difference in one
//    sentence.
// ------------------------------------------------------------


// ============================================================
// PART 2: THE RENDER CYCLE
// ============================================================

// ------------------------------------------------------------
// 3. Who re-renders?
// ------------------------------------------------------------
// Build this tree and put console.log("render: <Name>") at the
// top of each component:
//
//   App
//   ├── Header
//   └── Main            ← has `count` state and a +1 button
//       ├── Stats       ← receives count as a prop
//       └── Tips        ← receives NO props
//
// Predict which components log when you click +1, then check.
//   a) Does App re-render? Does Header?
//   b) Tips gets no props at all, so why does it still render?
//   c) Your notes say "state changes trigger renders across the
//      entire application." Correct that sentence.
// ------------------------------------------------------------


// ------------------------------------------------------------
// 4. Render ≠ DOM update
// ------------------------------------------------------------
// In Main, show a heading "Study tips" that NEVER changes, next to
// the count.
//   a) Click +1 with the Elements panel open. Which DOM nodes
//      flash (get updated)? Did the heading's DOM node change,
//      even though its component re-rendered?
//   b) Explain what happened using these words: render phase,
//      React element tree, reconciliation, diffing, commit phase.
//   c) Why is re-rendering usually cheap, while writing to the DOM
//      is expensive?
// ------------------------------------------------------------


// ------------------------------------------------------------
// 5. Render → commit → paint, in order
// ------------------------------------------------------------
// Put all of these in ONE component and click a button that
// updates its state:
//
//   console.log("1. render (component body)");
//   useLayoutEffect(() => console.log("2. after commit, before paint"));
//   useEffect(() => console.log("3. after paint"));
//
// a) Predict the order, then check.
// b) Match each log to a phase: render phase, commit phase,
//    browser paint.
// c) Which library does each phase: react, react-dom, or the
//    browser? Why are React and ReactDOM separate libraries at
//    all?
// ------------------------------------------------------------


// ------------------------------------------------------------
// 6. Renders can happen without a commit
// ------------------------------------------------------------
// a) With StrictMode on, count the "render" logs on the first
//    load. Why are there two for every component? Is the DOM
//    built twice?
// b) The render phase can be paused, restarted or thrown away
//    without anything appearing on screen. Why does that mean
//    render logic MUST be pure?
// c) Is the commit phase ever split up or paused? Why not?
//    (Hint: what would a half-updated UI look like?)
// ------------------------------------------------------------


// ============================================================
// PART 3: RECONCILIATION, DIFFING AND KEYS
// ============================================================

// ------------------------------------------------------------
// 7. Same position + same type = state is kept
// ------------------------------------------------------------
// Build Tabs with 3 tab buttons. All three tabs render the SAME
// component in the SAME place:
//
//   <TabContent item={content[activeTab]} />
//
// TabContent has its own `likes` state and a "show details"
// toggle.
//   a) Like tab 1 three times, open its details, then switch to
//      tab 2. What do you see? Why does tab 2 "inherit" tab 1's
//      state?
//   b) Explain it with the diffing rules: what did React compare,
//      and what did it decide?
//   c) Fix it so each tab starts fresh, with ONE prop.
// ------------------------------------------------------------
function TabContent({ item }) {
  return null;
}


// ------------------------------------------------------------
// 8. Different type = state is destroyed
// ------------------------------------------------------------
// Add a 4th tab that renders a DIFFERENT component in the same
// place:
//
//   {activeTab <= 2 ? <TabContent item={...} /> : <DifferentContent />}
//
// a) Like a tab, go to tab 4, then come back. What happened to
//    the likes? Why?
// b) Now try just changing a WRAPPER: render
//    <div><TabContent /></div> for some tabs and
//    <section><TabContent /></section> for others. Does
//    TabContent keep its state? What does that tell you about
//    how diffing works?
// ------------------------------------------------------------


// ------------------------------------------------------------
// 9. Predict: does the counter reset?
// ------------------------------------------------------------
// Counter has its own count state. isPro is toggled by a
// checkbox. Count up to 5, then toggle isPro. Predict whether the
// count resets in each version, then check:
//
//   a) {isPro ? <Counter label="Pro" /> : <Counter label="Free" />}
//
//   b) {isPro && <Counter label="Pro" />}
//      {!isPro && <Counter label="Free" />}
//
//   c) {isPro ? <Counter key="pro" label="Pro" /> : <Counter key="free" label="Free" />}
//
// Explain each result using the "position in the tree" rule.
// ------------------------------------------------------------


// ------------------------------------------------------------
// 10. Stable keys vs index keys
// ------------------------------------------------------------
// Render a list of topics where each row has an <input> for
// notes (uncontrolled, with its own value). Add an "Add topic to
// TOP" button.
//   a) Use key={index}. Type a note in the first row, then add a
//      topic at the top. Where did your note go? Why?
//   b) Switch to key={topic.id} and try again.
//   c) In your own words, what does a STABLE key let React do when
//      an item moves to a new position?
//   d) When is an index key actually fine?
// ------------------------------------------------------------


// ------------------------------------------------------------
// 11. Keys that change every render  (debugging)
// ------------------------------------------------------------
//   {topics.map((t) => <TopicRow key={Math.random()} topic={t} />)}
//
// a) Type in one of the row inputs. What happens to the focus and
//    the text after each keystroke (if typing triggers a parent
//    re-render)?
// b) What is React doing to every row on every render? Why is it
//    a performance problem AND a correctness problem?
// c) Why is crypto.randomUUID() inside the map just as bad?
//    Where SHOULD ids be created?
// ------------------------------------------------------------


// ============================================================
// PART 4: RENDER LOGIC MUST BE PURE
// ============================================================

// ------------------------------------------------------------
// 12. Render logic or event handler?
// ------------------------------------------------------------
// In this component, label every line as RENDER LOGIC (runs on
// every render) or EVENT HANDLER LOGIC (runs only when something
// happens):
//
//   function Topic({ topic, onDelete }) {
//     const [isOpen, setIsOpen] = useState(false);
//     const label = topic.title.toUpperCase();
//     const stars = "⭐".repeat(topic.difficulty);
//
//     function handleToggle() {
//       setIsOpen((o) => !o);
//       document.title = topic.title;
//     }
//
//     return (
//       <li onClick={handleToggle}>
//         {label} {stars}
//         {isOpen && <button onClick={() => onDelete(topic.id)}>Delete</button>}
//       </li>
//     );
//   }
//
// Why is it fine for document.title to be in the handler, but not
// in the render logic?
// ------------------------------------------------------------


// ------------------------------------------------------------
// 13. Spot the side effects
// ------------------------------------------------------------
// Each line is at the TOP LEVEL of a component body. Mark it as
// OK or NOT ALLOWED in render logic. For each one that's not
// allowed, say where it belongs (an event handler, useEffect, or
// outside the component):
//
//   a) const total = items.reduce((s, i) => s + i.price, 0);
//   b) fetch("/api/topics").then(...);
//   c) setTimeout(() => setShow(true), 1000);
//   d) document.querySelector("h1").textContent = "Hi";
//   e) const sorted = [...items].sort(byName);
//   f) items.sort(byName);              // items is a prop
//   g) setCount(count + 1);
//   h) const isWeekend = [0, 6].includes(new Date().getDay());
//   i) localStorage.setItem("seen", "true");
//   j) analytics.track("rendered");
// ------------------------------------------------------------


// ------------------------------------------------------------
// 14. An impure component  (debugging)
// ------------------------------------------------------------
//   let guest = 0;
//
//   function TeaCup() {
//     guest = guest + 1;
//     return <h2>Tea cup for guest #{guest}</h2>;
//   }
//
//   function App() {
//     return (<><TeaCup /><TeaCup /><TeaCup /></>);
//   }
//
// a) You expect #1, #2, #3. What do you see with StrictMode on?
//    Why?
// b) Why would this break even WITHOUT StrictMode, if React
//    re-rendered or paused this component?
// c) Fix it so TeaCup is pure.
// ------------------------------------------------------------


// ============================================================
// PART 5: STATE UPDATE BATCHING
// ============================================================

// ------------------------------------------------------------
// 15. Predict: batching
// ------------------------------------------------------------
//   function Profile() {
//     const [name, setName] = useState("Ana");
//     const [likes, setLikes] = useState(0);
//     const [open, setOpen] = useState(false);
//     console.log("render", name, likes, open);
//
//     function handleClick() {
//       setName("Leo");
//       setLikes(likes + 1);
//       setOpen(true);
//       console.log("in handler", name, likes, open);
//     }
//
//     function handleLater() {
//       setTimeout(() => {
//         setLikes((l) => l + 1);
//         setOpen((o) => !o);
//       }, 500);
//     }
//     ...
//   }
//
// a) After handleClick: how many renders, and what does the
//    "in handler" log show? Why the OLD values?
// b) After handleLater: how many renders in React 18+? How many
//    were there in React 17?
// c) Why does React batch updates? What would the user see if it
//    didn't?
// ------------------------------------------------------------


// ------------------------------------------------------------
// 16. Predict: mixing values and updater functions
// ------------------------------------------------------------
// likes starts at 0. Predict the value after ONE click for each
// handler, then check:
//
//   a) setLikes(likes + 1); setLikes(likes + 1); setLikes(likes + 1);
//   b) setLikes((l) => l + 1); setLikes((l) => l + 1); setLikes((l) => l + 1);
//   c) setLikes(5); setLikes((l) => l + 1);
//   d) setLikes((l) => l + 1); setLikes(42);
//   e) setLikes(likes + 5); setLikes((l) => l + 1); setLikes((l) => l * 2);
//
// Explain how React works through the queue of updates for each
// one.
// ------------------------------------------------------------


// ------------------------------------------------------------
// 17. Opting out of batching with flushSync
// ------------------------------------------------------------
// Build a chat-style list that scrolls to the newest message when
// you add one:
//
//   function handleAdd() {
//     setMessages((m) => [...m, newMessage]);
//     listRef.current.lastElementChild.scrollIntoView();  // 🐛
//   }
//
// a) Why does it scroll to the SECOND-to-last message instead of
//    the new one?
// b) Fix it by wrapping the state update in flushSync from
//    react-dom.
// c) flushSync forces a synchronous render and commit. Why
//    should it be rare? Could you solve this with an effect
//    instead?
// ------------------------------------------------------------


// ============================================================
// PART 6: EVENTS AND RENDERING THAT CAN BE INTERRUPTED
// ============================================================

// ------------------------------------------------------------
// 18. Synthetic events and React's event delegation
// ------------------------------------------------------------
// a) In an onClick, log e and e.nativeEvent. What's the
//    difference?
// b) In Chrome DevTools, select a <button> that has an onClick
//    and check its Event Listeners tab. Is the listener on the
//    button? Now check the #root div. What does this tell you
//    about how React handles events?
// c) Compare these two:
//      <input onChange={(e) => console.log("React onChange", e.target.value)} />
//      input.addEventListener("change", ...)   // native
//    When does each one fire?
// d) Does `return false` prevent a form submit in React? What do
//    you use instead?
// e) Add onClickCapture to a parent. When does it run compared to
//    the child's onClick?
// ------------------------------------------------------------


// ------------------------------------------------------------
// 19. Interruptible rendering with useTransition
// ------------------------------------------------------------
// Make a SlowList that renders 5,000 items and makes each item
// artificially slow (loop for ~0.1ms in its render).
// Filter it with a search input:
//
//   a) Version 1: setQuery(e.target.value) updates the list
//      directly. Type fast. How does the input feel?
//   b) Version 2: keep the input's own state urgent, but update
//      the list's filter inside startTransition. Show
//      "Updating..." while isPending is true. Type fast again.
//   c) Explain what changed, using the idea that the render phase
//      can be paused and thrown away. Is rendering interruptible
//      by default, or only for transitions?
// ------------------------------------------------------------
function SlowList({ query }) {
  return null;
}


// ------------------------------------------------------------
// 20. Capstone: "What happens when I click this button?"
// ------------------------------------------------------------
// This is a classic interview question, so build a small app
// that SHOWS every step of the answer. One click should:
//   - call a handler that updates TWO pieces of state (batching)
//   - re-render a parent and a child that doesn't use either
//     piece of state
//   - change the text in one DOM node and leave another node
//     alone
//   - log each phase: "event handler", "render: <Name>",
//     "layout effect (after commit)", "effect (after paint)"
//
// Then write (or say out loud) your answer, step by step:
// trigger → render phase (component functions run, new element
// tree) → reconciliation with the Fiber tree (diffing by position,
// type and key) → list of DOM changes → commit phase (ReactDOM
// updates the DOM all at once) → browser paint → effects run.
//
// Bonus follow-ups:
//   - What's the Virtual DOM, and why is "React is fast because
//     of the Virtual DOM" only half true?
//   - What's a Fiber, and why is the Fiber tree reused instead of
//     rebuilt on every render?
// ------------------------------------------------------------
export default function App() {
  return null;
}