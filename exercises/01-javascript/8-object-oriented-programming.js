// JavaScript OOP practice: 20 exercises
// ------------------------------------------------------------
// Fill in each TODO, then run:   node tests.js
// Run a single exercise:         node tests.js 7
// Check the answer key:          node tests.js solutions
//
// Don't rename anything that's exported at the bottom of this file,
// because the tests look things up by those names.
// ------------------------------------------------------------

const todo = () => {
  throw new Error("TODO: not implemented yet");
};

// ============================================================
// 1. Constructor functions + prototype methods
// ------------------------------------------------------------
// Write a constructor function `Person(firstName, birthYear)` that
// stores both values on the instance.
// Add `calcAge(currentYear)` so that every Person shares ONE copy
// of it. Don't define it inside the constructor.
//
// Interview follow-up: why is defining methods inside the
// constructor a bad idea?
// ============================================================
function Person(firstName, birthYear) {
  todo();
}

// ============================================================
// 2. What does `new` actually do?
// ------------------------------------------------------------
// Write `myNew(Constructor, ...args)`. It should behave like
// `new Constructor(...args)` without using the `new` keyword:
//   1. create a new empty object
//   2. link it to Constructor.prototype
//   3. call Constructor with `this` set to that object
//   4. return the object (unless the constructor returned its
//      own object; in that case return that one)
//
// Interview follow-up: why can't an arrow function be used as a
// constructor?
// ============================================================
function myNew(Constructor, ...args) {
  todo();
}

// ============================================================
// 3. Own vs inherited properties
// ------------------------------------------------------------
// Write `splitProps(obj)`. It returns { own: [...], inherited: [...] }
// and sorts every enumerable key of obj into one of those two
// arrays, keeping the order you find them in.
//
//   const parent = { a: 1 };
//   const child = Object.create(parent);
//   child.b = 2;
//   splitProps(child) // { own: ['b'], inherited: ['a'] }
//
// Hint: for...in visits inherited keys too.
// ============================================================
function splitProps(obj) {
  todo();
}

// ============================================================
// 4. Walking the prototype chain
// ------------------------------------------------------------
// Write `getPrototypeChain(obj)`. It returns the constructor name
// of every prototype above obj, stopping at null.
//
//   getPrototypeChain([1, 2])              // ['Array', 'Object']
//   getPrototypeChain(new Map())           // ['Map', 'Object']
//   getPrototypeChain(Object.create(null)) // []
//
// Interview follow-up: where does [].filter come from, and
// what's at the very top of the chain?
// ============================================================
function getPrototypeChain(obj) {
  todo();
}

// ============================================================
// 5. ES6 classes
// ------------------------------------------------------------
// Write a CLASS `Car` (use class syntax, not a constructor function):
//   - constructor(make, speed)
//   - accelerate(): adds 10 to speed and returns the new speed
//   - brake(): subtracts 5 from speed (never below 0) and returns it
//
// Interview follow-up: are classes hoisted? Which mode does a
// class body always run in?
// ============================================================
class Car {
  // TODO
}

// ============================================================
// 6. Getters and setters
// ------------------------------------------------------------
// Write a class `User(fullName, birthYear)`:
//   - a `fullName` SETTER that throws an Error if the name has no
//     space in it (e.g. "Ana" is invalid, "Ana Diaz" is valid)
//   - a `fullName` GETTER that returns the stored name
//   - an `age` GETTER that's computed from the current year
//
// Hint: store the value in `this._fullName`. If you assign to
// `this.fullName` inside the setter, what happens?
// ============================================================
class User {
  // TODO
}

// ============================================================
// 7. Static methods
// ------------------------------------------------------------
// Write a class `Temperature(celsius)`:
//   - a `fahrenheit` getter
//   - a STATIC method `fromFahrenheit(f)` that returns a new
//     Temperature instance
//
//   Temperature.fromFahrenheit(212).celsius // 100
//   new Temperature(0).fromFahrenheit       // undefined (not on instances!)
// ============================================================
class Temperature {
  // TODO
}

// ============================================================
// 8. Inheritance with Object.create()
// ------------------------------------------------------------
// PersonProto is done for you. Make StudentProto:
//   - its prototype must be PersonProto
//   - init(firstName, birthYear, course): reuse PersonProto.init
//     for the first two fields, then set course
//   - introduce(): returns "Hi, I'm <firstName> and I study <course>"
//
//   const s = Object.create(StudentProto);
//   s.init('Ana', 2000, 'CS');
//   s.calcAge(2026); // 26 (inherited from PersonProto)
// ============================================================
const PersonProto = {
  init(firstName, birthYear) {
    this.firstName = firstName;
    this.birthYear = birthYear;
  },
  calcAge(currentYear) {
    return currentYear - this.birthYear;
  },
};

const StudentProto = {}; // TODO: replace with the correct setup

// ============================================================
// 9. Inheritance with constructor functions
// ------------------------------------------------------------
// Animal is done for you. Make `Dog(name, breed)` inherit from it:
//   - reuse Animal for the name (hint: .call)
//   - link Dog.prototype to Animal.prototype (hint: Object.create)
//   - fix Dog.prototype.constructor (why does it need fixing?)
//   - add fetch(): returns "<name> fetches the ball!"
// ============================================================
function Animal(name) {
  this.name = name;
}
Animal.prototype.speak = function () {
  return `${this.name} makes a sound`;
};

function Dog(name, breed) {
  todo();
}

// ============================================================
// 10. extends and super
// ------------------------------------------------------------
// Account is done for you. Write `SavingsAccount extends Account`:
//   - constructor(owner, balance, rate): use super for owner and balance
//   - addInterest(): deposits balance * rate and returns the new balance
//   - describe(): OVERRIDE it so it returns the parent's text plus
//     " (<rate * 100>% interest)", e.g. "Ana: $100 (5% interest)".
//     Use super.describe() instead of copying the parent's code.
// ============================================================
class Account {
  constructor(owner, balance = 0) {
    this.owner = owner;
    this.balance = balance;
  }
  deposit(amount) {
    this.balance += amount;
    return this.balance;
  }
  describe() {
    return `${this.owner}: $${this.balance}`;
  }
}

class SavingsAccount extends Account {
  // TODO
}

// ============================================================
// 11. Polymorphism
// ------------------------------------------------------------
// Shape is done for you. Write `Circle(radius)` and
// `Rectangle(width, height)`, both extending Shape, and have each
// one override area().
// Then write `totalArea(shapes)`, which adds up the areas of a
// mixed array WITHOUT checking which kind of shape each one is.
// ============================================================
class Shape {
  area() {
    throw new Error("area() must be implemented by a subclass");
  }
}

class Circle extends Shape {
  // TODO
}

class Rectangle extends Shape {
  // TODO
}

function totalArea(shapes) {
  todo();
}

// ============================================================
// 12. Encapsulation: private fields and methods
// ------------------------------------------------------------
// Write a class `BankAccount(owner, pin)`:
//   - PRIVATE fields #balance (starts at 0) and #pin
//   - a PRIVATE method #verifyPin(pin)
//   - deposit(amount): throws if amount <= 0
//   - withdraw(amount, pin): throws "Wrong PIN" or "Insufficient funds"
//   - getBalance(): the only way to read the balance from outside
//   - make deposit and withdraw return `this`, so that
//     acc.deposit(100).withdraw(30, 1234) works
//
// After this, account.balance should be undefined.
// ============================================================
class BankAccount {
  // TODO
}

// ============================================================
// 13. Method chaining
// ------------------------------------------------------------
// Write a class `QueryBuilder` with select(...fields), from(table),
// where(condition) and build(). Each where() call adds a condition,
// and multiple conditions are joined with " AND ".
//
//   new QueryBuilder()
//     .select('name', 'age')
//     .from('users')
//     .where('age > 18')
//     .where("country = 'PR'")
//     .build();
//   // "SELECT name, age FROM users WHERE age > 18 AND country = 'PR'"
//
// With no select(), use "*". With no where(), leave out the
// WHERE part.
// ============================================================
class QueryBuilder {
  // TODO
}

// ============================================================
// 14. `this` inside event handlers  (debugging)
// ------------------------------------------------------------
// FakeButton acts like a DOM element: when it's clicked, it calls
// the handler with `this` set to the BUTTON. Counter has a bug:
// clicking doesn't increase counter.count. Fix Counter only, and
// leave FakeButton alone.
// ============================================================
class FakeButton {
  #handlers = [];
  addEventListener(type, handler) {
    if (type === "click") this.#handlers.push(handler);
  }
  click() {
    this.#handlers.forEach((handler) => handler.call(this));
  }
}

class Counter {
  count = 0; // a public field
  constructor(button) {
    button.addEventListener("click", this.increment); // 🐛
  }
  increment() {
    this.count++;
  }
}

// ============================================================
// 15. call, apply and bind
// ------------------------------------------------------------
// Use lufthansa.book for all three. Don't copy the method onto
// the other airline.
//   - bookWithCall(airline, flightNum, passenger): use .call
//   - bookWithApply(airline, [flightNum, passenger]): use .apply
//   - makeBooker(airline, flightNum): use .bind to return a function
//     that only needs the passenger name (partial application)
// ============================================================
const lufthansa = {
  name: "Lufthansa",
  bookings: [],
  book(flightNum, passenger) {
    const booking = `${passenger} on ${this.name} ${flightNum}`;
    this.bookings.push(booking);
    return booking;
  },
};

function bookWithCall(airline, flightNum, passenger) {
  todo();
}
function bookWithApply(airline, args) {
  todo();
}
function makeBooker(airline, flightNum) {
  todo();
}

// ============================================================
// 16. Guard clauses (refactoring)
// ------------------------------------------------------------
// Rewrite validateWorkout with flat guard clauses (early returns)
// so there's no nesting. It must return exactly the same results
// as the nested version below.
//
//   function validateWorkout({ type, distance, duration, cadence }) {
//     if (type === "running" || type === "cycling") {
//       if (Number.isFinite(distance) && distance > 0) {
//         if (Number.isFinite(duration) && duration > 0) {
//           if (type === "running") {
//             if (cadence > 0) {
//               return null;
//             } else {
//               return "Running needs a positive cadence";
//             }
//           }
//           return null;
//         } else {
//           return "Duration must be a positive number";
//         }
//       } else {
//         return "Distance must be a positive number";
//       }
//     } else {
//       return "Unknown workout type";
//     }
//   }
// ============================================================
function validateWorkout({ type, distance, duration, cadence }) {
  todo();
}

// ============================================================
// 17. instanceof, by hand
// ------------------------------------------------------------
// Write `myInstanceOf(obj, Constructor)` without using `instanceof`.
// Walk up obj's prototype chain and check whether any link is
// Constructor.prototype. Primitives (5, "hi", null) return false.
// ============================================================
function myInstanceOf(obj, Constructor) {
  todo();
}

// ============================================================
// 18. localStorage and class instances
// ------------------------------------------------------------
// Workout is done for you. `storage` works like localStorage:
// it has setItem, getItem and removeItem.
//   - saveWorkouts(storage, workouts): store them under "workouts"
//   - loadWorkouts(storage): return them as REAL Workout instances,
//     so that .pace still works. Return [] if nothing is saved.
//   - clearWorkouts(storage): remove the key
//
// Interview follow-up: why doesn't JSON.parse alone give you back
// Workout instances?
// ============================================================
class Workout {
  constructor(
    distance,
    duration,
    id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  ) {
    this.distance = distance; // km
    this.duration = duration; // min
    this.id = id;
  }
  get pace() {
    return this.duration / this.distance; // min/km
  }
}

function saveWorkouts(storage, workouts) {
  todo();
}
function loadWorkouts(storage) {
  todo();
}
function clearWorkouts(storage) {
  todo();
}

// ============================================================
// 19. Rendering HTML with template literals
// ------------------------------------------------------------
// - renderWorkout(workout): return an HTML string for an <li> that
//   has class "workout" and data-id="<id>", and that shows the
//   distance, the duration and the pace rounded to 1 decimal place.
//   (In the browser you'd pass this to
//   list.insertAdjacentHTML('afterbegin', html).)
// - findWorkoutById(workouts, id): use the unique id to find
//   one workout.
// ============================================================
function renderWorkout(workout) {
  todo();
}
function findWorkoutById(workouts, id) {
  todo();
}

// ============================================================
// 20. Capstone: App class
// ------------------------------------------------------------
// This one puts it all together. Write a class `App(storage)`:
//   - a private #workouts array, loaded from storage when the
//     App is created (reuse your exercise 18 functions)
//   - addWorkout(distance, duration):
//       guard clause: throw if either value isn't a positive number
//       create a Workout (each one gets a unique id)
//       save to storage through a private #persist() method
//       return this, so you can chain calls
//   - a `workouts` getter that returns a COPY of the array, so that
//     outside code can't push to the private array
// ============================================================
class App {
  // TODO
}

// TODO -- with question 20, just trying to prevent errors
// module.exports = {
//   Person,
//   myNew,
//   splitProps,
//   getPrototypeChain,
//   Car,
//   User,
//   Temperature,
//   PersonProto,
//   StudentProto,
//   Animal,
//   Dog,
//   Account,
//   SavingsAccount,
//   Shape,
//   Circle,
//   Rectangle,
//   totalArea,
//   BankAccount,
//   QueryBuilder,
//   FakeButton,
//   Counter,
//   lufthansa,
//   bookWithCall,
//   bookWithApply,
//   makeBooker,
//   validateWorkout,
//   myInstanceOf,
//   Workout,
//   saveWorkouts,
//   loadWorkouts,
//   clearWorkouts,
//   renderWorkout,
//   findWorkoutById,
//   App,
// };
