// React practice: thinking in React, state management and composition (20 exercises)
// ------------------------------------------------------------
// You'll build a "Job Application Tracker" step by step, the way
// you'd plan a real app: tree → static version → state → data
// flow → shared state.
//
// SETUP:
//   npm create vite@latest job-tracker -- --template react
//   cd job-tracker && npm install && npm run dev
// Copy this file into src/ and render <App /> from main.jsx.
// ------------------------------------------------------------

import { createContext, useContext, useState } from "react";

// ------------------------------------------------------------
// GIVEN DATA
// ------------------------------------------------------------
const initialApplications = [
  {
    id: 1,
    company: "Coquí Labs",
    role: "Junior Frontend Developer",
    status: "interviewing", // "applied" | "interviewing" | "offer" | "rejected"
    interviews: [
      { id: 101, round: "Phone screen", date: "2026-12-01", passed: true },
    ],
  },
  {
    id: 2,
    company: "Isla Tech",
    role: "Full-Stack Engineer I",
    status: "applied",
    interviews: [],
  },
  {
    id: 3,
    company: "Caribe Cloud",
    role: "Junior Backend Developer",
    status: "rejected",
    interviews: [],
  },
];

// ------------------------------------------------------------
// GIVEN MOCKUP: the app you're building
// ------------------------------------------------------------
//  ┌────────────────────────────────────────────────────────────┐
//  │ 💼 Job Tracker        3 applications · 1 interviewing  🌙 👤 Ana │
//  ├──────────────────────────────┬─────────────────────────────┤
//  │ [Search........] [Status ▾]  │  Coquí Labs                  │
//  │ ┌──────────────────────────┐ │  Junior Frontend Developer   │
//  │ │ Coquí Labs  interviewing │◀│  Status: [interviewing ▾]    │
//  │ │ Isla Tech   applied      │ │  Interviews:                 │
//  │ │ Caribe Cloud rejected    │ │   ✅ Phone screen 2026-12-01  │
//  │ └──────────────────────────┘ │  [+ Add interview round]     │
//  │ [+ Add application]          │                              │
//  ├──────────────────────────────┴─────────────────────────────┤
//  │ Offer rate: 0% · Keep going! 💪                             │
//  └────────────────────────────────────────────────────────────┘

// ============================================================
// PART 1: THINKING IN REACT
// ============================================================

// ------------------------------------------------------------
// 1. Draw the component tree
// ------------------------------------------------------------
// Using the GIVEN MOCKUP, draw the component tree (ASCII art or
// on paper). Name every component, and mark:
//   - (R) for components you could REUSE in other places
//     (e.g. Button, StatusBadge)
//   - (L) for layout-only components (e.g. Sidebar, Main)
//
// Then explain one choice you made: why is something its OWN
// component instead of part of its parent? And name one thing
// you decided NOT to make into a component.
// ------------------------------------------------------------

// ------------------------------------------------------------
// 2. Build a static version first
// ------------------------------------------------------------
// Build the whole mockup with NO state and NO event handlers.
// Use only initialApplications and props. Hard-code "Coquí Labs"
// as the selected application for now.
//
// a) Why build it static first, before adding any interactivity?
// b) Which bugs or design problems did the static version show
//    you early?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 3. Find the MINIMAL state
// ------------------------------------------------------------
// List every piece of data in the mockup. For EACH one, ask:
//   1. Is it passed in from a parent? → not state
//   2. Does it stay the same over time? → not state
//   3. Can you calculate it from other state or props? → not state
//      (derived)
// Whatever's left is your state.
//
// Data to sort: the applications array, the search text, the
// selected status filter, the filtered list, the selected
// application, "3 applications", "1 interviewing", the offer rate,
// whether the add-application form is open, the logged-in user,
// the theme (light/dark).
// ------------------------------------------------------------

// ------------------------------------------------------------
// 4. Decide where each piece of state lives
// ------------------------------------------------------------
// For each piece of state from exercise 3:
//   a) list EVERY component that reads it or changes it
//   b) find their closest common parent. That's where the
//      state lives.
//   c) mark it as LOCAL (one or a few components) or as a
//      candidate for GLOBAL state
//
// Add the state to your static version, starting with local
// state everywhere. Why is "start local, go global only if you
// need to" the rule?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 5. Add the reverse data flow
// ------------------------------------------------------------
// Data flows down through props, but the UI needs to send
// changes back UP. Wire up:
//   - the search input and status select (owned by App, or by
//     Sidebar? Decide and explain.)
//   - clicking an application selects it
//   - "+ Add application" opens a form; submitting adds to the
//     list and closes the form
//
// Use the conventions: handler functions are named handleX in
// the owning component, and the props that pass them down are
// named onX.
// ------------------------------------------------------------

// ============================================================
// PART 2: LOCAL STATE DECISIONS
// ============================================================

// ------------------------------------------------------------
// 6. Local or global?
// ------------------------------------------------------------
// Sort each one as LOCAL or GLOBAL and justify it in one line.
// If it's local, say which component owns it.
//   - whether a dropdown menu is open
//   - the logged-in user
//   - light/dark theme
//   - the text in the "new application" form
//   - the applications list (in THIS app)
//   - the shopping cart in an e-commerce site
//   - the selected application id
//   - a toast notification shown from anywhere in the app
//
// Interview follow-up: what are two ways to create global state
// in React? (One built in, one from a library.)
// ------------------------------------------------------------

// ------------------------------------------------------------
// 7. Store the id, not a copy  (debugging)
// ------------------------------------------------------------
//   const [applications, setApplications] = useState(initialApplications);
//   const [selected, setSelected] = useState(null);  // stores the whole object
//
//   <ApplicationList onSelect={(app) => setSelected(app)} ... />
//   <ApplicationDetails application={selected} onChangeStatus={handleChangeStatus} />
//
//   function handleChangeStatus(id, status) {
//     setApplications((apps) => apps.map((a) => (a.id === id ? { ...a, status } : a)));
//   }
//
// Change the status in the details panel. The list updates, but
// the details panel still shows the OLD status. Why?
// Fix it by storing selectedId and DERIVING the selected
// application.
// ------------------------------------------------------------

// ------------------------------------------------------------
// 8. Coordinating several pieces of state
// ------------------------------------------------------------
// Rules:
//   - clicking an application selects it; clicking the SAME one
//     again deselects it
//   - opening the "Add application" form deselects any
//     application
//   - selecting an application closes the form
//   - deleting the selected application also clears the
//     selection
//
// Write handleSelect, handleToggleForm and handleDelete so that
// these rules hold. Where should the "close the other one" logic
// go: in the event handlers, or somewhere else? Why?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 9. A child that copies its props into state  (debugging)
// ------------------------------------------------------------
//   function StatusEditor({ application, onSave }) {
//     const [status, setStatus] = useState(application.status);
//     return (
//       <>
//         <select value={status} onChange={(e) => setStatus(e.target.value)}>...</select>
//         <button onClick={() => onSave(application.id, status)}>Save</button>
//       </>
//     );
//   }
//
// Select Coquí Labs, then switch to Isla Tech. The select still
// shows Coquí's status. Why does useState ignore the new prop?
// Fix it in TWO different ways:
//   a) with a `key` on StatusEditor
//   b) with no local state at all (fully controlled by the
//      parent)
// When would you pick each?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 10. Immutable updates on nested data
// ------------------------------------------------------------
// Write these in App, without changing any existing array or
// object:
//   - handleAddInterview(appId, { round, date }): adds
//     { id: Date.now(), round, date, passed: null } to THAT
//     application's interviews array
//   - handleMarkInterview(appId, interviewId, passed): sets
//     passed on one interview
//   - if any interview is marked passed: false, also set the
//     application's status to "rejected"
//
// Hint: you'll need a map inside a map. How many new objects
// and arrays get created in a single update?
// ------------------------------------------------------------

// ============================================================
// PART 3: PROP DRILLING, COMPOSITION AND CONTEXT
// ============================================================

// ------------------------------------------------------------
// 11. Spot the prop drilling
// ------------------------------------------------------------
//   App (user)
//    └─ Layout (user)
//        └─ Header (user)
//            └─ NavBar (user)
//                └─ UserMenu (user)
//                    └─ Avatar (user)   ← the only one that uses it
//
// a) Which components are just passing it along? What happens to
//    all of them if `user` gets a new field, or is renamed?
// b) Is passing a prop down 2 levels prop drilling? How many
//    levels before you'd do something about it?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 12. Fixing prop drilling with composition
// ------------------------------------------------------------
// Before you reach for Context, fix exercise 11 with composition:
//   - Layout and Header accept `children`, or an element prop
//     like `right`
//   - App, which owns `user`, builds <UserMenu user={user} />
//     itself and passes the ELEMENT down
//
//   <Layout header={<Header right={<UserMenu user={user} />} />}>
//     ...
//   </Layout>
//
// How many components still know about `user`? Why is this
// often better than Context for layout components?
// ------------------------------------------------------------
function Layout({ header, children }) {
  return null;
}

// ------------------------------------------------------------
// 13. Reusable components with children
// ------------------------------------------------------------
// Write these and use them everywhere in the tracker:
//   a) Button({ children, onClick, variant = "primary", type = "button" }).
//      Make "+ Add application", "Save" and "Close" all use it.
//      Why should the default type be "button" and not "submit"?
//   b) Box({ title, children }): a collapsible panel with its OWN
//      isOpen state and a –/+ toggle. Wrap ApplicationList AND
//      ApplicationDetails in it.
//   c) StatusBadge({ status }): coloured by status. Should it take
//      children or a prop? Why?
// ------------------------------------------------------------
function Button({ children, onClick, variant = "primary", type = "button" }) {
  return null;
}
function Box({ title, children }) {
  return null;
}
function StatusBadge({ status }) {
  return null;
}

// ------------------------------------------------------------
// 14. Context API: theme
// ------------------------------------------------------------
// Add a 🌙/☀️ toggle in the Header that switches the whole app
// between light and dark:
//   a) createContext, then a ThemeProvider component that keeps
//      `theme` in state and provides { theme, toggleTheme }
//   b) wrap App's content in <ThemeProvider>
//   c) read it with useContext in the toggle button AND in Button
//      (for its styles), with no theme props passed anywhere
//   d) write a custom hook useTheme() that throws a helpful error
//      if it's used outside the provider
//
// Bonus: save the theme to localStorage.
// ------------------------------------------------------------
const ThemeContext = createContext(null);
function ThemeProvider({ children }) {
  return null;
}
function useTheme() {}

// ------------------------------------------------------------
// 15. Context API: the logged-in user
// ------------------------------------------------------------
// Make an AuthProvider that provides { user, login, logout }
// (fake it: login(name) just sets { name }).
//   - Header shows "👤 Ana · Log out", or a "Log in" button
//   - the "+ Add application" button only shows when someone is
//     logged in
//   - remove the `user` props from exercises 11 and 12
//
// Then compare: when is composition (exercise 12) enough, and
// when do you actually need Context?
// ------------------------------------------------------------
function AuthProvider({ children }) {
  return null;
}

// ------------------------------------------------------------
// 16. When NOT to use global state
// ------------------------------------------------------------
// a) Move the search text into a Context "for convenience". Add
//    console.log("render: <Name>") to every component that reads
//    the context, then type in the search box. Which components
//    re-render? Move it back.
// b) Someone wants to put EVERYTHING (applications, form inputs,
//    which box is open) into one big AppContext. Give three
//    reasons this is a bad idea.
// c) Interview follow-up: when would a team bring in a library
//    like Redux Toolkit or Zustand instead of Context?
//    And what kind of state should go in a tool like TanStack
//    Query instead?
// ------------------------------------------------------------

// ============================================================
// PART 4: ORGANIZATION AND CONVENTIONS
// ============================================================

// ------------------------------------------------------------
// 17. Organizing the files
// ------------------------------------------------------------
// Split the project into this structure (or argue for a better
// one):
//
//   src/
//   ├── main.jsx
//   ├── App.jsx
//   ├── data/initialApplications.js
//   ├── contexts/ThemeContext.jsx, AuthContext.jsx
//   ├── components/ui/      Button, Box, StatusBadge   (reusable, no app logic)
//   ├── components/         Header, Sidebar, ApplicationList, ApplicationDetails, ...
//   └── utils/stats.js      pure functions for derived values
//
// a) One component per file, with default exports for
//    components and named exports for utils and hooks. Why
//    might a team choose that rule?
// b) Why should a "ui" component never import app data or
//    contexts like Auth?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 18. Naming conventions  (refactoring)
// ------------------------------------------------------------
// Rename everything here so it follows React conventions
// (handleX for handler functions, onX for the props that
// receive them, and clear names for booleans and lists):
//
//   function App() {
//     const [data, setData] = useState(initialApplications);
//     const [show, setShow] = useState(false);
//     const [sel, setSel] = useState(null);
//
//     function addit(a) { setData((d) => [...d, a]); setShow(false); }
//     function del(id) { setData((d) => d.filter((x) => x.id !== id)); }
//     function clicked(id) { setSel((s) => (s === id ? null : id)); }
//
//     return (
//       <>
//         <List items={data} selectFunc={clicked} deleteFunc={del} current={sel} />
//         {show && <Form submit={addit} />}
//         <Button click={() => setShow((s) => !s)}>{show ? "Close" : "Add"}</Button>
//       </>
//     );
//   }
// ------------------------------------------------------------

// ------------------------------------------------------------
// 19. Derived stats in a pure helper
// ------------------------------------------------------------
// In utils/stats.js, write a PURE function
// getStats(applications) that returns:
//   { total, interviewing, offers, rejected, offerRate, message }
// where message is:
//   - "Add your first application 📝" if total is 0
//   - "You got an offer! 🎉" if offers > 0
//   - otherwise "Keep going! 💪"
//
// Use it in BOTH the Header ("3 applications · 1 interviewing")
// and the Footer, with NO extra useState anywhere.
//
// Why put it in a separate pure function instead of inside a
// component?
// ------------------------------------------------------------
function getStats(applications) {}

// ------------------------------------------------------------
// 20. Capstone: Job Application Tracker
// ------------------------------------------------------------
// Finish the app from the mockup:
//   - search + status filter (derived list), selecting and
//     deselecting, add / delete / change status, interview rounds
//     (nested immutable updates)
//   - reusable ui components (Button, Box, StatusBadge) built
//     with children
//   - theme and auth through Context, and NO prop drilling
//     deeper than 2 levels
//   - stats from getStats, one component per file, and
//     handleX/onX naming
//
// Then practise this interview question out loud:
// "Walk me through how you decided where each piece of state
// lives in this app." Mention minimal state, derived state,
// lifting state up, composition vs Context, and why you didn't
// need Redux.
// ------------------------------------------------------------
export default function App() {
  return null;
}
