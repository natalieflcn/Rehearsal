// React practice: splitting components, composition and reusable components (20 exercises)
// ------------------------------------------------------------
// You'll refactor a messy "Course Finder" app and then build a
// fully reusable <StarRating /> component that you could publish
// as a package.
//
// SETUP:
//   npm create vite@latest course-finder -- --template react
//   cd course-finder && npm install && npm run dev
// (Exercise 17 uses a second project with the react-ts template.)
// ------------------------------------------------------------

import { useState } from "react";

// ------------------------------------------------------------
// GIVEN DATA
// ------------------------------------------------------------
const courses = [
  {
    id: "c1",
    title: "JavaScript: The Hard Parts",
    hours: 12,
    level: "intermediate",
    rating: 4.8,
  },
  {
    id: "c2",
    title: "React From Zero",
    hours: 20,
    level: "beginner",
    rating: 4.6,
  },
  {
    id: "c3",
    title: "Node & Express APIs",
    hours: 15,
    level: "beginner",
    rating: 4.4,
  },
  {
    id: "c4",
    title: "SQL for Developers",
    hours: 8,
    level: "beginner",
    rating: 4.7,
  },
];

// ------------------------------------------------------------
// GIVEN: one giant component that does everything
// You'll take it apart in Part 1.
// ------------------------------------------------------------
function MessyApp() {
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState([]);
  const [isOpen1, setIsOpen1] = useState(true);
  const [isOpen2, setIsOpen2] = useState(true);

  const results = courses.filter((c) =>
    c.title.toLowerCase().includes(query.toLowerCase()),
  );
  const totalHours = saved.reduce((sum, c) => sum + c.hours, 0);
  const avgRating = saved.length
    ? saved.reduce((s, c) => s + c.rating, 0) / saved.length
    : 0;

  return (
    <>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "1rem",
          background: "#6741d9",
        }}
      >
        <div style={{ fontWeight: 700 }}>🎓 Course Finder</div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search courses..."
        />
        <p>
          Found <strong>{results.length}</strong> results
        </p>
      </nav>
      <main style={{ display: "flex", gap: "2rem", padding: "1rem" }}>
        <div style={{ flex: 1, border: "1px solid #ccc" }}>
          <button onClick={() => setIsOpen1((o) => !o)}>
            {isOpen1 ? "–" : "+"}
          </button>
          {isOpen1 && (
            <ul>
              {results.map((c) => (
                <li
                  key={c.id}
                  onClick={() =>
                    !saved.some((s) => s.id === c.id) &&
                    setSaved((s) => [...s, c])
                  }
                >
                  <h3>{c.title}</h3>
                  <p>
                    ⏱ {c.hours}h · {c.level} · ⭐ {c.rating}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div style={{ flex: 1, border: "1px solid #ccc" }}>
          <button onClick={() => setIsOpen2((o) => !o)}>
            {isOpen2 ? "–" : "+"}
          </button>
          {isOpen2 && (
            <>
              <div>
                <h2>My study plan</h2>
                <p>
                  #️⃣ {saved.length} courses · ⏱ {totalHours}h · ⭐{" "}
                  {avgRating.toFixed(1)}
                </p>
              </div>
              <ul>
                {saved.map((c) => (
                  <li key={c.id}>
                    <h3>{c.title}</h3>
                    <button
                      onClick={() =>
                        setSaved((s) => s.filter((x) => x.id !== c.id))
                      }
                    >
                      ❌
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </main>
    </>
  );
}

// ============================================================
// PART 1: SPLITTING COMPONENTS
// ============================================================

// ------------------------------------------------------------
// 1. Splitting up the giant component
// ------------------------------------------------------------
// Render MessyApp first and check that it works. Then split it
// into components. For EACH new component, write which of the 4
// criteria justified it:
//   1) logical separation of content/layout
//   2) reusability
//   3) responsibilities and complexity
//   4) personal coding style
//
// Notice that the two panels are almost the same. What does
// that tell you?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 2. Presentational, stateful or structural?
// ------------------------------------------------------------
// Label every component from exercise 1 as:
//   - PRESENTATIONAL: no state, just props → UI (e.g. Logo, NumResults)
//   - STATEFUL: has its own state (e.g. Search? Box?)
//   - STRUCTURAL: layout or "page" components that mostly
//     arrange other components (e.g. NavBar, Main)
//
// Do any of them fit two categories? Should the `query` state
// live in Search itself or higher up? Explain using who NEEDS it.
// ------------------------------------------------------------

// ------------------------------------------------------------
// 3. Too many props  (refactoring)
// ------------------------------------------------------------
// This component is a sign that something's wrong:
//
//   <CourseCard
//     id={c.id} title={c.title} hours={c.hours} level={c.level} rating={c.rating}
//     isSaved={isSaved} onSave={handleSave} onRemove={handleRemove}
//     showRating={true} showLevel={true} compact={false} highlight={query}
//   />
//
// Refactor it three ways and compare them:
//   a) pass the whole `course` object instead of its fields
//   b) split it into CourseCard (display) + SaveButton (action),
//      composed with children
//   c) replace the boolean "show" flags with a `variant` prop
//      ("full" | "compact")
// Which one would you ship? Is there a perfect number of props?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 4. Can you split too much?
// ------------------------------------------------------------
// A teammate split the stats line into:
//   <Stats><StatItem><Emoji>#️⃣</Emoji><Value>{count}</Value><Label>courses</Label></StatItem>...</Stats>
//
// a) What problems does this cause (jumping between files,
//    naming, passing props through, readability)?
// b) Merge it back into something sensible.
// c) Write your OWN short rule for "too big" vs "too small". How
//    does "personal coding style" come in?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 5. Pulling out a reusable Search
// ------------------------------------------------------------
// Pull the input out of the NavBar into
// Search({ query, onQueryChange, placeholder = "Search..." }).
//   - turn NavBar into a STRUCTURAL component that takes
//     children:
//       <NavBar><Logo /><Search ... /><NumResults ... /></NavBar>
//   - reuse Search a second time to filter the study plan
//     panel. Did you have to change Search at all?
// ------------------------------------------------------------
function Search({ query, onQueryChange, placeholder = "Search..." }) {
  return null;
}

// ============================================================
// PART 2: COMPOSITION
// ============================================================

// ------------------------------------------------------------
// 6. children vs element props
// ------------------------------------------------------------
// Build the collapsible panel from MessyApp TWO ways:
//   a) Box({ children }):
//        <Box><CourseList ... /></Box>
//   b) BoxWithElement({ element }):
//        <BoxWithElement element={<CourseList ... />} />
//
// Both work, so why is (a) the preferred style? When do element
// props make MORE sense? (Hint: what if a component has several
// "holes" to fill?)
// ------------------------------------------------------------
function Box({ children }) {
  return null;
}
function BoxWithElement({ element }) {
  return null;
}

// ------------------------------------------------------------
// 7. Several slots: a Modal
// ------------------------------------------------------------
// Write Modal({ title, children, actions, onClose }):
//   - title → the header
//   - children → the body
//   - actions → the footer (e.g. a couple of buttons)
//
// Use it for a "Remove course?" confirmation that has
// <Button>Cancel</Button> and <Button variant="danger">Remove</Button>
// in actions.
//
// Modal knows NOTHING about courses. Why is that the goal?
// ------------------------------------------------------------
function Modal({ title, children, actions, onClose }) {
  return null;
}

// ------------------------------------------------------------
// 8. Fixing prop drilling with composition
// ------------------------------------------------------------
// Imagine NumResults is deep inside the nav:
//   App → NavBar → NavRight → ResultsArea → NumResults (needs `results`)
// and NavBar, NavRight and ResultsArea just pass `results` along.
//
// Restructure it so App builds <NumResults results={results} />
// and passes it in as children, so the three middle components
// never see `results`. Count the props you removed.
//
// Interview follow-up: composition vs Context. When is
// composition enough?
// ------------------------------------------------------------

// ============================================================
// PART 3: A REUSABLE <StarRating /> COMPONENT
// ============================================================
// Build it in its own file, StarRating.jsx, as if strangers will
// use it. It should need NO changes to work in different apps.

// ------------------------------------------------------------
// 9. A static version
// ------------------------------------------------------------
// StarRating({ maxRating = 5 }) renders maxRating stars (use
// Array.from) and a number next to them. Write a separate
// PRESENTATIONAL Star({ full, onRate }) that renders a filled or
// empty star SVG (or ★ / ☆ to start).
//
// Why give maxRating a default? What happens with
// <StarRating /> if you don't?
// ------------------------------------------------------------
function Star({ full, onRate, onHoverIn, onHoverOut, color, size }) {
  return null;
}

// ------------------------------------------------------------
// 10. Interactivity: click and hover
// ------------------------------------------------------------
// Add two pieces of state:
//   - rating: set when a star is clicked
//   - tempRating: set on onMouseEnter, cleared on onMouseLeave
// Stars fill up to tempRating while hovering, otherwise up to
// rating. The number shows tempRating || rating || "".
//
// Which component owns the state, StarRating or Star? Why
// should Star stay presentational?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 11. Making it configurable with default props
// ------------------------------------------------------------
// Add these props, ALL with sensible defaults in the
// destructuring:
//   color = "#fcc419", size = 48, className = "",
//   messages = [], defaultRating = 0
//
// If messages.length === maxRating, show the message instead of
// the number:
//   <StarRating maxRating={5} messages={["Terrible", "Bad", "Okay", "Good", "Amazing"]} />
//
// Then try:
//   <StarRating />
//   <StarRating maxRating={10} size={24} color="red" />
//   <StarRating className="test" defaultRating={3} />
// Does every one of them work with NO changes to StarRating?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 12. Style objects: outside or inside the component?
// ------------------------------------------------------------
// StarRating needs three style objects:
//   containerStyle = { display: "flex", alignItems: "center", gap: "16px" }
//   starContainerStyle = { display: "flex" }
//   textStyle = { lineHeight: "1", margin: "0", color, fontSize: `${size / 1.5}px` }
//
// a) Move the ones you CAN outside the component. Why is that
//    better?
// b) Which one CAN'T move outside, and why?
// c) Bonus: in MessyApp, which inline style objects could have
//    lived outside the component?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 13. Giving the rating back to the parent
// ------------------------------------------------------------
// The parent needs to know the rating (e.g. to save "Your
// rating: 4" with a course), but the state lives INSIDE
// StarRating.
//   - add an onSetRating callback prop and call it whenever the
//     user clicks a star
//   - in the parent, keep `userRating` in state and show
//     "You rated this course 4 stars"
//   - what should the default for onSetRating be, so that
//     <StarRating /> still works without it? (Compare
//     onSetRating = () => {} with calling it as onSetRating?.(r).)
//
// Bonus: support a "controlled" mode. If a `value` prop is
// passed, use it instead of the internal rating. Which real
// HTML element works the same way?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 14. Initializing state from props
// ------------------------------------------------------------
// StarRating does useState(defaultRating).
//   a) In the parent, render <StarRating defaultRating={dr} /> and
//      add a button that changes dr from 3 to 5. Does the
//      component update? Why not?
//   b) Is that a bug? Why do so many components name these props
//      defaultX or initialX (like <input defaultValue>)?
//   c) If a parent DOES need to reset the stars, give two ways to
//      do it (remember `key`, and the controlled mode from 13).
// ------------------------------------------------------------

// ------------------------------------------------------------
// 15. Default value traps  (debugging)
// ------------------------------------------------------------
// Explain the problem with each one and fix it:
//
//   a) function StarRating({ maxRating }) {
//        return Array.from({ length: maxRating }, ...);  // <StarRating /> renders nothing
//      }
//
//   b) function StarRating({ maxRating = 5, size = "48" }) {
//        const style = { width: size * 1.2 };  // works by accident. Why is it risky?
//      }
//
//   c) function StarRating({ onSetRating }) {
//        function handleRating(r) { setRating(r); onSetRating(r); }  // crashes when?
//      }
//
//   d) function Tags({ tags = [] }) {
//        useEffect(() => { console.log("tags changed"); }, [tags]);  // logs on EVERY render. Why?
//      }
// ------------------------------------------------------------

// ============================================================
// PART 4: TYPE CHECKING PROPS
// ============================================================

// ------------------------------------------------------------
// 16. PropTypes, and why they're fading out
// ------------------------------------------------------------
// a) Install prop-types and add StarRating.propTypes for each
//    prop: number, string, array, func, plus one isRequired.
// b) Pass maxRating="ten". In React 19, does the console warn
//    you? Look up what happened to propTypes in React 19.
// c) In one or two sentences: what problem were propTypes
//    solving, and what replaced them in most teams?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 17. TypeScript props
// ------------------------------------------------------------
// Create a react-ts project (npm create vite@latest -- --template react-ts)
// and convert StarRating to StarRating.tsx:
//   - write a StarRatingProps type: optional props with ?,
//     messages as string[], onSetRating as (rating: number) => void
//   - keep the defaults in the destructuring
//   - type Star's props too, including `full: boolean`
//
// Now pass maxRating="ten" and forget a required prop. Where do
// you see the error, and WHEN (while you type, when you build, or
// when the app runs)? Why do teams prefer that?
// ------------------------------------------------------------

// ------------------------------------------------------------
// 18. Designing a component's API
// ------------------------------------------------------------
// For every StarRating prop, decide: REQUIRED, OPTIONAL WITH A
// DEFAULT, or OPTIONAL WITHOUT ONE. Justify each choice.
// Then write a short JSDoc comment above StarRating that explains
// how to use it, as if it were going on npm.
//
// Interview follow-up: "What makes a component reusable?"
// Answer with 3 concrete things you did in Part 3.
// ------------------------------------------------------------

// ============================================================
// PART 5: PUT IT TO THE TEST
// ============================================================

// ------------------------------------------------------------
// 19. The reuse test
// ------------------------------------------------------------
// Use your StarRating in three completely different places,
// WITHOUT editing StarRating.jsx:
//   a) rating a course in the study plan (5 stars, saved per
//      course)
//   b) "How confident do you feel?" for interview topics (5
//      stars, messages ["😰", "😟", "😐", "🙂", "😎"], green, small)
//   c) a 10-star "How was your mock interview?" in a modal from
//      exercise 7, with a defaultRating of 7
//
// If you HAD to edit StarRating to make one of these work, what
// was missing from its API? Fix the API, not the special case.
// ------------------------------------------------------------

// ------------------------------------------------------------
// 20. Capstone: Course Finder, cleaned up
// ------------------------------------------------------------
// Rebuild MessyApp so that:
//   - every component has one clear job, and you can label it
//     presentational, stateful or structural
//   - NavBar, Main and Box are structural and composed with
//     children; Modal uses slots
//   - Search and StarRating are reused in more than one place
//   - no component takes more than ~6 props
//   - static style objects live outside the components, and
//     props have sensible defaults
//   - bonus: everything is converted to TypeScript
//
// Then practise explaining it out loud: "How do you decide when
// to split a component?" and "How would you make a component
// reusable for other teams?" Use examples from YOUR code.
// ------------------------------------------------------------
export default function App() {
  return null;
}
