// React practice: events, state and forms (20 exercises)
// ------------------------------------------------------------
// You'll build an "Interview Prep Tracker" one piece at a time,
// plus a few standalone drills.
//
// SETUP:
//   npm create vite@latest prep-tracker -- --template react
//   cd prep-tracker && npm install && npm run dev
// Copy this file into src/ and render <App /> from main.jsx.
// Write each component under its exercise. Move components into
// their own files whenever you like.
// ------------------------------------------------------------

import { useState } from "react";

// ------------------------------------------------------------
// GIVEN DATA
// ------------------------------------------------------------
const steps = [
  "Review JavaScript fundamentals 📚",
  "Practice React exercises ⚛️",
  "Do a mock interview 🎤",
];

const initialTopics = [
  { id: 1, topic: "Closures", difficulty: 3, done: false },
  { id: 2, topic: "useEffect cleanup", difficulty: 4, done: true },
  { id: 3, topic: "Promise.all", difficulty: 2, done: false },
];

// ============================================================
// PART 1: EVENT HANDLERS
// ============================================================

// ------------------------------------------------------------
// 1. Where should constants live?
// ------------------------------------------------------------
// Someone moved `steps` INSIDE a component:
//
//   function Steps() {
//     const steps = ["Review...", "Practice...", "Mock interview..."];
//     const [step, setStep] = useState(1);
//     ...
//   }
//
// a) What happens to that array every time Steps re-renders?
// b) Why is it better at the top level of the file (like the
//    GIVEN data)?
// c) When MUST a value stay inside the component? (Hint: does
//    it depend on props or state?)
// d) Do the same for a helper function, e.g.
//    formatDifficulty(n) → "⭐⭐⭐". Inside or outside, and why?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 2. Passing a function vs calling it  (debugging)
// ------------------------------------------------------------
// For each line, say what happens when the component renders
// and when the button is clicked. One of them crashes the app
// with "Too many re-renders". Which one, and why?
//
//   <button onClick={handleNext}>Next</button>
//   <button onClick={handleNext()}>Next</button>
//   <button onClick={() => handleNext()}>Next</button>
//   <button onClick={setStep(step + 1)}>Next</button>
//   <button onClick={() => handleDelete(topic.id)}>Delete</button>
//   <button onClick={handleDelete(topic.id)}>Delete</button>
//
// Rule of thumb: when do you need the arrow function wrapper?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 3. The event object
// ------------------------------------------------------------
// Write TopicCard({ topic, onSelect, onDelete }):
//   - clicking ANYWHERE on the card calls onSelect(topic.id)
//   - a "🗑️" button inside the card calls onDelete(topic.id), and
//     must NOT also select the card
//   - log e.target and e.currentTarget in the card's handler,
//     then click the title text and the empty space. What's
//     different?
//
// What's the naming convention for props like onDelete vs the
// functions that handle them (handleDelete)?
// ------------------------------------------------------------
function TopicCard({ topic, onSelect, onDelete }) {
  return null;
}

// ============================================================
// PART 2: STATE BASICS
// ============================================================

// ------------------------------------------------------------
// 4. Steps component: the UI as a function of state
// ------------------------------------------------------------
// Build Steps using the GIVEN `steps` array:
//   - numbers 1, 2, 3 at the top; the current step and the ones
//     before it get an "active" class
//   - the message "Step 2: Practice React exercises ⚛️"
//   - Previous / Next buttons, each DISABLED at its end (don't
//     just ignore the click)
//
// Before you code it, fill in this table: for step = 1, 2 and 3,
// write down exactly what the UI should show. Then explain how
// "the UI is a function of state" applies to this table.
// ------------------------------------------------------------
function Steps() {
  return null;
}

// ------------------------------------------------------------
// 5. Toggling
// ------------------------------------------------------------
// Add an isOpen state to Steps:
//   - a round "×" button in the corner hides or shows the whole
//     Steps box
//   - write the toggle with the updater form, (open) => !open,
//     and explain why it's safer than setIsOpen(!isOpen)
//   - when it's closed, show a small "Show plan" button instead
// ------------------------------------------------------------

// ------------------------------------------------------------
// 6. State, a regular variable, or neither?
// ------------------------------------------------------------
// a) Debugging: the number never changes on screen. Why?
//      function ClickCounter() {
//        let clicks = 0;
//        return <button onClick={() => clicks++}>Clicked {clicks} times</button>;
//      }
//
// b) Sort each piece of data from this app into ONE box: STATE,
//    PROPS, REGULAR VARIABLE (calculated while rendering), or
//    CONSTANT OUTSIDE THE COMPONENT. Explain each in one line.
//      - the list of topics the user added
//      - the `steps` array
//      - how many topics are done
//      - which step the user is on
//      - the topic object passed into TopicCard
//      - the text currently typed in the "new topic" input
//      - the percentage of topics done
//      - the max difficulty (5)
// ------------------------------------------------------------

// ------------------------------------------------------------
// 7. Each instance has its own state
// ------------------------------------------------------------
// Write FlashCard({ question, answer }). It shows the question,
// and switches to the answer when it's clicked (with a
// `revealed` state).
//
// Render THREE FlashCards in App. Reveal the second one only.
//   a) Why don't the other two flip as well?
//   b) Now add a "Reveal all" button in App. Where does the
//      state have to move, and what changes in FlashCard's props?
// ------------------------------------------------------------
function FlashCard({ question, answer }) {
  return null;
}

// ------------------------------------------------------------
// 8. When state is kept and when it's reset
// ------------------------------------------------------------
// a) Put a Counter (its own count state) in App with a
//    checkbox that shows or hides it. Count up to 5, hide it,
//    show it again. What's the count, and why?
//
// b) Add a dropdown that switches between two interviewers,
//    "Ana" and "Leo". Both use the SAME <NotesForm interviewer={name} />
//    in the same place. Type some notes for Ana, then switch to
//    Leo. Why are Ana's notes still in the box?
//
// c) Fix (b) with ONE prop:
//    <NotesForm key={name} interviewer={name} />.
//    Explain what `key` tells React here.
// ------------------------------------------------------------
function NotesForm({ interviewer }) {
  return null;
}

// ============================================================
// PART 3: CONTROLLED FORMS
// ============================================================

// ------------------------------------------------------------
// 9. A controlled <select> built with Array.from
// ------------------------------------------------------------
// Write DifficultySelect({ value, onChange }). It renders a
// <select> with options 1 to 5 generated by
// Array.from({ length: 5 }, ...), with labels "1 ⭐" to "5 ⭐".
//
// The parent keeps difficulty in state as a NUMBER. What type
// is e.target.value, and where do you convert it?
// ------------------------------------------------------------
function DifficultySelect({ value, onChange }) {
  return null;
}

// ------------------------------------------------------------
// 10. A controlled form with several kinds of input
// ------------------------------------------------------------
// Write AddTopicForm({ onAddTopic }) with:
//   - a text input for the topic name
//   - your DifficultySelect
//   - a checkbox "Already done?" (which property does a checkbox
//     use instead of value?)
//   - on submit: prevent the reload; if the name is empty or only
//     spaces, do nothing (guard clause); otherwise build
//     { id: Date.now(), topic, difficulty, done } and pass it to
//     onAddTopic, then RESET every field
//
// Name the three steps for making any input "controlled".
// ------------------------------------------------------------
function AddTopicForm({ onAddTopic }) {
  return null;
}

// ------------------------------------------------------------
// 11. Controlled input warnings  (debugging)
// ------------------------------------------------------------
// Both of these show a warning in the console. Read each warning,
// explain it, and fix it.
//
//   a) const [name, setName] = useState();
//      <input value={name} onChange={(e) => setName(e.target.value)} />
//
//   b) const [email, setEmail] = useState("");
//      <input value={email} />
//      (You can't type in it. Why?)
//
// Bonus: when might you WANT an uncontrolled input?
// ------------------------------------------------------------

// ============================================================
// PART 4: STATE vs PROPS AND UPDATING STATE IN PLACE
// ============================================================

// ------------------------------------------------------------
// 12. Sharing state between siblings
// ------------------------------------------------------------
// AddTopicForm and TopicList are SIBLINGS. The form has to add
// to the list.
//   - `topics` lives in App (start with initialTopics)
//   - App defines handleAddTopic and passes it down as onAddTopic
//   - TopicList receives `topics` as a prop
//
// Answer in a sentence each:
//   a) Why can't the form keep `topics` in its own state?
//   b) The list receives topics as a prop, but App's state
//      changes. Is that a contradiction with "props are
//      immutable"?
//   c) Write down three differences between state and props.
// ------------------------------------------------------------
function TopicList({ topics, onToggleTopic, onDeleteTopic }) {
  return null;
}

// ------------------------------------------------------------
// 13. Updating items with arguments
// ------------------------------------------------------------
// In App, write handleToggleTopic(id) and handleDeleteTopic(id).
// Use map/filter and updater functions; never change the
// array or an object directly.
//
// Each topic row has:
//   - a checkbox that toggles done (the topic name gets
//     line-through when done)
//   - a ❌ button that deletes it
//
// The handler needs the id, so how do you pass it from the row
// without calling the function too early (exercise 2)?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 14. Derived values: stats
// ------------------------------------------------------------
// Write Stats({ topics }), a footer that shows:
//   - if there are no topics: "Start adding topics to study 📝"
//   - otherwise: "You have 5 topics, 2 done (40%)"
//   - at 100%: "You're ready for the interview! 🚀"
// Work everything out while rendering, with no extra useState.
//
// Why would a separate `percentDone` state be a bug waiting to
// happen?
// ------------------------------------------------------------
function Stats({ topics }) {
  return null;
}

// ------------------------------------------------------------
// 15. Sorting with state
// ------------------------------------------------------------
// Add a sortBy select above TopicList: "Order added",
// "Topic name (A–Z)", "Difficulty (hardest first)", "Not done
// first".
//   - only `sortBy` goes in state. Calculate the sorted list
//     while rendering.
//   - sort a COPY (slice or toSorted). Why does
//     topics.sort(...) directly cause a bug?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 16. Clearing the list
// ------------------------------------------------------------
// Add a "Clear list" button that asks
// window.confirm("Delete all topics?") first, and only clears
// the list if the user says OK.
//   - which component owns this handler, and how does the button
//     get it?
//   - is it fine to call window.confirm inside an event handler?
//     Where would it NOT be fine?
// ------------------------------------------------------------

// ============================================================
// PART 5: HOW STATE UPDATES BEHAVE
// ============================================================

// ------------------------------------------------------------
// 17. Old state inside delayed callbacks  (debugging)
// ------------------------------------------------------------
//   function DelayedCounter() {
//     const [count, setCount] = useState(0);
//     function handleClick() {
//       setTimeout(() => setCount(count + 1), 2000);
//     }
//     return <button onClick={handleClick}>Add 1 in 2s ({count})</button>;
//   }
//
// Click it 3 times quickly. What does it show after 2 seconds,
// and why? Fix it so that 3 clicks give 3.
// (This is the "callback function" rule from your notes, seen
// from a different angle.)
// ------------------------------------------------------------
function DelayedCounter() {
  return null;
}

// ------------------------------------------------------------
// 18. Batching: how many re-renders?
// ------------------------------------------------------------
// Put console.log("render") in a component, then predict how
// many renders each click causes:
//
//   a) function handleReset() {
//        setStep(1);
//        setIsOpen(true);
//        setTopics([]);
//      }
//
//   b) function handleSame() {
//        setStep(step);  // same value as before
//      }
//
// Check your predictions (temporarily remove StrictMode if the
// doubled logs confuse you). What is "batching", and why does
// React do it?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 19. Avoiding unnecessary re-renders: move state down
// ------------------------------------------------------------
// In App, add a "Search topics" input whose state ALSO lives in
// App. Add console.log("Steps render") to Steps and
// console.log("Stats render") to Stats, then type in the search.
//
// a) Which components re-render on every keystroke? Why?
// b) Restructure it so typing re-renders only what actually needs
//    the search text. (Hint: does the search text need to live in
//    App, or can it live lower down, next to the list?)
// c) Name a case where the state MUST stay high up, even though
//    it causes more re-renders.
// ------------------------------------------------------------

// ------------------------------------------------------------
// 20. Capstone: Interview Prep Tracker
// ------------------------------------------------------------
// Put it all together in App:
//   - the Steps plan (closable)
//   - AddTopicForm (text + difficulty select + done checkbox)
//   - TopicList with toggle, delete and the sortBy select
//   - "Clear list" with confirmation
//   - a Stats footer (derived values only)
//   - constants and helper functions OUTSIDE the components
//   - every handler passed as a function, never a function call
//
// Then explain one action out loud, like in an interview:
// "When I click ❌ on a topic, here's exactly what happens..."
// Cover the event, which handler runs, how the id gets there,
// the immutable update, the re-render, and why Stats updates
// without any extra code.
// ------------------------------------------------------------
export default function App() {
  return null;
}
