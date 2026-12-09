// React practice: fundamentals (20 exercises)
// ------------------------------------------------------------
// You'll build a small "Junior Dev Job Board" one piece at a time.
//
// SETUP (exercise 1 walks you through it):
//   npm create vite@latest job-board -- --template react
//   cd job-board && npm install && npm run dev
// Then copy this file into src/ and render <App /> from main.jsx.
// Fill in each component under its exercise. Put components in
// their own files whenever an exercise asks you to.
// ------------------------------------------------------------

import { Fragment, useState } from "react";

// ------------------------------------------------------------
// GIVEN DATA: use this in every exercise
// ------------------------------------------------------------
export const jobs = [
  {
    id: "j1",
    title: "Junior Frontend Developer",
    company: "Coquí Labs",
    salary: 62000,
    remote: true,
    tags: ["React", "CSS"],
    featured: true,
    postedDaysAgo: 1,
  },
  {
    id: "j2",
    title: "Full-Stack Engineer I",
    company: "Isla Tech",
    salary: 70000,
    remote: false,
    tags: ["Node", "React", "SQL"],
    featured: false,
    postedDaysAgo: 4,
  },
  {
    id: "j3",
    title: "Software Engineer Intern",
    company: "Bayamón Bytes",
    salary: null,
    remote: true,
    tags: ["JavaScript"],
    featured: false,
    postedDaysAgo: 0,
  },
  {
    id: "j4",
    title: "Junior Backend Developer",
    company: "Caribe Cloud",
    salary: 65000,
    remote: false,
    tags: ["Node", "Express", "MongoDB"],
    featured: true,
    postedDaysAgo: 9,
  },
];

// ============================================================
// 1. Project setup and the entry point
// ------------------------------------------------------------
// Create the project with Vite (the commands are at the top of
// this file). Open src/main.jsx and find:
//   - where createRoot is imported from, and which DOM element
//     it uses
//   - <StrictMode>
// Then replace the starter App with an <h1> that says
// "Junior Dev Job Board".
//
// Interview follow-ups:
//   - What does StrictMode do, and does it ALSO run in production?
//   - Why did tutorials use create-react-app, and why do new
//     projects use Vite (or a framework like Next.js) now?
// ============================================================

// ============================================================
// 2. What JSX really is
// ------------------------------------------------------------
// Without running anything, write the plain JavaScript (React
// createElement calls) that this JSX turns into:
//
//   <div className="job">
//     <h2>{title}</h2>
//     <JobCard company="Isla Tech" />
//   </div>
//
// Then answer:
//   a) Which tool does this conversion, and when does it happen
//      (in the browser, or before)?
//   b) How does React know <h2> is an HTML tag and <JobCard> is
//      a component? What happens if you name a component jobCard?
//   c) Why do we write className instead of class, and htmlFor
//      instead of for?
// ============================================================

// ============================================================
// 3. Fix the broken JSX  (debugging)
// ------------------------------------------------------------
// This component has at least 6 bugs. Find and fix all of them
// (write the fixed version below the comment):
//
//   function header() {
//     const today = new Date().toLocaleDateString();
//     return
//       <h1 class="header__title">Junior Dev Job Board</h1>
//       <label for="search">Search</label>
//       <input id="search" type="text">
//       <img src="/logo.png" alt="logo">
//       <p style="color: gray">Updated {today}</p>
//   }
// ============================================================
function Header() {
  return null;
}

// ============================================================
// 4. JavaScript inside JSX: expressions vs statements
// ------------------------------------------------------------
// a) Which of these can go inside { } in JSX? Explain each one.
//      {jobs.length}
//      {if (jobs.length > 0) "Hiring!"}
//      {jobs.length > 0 ? "Hiring!" : "No jobs"}
//      {for (const job of jobs) job.title}
//      {jobs.map((job) => job.title)}
//      {`${jobs.length} open roles`}
//      {{ count: jobs.length }}
//
// b) Write a Footer component. Before its return, work out
//    whether "hiring hours" are open (8:00–17:00) with plain JS.
//    It renders "We're hiring until 5:00 PM. Apply today!" or
//    "Applications reopen at 8:00 AM."
// ============================================================
function Footer() {
  return null;
}

// ============================================================
// 5. Props
// ------------------------------------------------------------
// Write JobCard. It DESTRUCTURES its props right in the
// parameter list: { title, company, salary, remote, tags }.
// For now it shows the title, the company, the salary formatted
// as "$62,000" and the tags joined with " · ".
//
// Render two JobCards in App by hand (no map yet). Pass:
//   - strings as normal attributes
//   - a NUMBER (salary), a BOOLEAN (remote) and an ARRAY (tags).
//     What do you need for those?
//
// Does the order of the props matter?
// ============================================================
function JobCard({ title, company, salary, remote, tags }) {
  return null;
}

// ============================================================
// 6. Props are read-only  (debugging)
// ------------------------------------------------------------
// This component "works", but it breaks a core React rule. Find
// the rule, explain why it matters (think one-way data flow and
// pure functions), and fix it so it shows the same output without
// changing anything it doesn't own.
//
//   function SalaryBadge(props) {
//     props.salary = props.salary + 5000;    // add the signing bonus
//     props.tags.push("Bonus");
//     return <span>${props.salary} · {props.tags.join(", ")}</span>;
//   }
// ============================================================
function SalaryBadge({ salary, tags }) {
  return null;
}

// ============================================================
// 7. Rendering lists with map and key
// ------------------------------------------------------------
// Write JobList. It takes a `jobs` prop and renders one
// <JobCard> per job inside a <ul>. Pass all the job fields to
// JobCard (try the spread syntax {...job} too).
//
// a) What does React warn about in the console if you leave out
//    key? Which value should be the key here, and why NOT the
//    array index?
// b) Someone wrote this. Why does nothing render?
//      <ul>{jobs.forEach((job) => <JobCard {...job} />)}</ul>
// c) Inside JobCard, also render the tags as a list of <li>
//    "pills". What's a good key for them?
// ============================================================
function JobList({ jobs }) {
  return null;
}

// ============================================================
// 8. Where does the key go?  (debugging)
// ------------------------------------------------------------
// React still warns about keys here. Why? Fix it.
//
//   function JobList({ jobs }) {
//     return (
//       <ul>
//         {jobs.map((job) => (
//           <JobCard {...job} />
//         ))}
//       </ul>
//     );
//   }
//   function JobCard(props) {
//     return <li key={props.id}>{props.title}</li>;
//   }
//
// Bonus: why can't JobCard read props.key?
// ============================================================

// ============================================================
// 9. Conditional rendering with &&
// ------------------------------------------------------------
// a) In JobCard, show a "🌴 Remote" badge only when remote is
//    true.
// b) In JobCard, show a "🆕 New" badge only when postedDaysAgo
//    is less than 2.
// c) Bug hunt: this shows a stray "0" on the page when there
//    are no jobs. Why? Give two ways to fix it.
//      {jobs.length && <JobList jobs={jobs} />}
// ============================================================

// ============================================================
// 10. The ternary operator and conditional classes
// ------------------------------------------------------------
// In JobCard:
//   a) show the formatted salary, or "Salary not listed" when
//      it's null
//   b) give the card the class "job-card job-card--featured" when
//      featured is true, and just "job-card" otherwise. Write it
//      with a ternary and with a template literal.
//   c) show "Posted today", "Posted 1 day ago" or "Posted X days
//      ago". Would a nested ternary be readable here, or should
//      it be a helper function above the return?
// ============================================================

// ============================================================
// 11. Early returns (multiple returns)
// ------------------------------------------------------------
// Give JobList two new props: `isLoading` and `error`.
//   - if isLoading: return <p>Loading jobs...</p>
//   - if error: return <p className="error">⛔ {error}</p>
//   - if jobs is empty: return a friendly empty state
//   - otherwise: return the list
// Use if statements BEFORE the main return, not one huge
// ternary.
//
// Why can't you write an if/else INSIDE the JSX?
// ============================================================

// ============================================================
// 12. Fragments
// ------------------------------------------------------------
// You're switching to a table layout. Write JobRow, which
// returns the <td> cells for one job (title, company, salary).
//
//   <table><tbody>
//     {jobs.map((job) => <tr key={job.id}><JobRow {...job} /></tr>)}
//   </tbody></table>
//
// a) Why does wrapping the cells in a <div> break the table
//    (check the Elements tab)?
// b) Fix it with <>...</>.
// c) Now render a <dt>/<dd> PAIR for each job in a <dl>, inside
//    a map. The short <> syntax can't take a key, so what do you
//    use instead?
// ============================================================
function JobRow({ title, company, salary }) {
  return null;
}

// ============================================================
// 13. Splitting into components and the component tree
// ------------------------------------------------------------
// Here's one giant App. Split it into small components (each in
// its own file in src/components/) and draw the component tree
// (as ASCII art or on paper).
//
//   function App() {
//     return (
//       <div className="app">
//         <header>
//           <img src="/logo.png" alt="" />
//           <h1>Junior Dev Job Board</h1>
//           <nav><a href="#jobs">Jobs</a> <a href="#tips">Tips</a></nav>
//         </header>
//         <main>
//           <section id="stats">
//             <p>{jobs.length} jobs</p>
//             <p>{jobs.filter((j) => j.remote).length} remote</p>
//           </section>
//           <ul id="jobs">{/* ...the job cards... */}</ul>
//           <aside id="tips"><h2>Interview tip</h2><p>Talk while you code.</p></aside>
//         </main>
//         <footer>© 2026</footer>
//       </div>
//     );
//   }
//
// What are your rules for deciding something should be its own
// component? What would be TOO many components?
// ============================================================

// ============================================================
// 14. Never DECLARE a component inside another component
// ------------------------------------------------------------
// Using components inside other components (nesting them in JSX)
// is normal. DECLARING one inside another's body is the bug:
//
//   function JobList({ jobs }) {
//     function JobItem({ job }) {         // 🚩
//       return <li>{job.title}</li>;
//     }
//     return <ul>{jobs.map((j) => <JobItem key={j.id} job={j} />)}</ul>;
//   }
//
// a) Move JobItem to the top level and pass it what it needs.
// b) Explain what goes wrong with the version above every time
//    JobList re-renders. (Hint: React sees a brand-new component
//    type each time. What happens to its DOM and its state?)
// ============================================================

// ============================================================
// 15. Composition with children
// ------------------------------------------------------------
// a) Write a reusable Card({ title, children }). It renders a
//    bordered box with an optional <h3> title, and puts whatever
//    you write BETWEEN its tags inside it:
//      <Card title="Interview tip"><p>Talk while you code.</p></Card>
//
// b) Write a Button({ variant = "primary", children }) that you
//    can use as <Button>Apply</Button> and
//    <Button variant="secondary">Save</Button>.
//
// c) Use Card for the tips aside AND for every job card. Why is
//    `children` better than passing a `content` prop with JSX in it?
// ============================================================
function Card({ title, children }) {
  return null;
}
function Button({ variant = "primary", children }) {
  return null;
}

// ============================================================
// 16. Inline styles
// ------------------------------------------------------------
// a) Style the Header's <h1> with an inline style object. Why
//    double curly braces, and why fontSize instead of font-size?
// b) Write SalaryBar({ salary, max = 80000 }). It renders a bar
//    whose WIDTH is salary / max as a percentage, and whose
//    color is green above 65,000 and orange otherwise. This is
//    where inline styles make sense, because the values are
//    calculated.
// c) When should you NOT use inline styles?
// ============================================================
function SalaryBar({ salary, max = 80000 }) {
  return null;
}

// ============================================================
// 17. CSS files vs CSS Modules
// ------------------------------------------------------------
// a) Create JobCard.css with a .title class, import it, and use
//    className. Then create Footer.css that ALSO defines .title
//    differently. What happens to JobCard, and why?
// b) Fix it by renaming them to JobCard.module.css and
//    Footer.module.css, and using styles.title. Look at the
//    class names in DevTools. What changed?
// c) Apply TWO module classes to one element, one of them
//    conditional (featured).
//
// Interview follow-up: compare plain CSS, CSS Modules, styled
// components and Tailwind. Which would you pick for a new
// project, and why? (There isn't one right answer. Explain
// your reasoning.)
// ============================================================

// ============================================================
// 18. Props vs state
// ------------------------------------------------------------
// Add a SaveButton to each JobCard. Clicking it toggles between
// "☆ Save" and "★ Saved". Use useState.
//
// Then make a two-column list ("props" vs "state") of EVERY piece
// of data in the app so far: title, salary, saved, the jobs
// array, isLoading, and so on. Explain each choice in one line.
//
// What actually happens when state changes? Why does
// `saved = true` (without the setter) do nothing on screen?
// ============================================================
function SaveButton() {
  return null;
}

// ============================================================
// 19. One-way data flow: lifting state up
// ------------------------------------------------------------
// Add a "Remote only" checkbox in a Filters component above the
// list. When it's checked, JobList shows only remote jobs.
//
// Rules:
//   - Filters and JobList are SIBLINGS, so where does the
//     `remoteOnly` state need to live?
//   - Filters gets the value AND a function to change it as props
//   - JobList only gets the already filtered jobs
//   - don't copy the filtered list into state. Work it out while
//     rendering.
//
// Data only flows down, so how does Filters "talk to" its
// parent?
// ============================================================
function Filters({ remoteOnly, onToggleRemote }) {
  return null;
}

// ============================================================
// 20. Capstone: the finished job board
// ------------------------------------------------------------
// Put it all together in App:
//   - Header, Filters, JobList (with loading, empty and error
//     states), Footer
//   - JobCards built with Card, showing badges, a conditional
//     featured class, a SalaryBar and a SaveButton
//   - a stats line: "4 jobs · 2 remote · 2 featured" (worked
//     out with filter while rendering)
//   - a text search box that filters by title or company
//     (case-insensitive), working together with "Remote only"
//   - every component in its own file, with destructured props,
//     correct keys and no mutated props
//
// Then practise explaining it out loud, like in an interview:
// draw the component tree, point to where each piece of state
// lives and why, and say how data gets from App down to a single
// badge.
// ============================================================
export default function App() {
  return null;
}
