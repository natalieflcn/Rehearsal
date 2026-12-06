<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DOM Practice: 20 Exercises</title>
  <!--
    HOW TO USE
    Open this file in your browser and keep DevTools open (Console + Elements).
    The page below is your practice area. Write your answers in the <script>
    at the bottom of the file. Each exercise is a comment block there.
    You don't need to change the HTML or CSS unless an exercise asks you to.
  -->
  <style>
    :root {
      --color-primary: #5ec576;
      --color-text: #333;
      --color-bg: #fff;
    }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, sans-serif; color: var(--color-text); background: var(--color-bg); }
    body.dark { --color-text: #eee; --color-bg: #222; }

    .nav { display: flex; justify-content: space-between; align-items: center; padding: 1rem 2rem; background: var(--color-bg); z-index: 10; }
    .nav.sticky { position: fixed; top: 0; left: 0; right: 0; box-shadow: 0 2px 8px rgba(0,0,0,.15); }
    .nav__links { display: flex; gap: 1.5rem; list-style: none; margin: 0; padding: 0; }
    .nav__link { color: inherit; text-decoration: none; transition: opacity .2s; }
    .nav__logo { height: 40px; transition: opacity .2s; }

    .header { min-height: 60vh; padding: 2rem; display: flex; flex-direction: column; justify-content: center; gap: 1rem; }
    .header h1 { margin: 0; }
    .btn { background: var(--color-primary); border: none; padding: .6rem 1.2rem; border-radius: 99px; cursor: pointer; font: inherit; }
    .btn--text { background: none; text-decoration: underline; padding: 0; }

    .section { padding: 6rem 2rem; border-top: 1px solid #ddd; min-height: 80vh; transition: opacity .8s, transform .8s; }
    .section--hidden { opacity: 0; transform: translateY(6rem); }

    .cookie-message { background: #37383d; color: #fff; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; }

    .features { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
    .features__img { width: 100%; height: auto; }
    .lazy-img { filter: blur(20px); }

    .operations__tab-container { display: flex; gap: 1rem; margin-bottom: 1rem; }
    .operations__tab { transform: translateY(0); transition: transform .2s; }
    .operations__tab--active { transform: translateY(-6px); outline: 2px solid var(--color-text); }
    .operations__content { display: none; padding: 1rem; border: 1px dashed #aaa; }
    .operations__content--active { display: block; }

    .todo-list { padding-left: 1.2rem; }
    .todo-list li { margin: .4rem 0; }
    .todo-list li.done span { text-decoration: line-through; opacity: .6; }

    .box { padding: 1.5rem; border: 2px solid; }
    #outer { border-color: crimson; }
    #middle { border-color: royalblue; }
    #inner { border-color: seagreen; }

    .family { display: flex; gap: .5rem; padding: 0; list-style: none; }
    .family li { padding: .5rem 1rem; border: 1px solid #aaa; }
  </style>
</head>
<body>
  <nav class="nav">
    <img src="https://picsum.photos/id/1062/80/80" alt="" class="nav__logo" id="logo" data-version-number="3.0" designer="Ana" />
    <ul class="nav__links">
      <li class="nav__item"><a class="nav__link" href="#section--1">Features</a></li>
      <li class="nav__item"><a class="nav__link" href="#section--2">Operations</a></li>
      <li class="nav__item"><a class="nav__link" href="#section--3">Events</a></li>
      <li class="nav__item"><a class="nav__link btn" href="#">Open account</a></li>
    </ul>
    <button class="btn btn--text" id="theme-toggle">🌙 Dark mode</button>
  </nav>

  <header class="header">
    <h1>DOM practice bank</h1>
    <p>A pretend landing page to practice on.</p>
    <button class="btn btn--text btn--scroll-to">Learn more ↓</button>
  </header>

  <section class="section" id="section--1">
    <h2>Features</h2>
    <div class="features">
      <img src="https://picsum.photos/id/1015/40/25" data-src="https://picsum.photos/id/1015/800/500" alt="Feature 1" class="features__img lazy-img" />
      <img src="https://picsum.photos/id/1016/40/25" data-src="https://picsum.photos/id/1016/800/500" alt="Feature 2" class="features__img lazy-img" />
      <img src="https://picsum.photos/id/1018/40/25" data-src="https://picsum.photos/id/1018/800/500" alt="Feature 3" class="features__img lazy-img" />
    </div>

    <h3>To-do list</h3>
    <form id="todo-form">
      <input id="todo-input" placeholder="New task" />
      <button class="btn">Add</button>
    </form>
    <ul class="todo-list">
      <li class="item"><span>Review closures</span> <button class="todo__delete">✕</button></li>
      <li class="item"><span>Practice event delegation</span> <button class="todo__delete">✕</button></li>
    </ul>

    <h3>Comments</h3>
    <input id="comment-input" placeholder='Try typing: <img src=x onerror="alert(1)">' size="45" />
    <button class="btn" id="comment-btn">Post</button>
    <div id="comments"></div>
  </section>

  <section class="section" id="section--2">
    <h2>Operations</h2>
    <div class="operations">
      <div class="operations__tab-container">
        <button class="btn operations__tab operations__tab--1 operations__tab--active" data-tab="1">Transfers</button>
        <button class="btn operations__tab operations__tab--2" data-tab="2">Loans</button>
        <button class="btn operations__tab operations__tab--3" data-tab="3">Closing</button>
      </div>
      <div class="operations__content operations__content--1 operations__content--active">
        <h4>Transfer money instantly</h4><p>Send money to anyone, anywhere.</p>
      </div>
      <div class="operations__content operations__content--2">
        <h4>Get a loan</h4><p>Low rates, decided in minutes.</p>
      </div>
      <div class="operations__content operations__content--3">
        <h4>Close your account</h4><p>No fees, no questions.</p>
      </div>
    </div>

    <h3>Family tree</h3>
    <ul class="family">
      <li>Oldest</li>
      <li id="me">Me</li>
      <li>Youngest</li>
    </ul>
  </section>

  <section class="section" id="section--3">
    <h2>Events</h2>
    <div class="box" id="outer">outer
      <div class="box" id="middle">middle
        <div class="box" id="inner">inner (click me)</div>
      </div>
    </div>
    <p><button class="btn" id="claim-btn">Claim your welcome bonus (works once)</button></p>
  </section>

  <script>
    // ==========================================================
    // DOM practice: 20 exercises
    // Write each answer under its comment block. Check your work
    // in the browser and in the DevTools console.
    // ==========================================================


    // ----------------------------------------------------------
    // 1. Warm-up: live vs static collections
    // ----------------------------------------------------------
    // Select every to-do item twice:
    //   - once with document.querySelectorAll('.item')
    //   - once with document.getElementsByClassName('item')
    // Then create a new <li class="item"> and append it to
    // .todo-list. Log the .length of both collections. Why is one
    // number different?
    //
    // Interview follow-ups (answer these out loud):
    //   - What's the difference between DOMContentLoaded and load?
    //   - What do <script defer> and <script async> do? Which one
    //     keeps scripts in order?
    //   - Why does this script work at the bottom of <body>, but
    //     might not work in <head> without defer?


    // ----------------------------------------------------------
    // 2. Selecting elements
    // ----------------------------------------------------------
    // Log each of these with the right selector:
    //   a) the whole <html> element, the <head> and the <body>
    //   b) the element with id "section--2", selected two ways
    //   c) how many .section elements there are
    //   d) the first .nav__link and the LAST .nav__link
    //      (hint: :last-child, or turn the NodeList into an array)


    // ----------------------------------------------------------
    // 3. Creating, inserting and removing elements
    // ----------------------------------------------------------
    // Build a cookie banner using JavaScript only:
    //   - document.createElement('div') with the class "cookie-message"
    //   - its content: some text plus a button "Got it!" with the
    //     class "btn btn--close-cookie"
    //   - put it into .header with prepend(), then try append(),
    //     before() and after(), and see where each one puts it
    //   - clicking "Got it!" removes the banner with .remove()
    //
    // Bonus: what happens if you prepend AND append the same
    // element? How would you show it in both places? (cloneNode)


    // ----------------------------------------------------------
    // 4. insertAdjacentHTML
    // ----------------------------------------------------------
    // Write renderTodo(text). It adds a new <li class="item"> (with
    // a <span> and a delete button, like the existing ones) to the
    // TOP of .todo-list using insertAdjacentHTML.
    // Hook it up to #todo-form so that submitting the form adds the
    // task, clears the input, and DOESN'T reload the page.
    //
    // Then try all four positions (beforebegin, afterbegin,
    // beforeend, afterend) on the list, and describe where each
    // one puts the HTML.


    // ----------------------------------------------------------
    // 5. innerHTML vs textContent (security)
    // ----------------------------------------------------------
    // When you click #comment-btn, add the input's text to
    // #comments as a new <p>.
    //   a) Do it with innerHTML first, and post the placeholder
    //      text. What happens?
    //   b) Fix it with createElement + textContent.
    //
    // Interview follow-up: what's XSS? When is it safe to use
    // innerHTML or insertAdjacentHTML?


    // ----------------------------------------------------------
    // 6. Inline styles and computed styles
    // ----------------------------------------------------------
    // Pick the .header element:
    //   a) give it a light background colour with element.style
    //   b) log header.style.height. Why is it empty?
    //   c) use getComputedStyle to read its real height, then make
    //      it 40px TALLER (hint: the value is a string like "512px")


    // ----------------------------------------------------------
    // 7. CSS custom properties
    // ----------------------------------------------------------
    // Write setPrimaryColor(color). It changes --color-primary on
    // the root element so every .btn updates at once.
    //   setPrimaryColor('orangered');
    // Then write getPrimaryColor(), which reads the current value.
    //
    // Interview follow-up: why is one variable better than
    // updating every button's style?


    // ----------------------------------------------------------
    // 8. Attributes and data attributes
    // ----------------------------------------------------------
    // For #logo:
    //   a) log logo.alt and logo.className, then set a useful alt text
    //   b) log logo.designer, then logo.getAttribute('designer').
    //      Why is one of them undefined?
    //   c) log logo.src and logo.getAttribute('src'). Do the same
    //      for the first .nav__link's href. What's the difference?
    //   d) read data-version-number through .dataset. (What happens
    //      to the property name?) Then add a new data attribute
    //      data-loaded="true" using dataset.


    // ----------------------------------------------------------
    // 9. classList: dark mode
    // ----------------------------------------------------------
    // Make #theme-toggle switch the "dark" class on <body>. The
    // button's text should say "☀️ Light mode" or "🌙 Dark mode"
    // depending on the current theme. (Hint: classList.toggle
    // returns a boolean, or use classList.contains.)
    //
    // Bonus: remember the choice in localStorage and apply it when
    // the page loads.


    // ----------------------------------------------------------
    // 10. Smooth scrolling
    // ----------------------------------------------------------
    // Clicking .btn--scroll-to should scroll smoothly to #section--1.
    //   a) do it with scrollIntoView({ behavior: 'smooth' })
    //   b) log section1.getBoundingClientRect() and window.scrollY
    //      before scrolling, then do it again with
    //      window.scrollTo({ top, behavior: 'smooth' }).
    //      Why do you have to add window.scrollY?


    // ----------------------------------------------------------
    // 11. Bubbling and capturing
    // ----------------------------------------------------------
    // Add a click listener to #outer, #middle and #inner. Each one
    // logs its own id.
    //   a) Click "inner". In what order do the logs appear, and why?
    //   b) Pass true (or { capture: true }) as the third argument
    //      to #outer only. How does the order change?
    //   c) Call e.stopPropagation() inside #middle's handler. Which
    //      logs disappear? Why is stopPropagation usually not a
    //      good idea in real apps?


    // ----------------------------------------------------------
    // 12. e.target vs e.currentTarget
    // ----------------------------------------------------------
    // In ONE listener on #outer, log e.target.id, e.currentTarget.id
    // and this.id. Click each of the three boxes.
    //   - Which value changes depending on where you click?
    //   - When is `this` the same as e.currentTarget, and when
    //     isn't it? (Try an arrow function.)


    // ----------------------------------------------------------
    // 13. Event delegation: nav links
    // ----------------------------------------------------------
    // Make the nav links scroll smoothly to their sections, using
    // ONE listener on .nav__links (not one on every link):
    //   - stop the browser's default jump to the #hash
    //   - only react when the click came from a .nav__link
    //   - read the href and scroll to that section
    //   - ignore links whose href is just "#"
    //
    // Interview follow-up: what are two benefits of delegation?


    // ----------------------------------------------------------
    // 14. Event delegation: new elements
    // ----------------------------------------------------------
    // With one listener on .todo-list:
    //   - clicking a .todo__delete button removes its <li>
    //   - clicking the task text toggles the "done" class on its <li>
    // This must also work for tasks added with exercise 4, which
    // didn't exist when the page loaded. Use closest().
    //
    // Why would a separate listener on each button fail here?


    // ----------------------------------------------------------
    // 15. DOM traversal
    // ----------------------------------------------------------
    // Starting from #me (and no other selectors):
    //   a) log its parentElement, and the closest('.section')
    //   b) log previousElementSibling and nextElementSibling
    //   c) style every sibling EXCEPT #me (make them smaller or
    //      faded) by going up to the parent and through .children
    //   d) starting from .family, log its children,
    //      firstElementChild and lastElementChild
    //
    // Bonus: what's the difference between childNodes and children?


    // ----------------------------------------------------------
    // 16. Tabbed component
    // ----------------------------------------------------------
    // Make the Operations tabs work using event delegation on
    // .operations__tab-container:
    //   - clicking a tab (or anything inside it) activates it
    //   - guard clause: ignore clicks on the container's empty space
    //   - remove the active classes from every tab and content block
    //   - add operations__tab--active to the clicked tab
    //   - use its data-tab to show the matching
    //     .operations__content--N by adding
    //     operations__content--active


    // ----------------------------------------------------------
    // 17. Passing arguments to handlers with bind
    // ----------------------------------------------------------
    // When the mouse is over a .nav__link, fade every OTHER link
    // AND the logo to opacity 0.5. Put them back to 1 when the
    // mouse leaves.
    //   - use ONE handler function, handleHover(e), for both events
    //   - use delegation on .nav (mouseover / mouseout)
    //   - pass the opacity with bind, so that inside the handler
    //     `this` is the opacity:
    //       nav.addEventListener('mouseover', handleHover.bind(0.5));
    //
    // Why can't you write
    // addEventListener('mouseover', handleHover(e, 0.5))?


    // ----------------------------------------------------------
    // 18. Removing event listeners
    // ----------------------------------------------------------
    // #claim-btn should only work once. On the first click, log
    // "Bonus claimed!" and change the button text; later clicks do
    // nothing.
    //   a) do it with removeEventListener. Why does it fail if you
    //      pass an anonymous function to addEventListener?
    //   b) do it again with the { once: true } option.
    //
    // Interview follow-up: in a React component, why do you remove
    // listeners in the useEffect cleanup function?


    // ----------------------------------------------------------
    // 19. IntersectionObserver: reveal on scroll + sticky nav
    // ----------------------------------------------------------
    // a) Reveal sections: add .section--hidden to every .section
    //    with JavaScript (so the content still shows if JS is
    //    off). Then use an IntersectionObserver (threshold 0.15)
    //    to remove the class when a section comes into view.
    //    Unobserve each section once it's been revealed.
    //
    // b) Sticky nav: observe .header. When the header is NO LONGER
    //    visible, add .sticky to .nav, and remove it when the
    //    header comes back. Use a negative rootMargin equal to the
    //    nav's height (from getBoundingClientRect) so the nav
    //    sticks right as the header disappears behind it.
    //
    // Interview follow-up: why is this better than listening for
    // the scroll event?


    // ----------------------------------------------------------
    // 20. Lazy-loading images
    // ----------------------------------------------------------
    // The .lazy-img elements start with tiny, blurry src images.
    // Using an IntersectionObserver:
    //   - when an image comes into view, swap its src for its
    //     data-src
    //   - remove the .lazy-img (blur) class only after the new
    //     image fires its "load" event, so a slow connection
    //     never shows a sharp, half-loaded image
    //   - stop observing each image once it's loaded
    //   - start loading a little before the image scrolls into
    //     view (rootMargin: '200px')
    //
    // Check it in DevTools → Network with throttling set to "Slow 4G".


  </script>
</body>
</html>