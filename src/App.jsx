import { useState, useEffect, useRef } from "react";

// ─── CONSTANTS ────────────────────────────────────────────────────────────────

const MODULES = [
  {
    id: "why-js",
    title: "Why JavaScript Exists",
    icon: "⚡",
    xp: 100,
    color: "from-yellow-500 to-orange-500",
    accent: "#f59e0b",
    lesson: {
      what: "JavaScript is a programming language born in 1995 to make web pages interactive. Before JS, websites were just static documents — like digital newspapers you could only read.",
      why: "Every button click, animation, live search, or notification you see on the web is powered by JavaScript. It's the only language browsers understand natively for interactivity.",
      analogy: "Think of HTML as a house's skeleton, CSS as the paint and furniture, and JavaScript as the electricity — it makes everything actually work and respond to you.",
      code: `// Your first JavaScript!
console.log("Hello, World! ⚡");

// JS can respond to user actions
document.getElementById("btn").addEventListener("click", () => {
  alert("You clicked me! JS is running! 🎉");
});

// JS can change the page live
document.title = "I changed the tab title with JS!";`,
      tryIt: "Open your browser's DevTools (F12), click Console, and type: alert('ThunderLearn is ⚡') — then press Enter!",
      mistakes: [
        "Thinking JavaScript is the same as Java — they're completely different languages",
        "Expecting JS to work without a browser or runtime environment",
        "Forgetting that browsers read JS files in the order they're linked",
      ],
      quiz: [
        { q: "What year was JavaScript created?", options: ["1990", "1995", "2000", "2005"], answer: 1 },
        { q: "What makes JS unique among web languages?", options: ["It's the fastest", "Browsers understand it natively", "It's easiest to learn", "It was made by Google"], answer: 1 },
        { q: "Which analogy best describes JavaScript's role?", options: ["The skeleton", "The paint", "The electricity", "The roof"], answer: 2 },
      ],
    },
  },
  {
    id: "variables",
    title: "Variables",
    icon: "📦",
    xp: 150,
    color: "from-purple-500 to-violet-600",
    accent: "#8b5cf6",
    lesson: {
      what: "Variables are named containers that store data. You give them a name, and you can put values in them — then use that name later to access or change the value.",
      why: "Without variables, you'd have to hardcode every value. Imagine building a game where the score is always '0' and can never change. Variables make your code dynamic and reusable.",
      analogy: "Variables are like labeled boxes in a warehouse. 'const' is a sealed box (can't be replaced), 'let' is an open box (can be swapped), and 'var' is an old box with confusing rules — avoid it.",
      code: `// const — value can't be reassigned
const userName = "Aditya";
const PI = 3.14159;

// let — value can change
let score = 0;
let isLoggedIn = false;

// Updating a let variable
score = score + 10;
console.log(score); // 10

// Template literals — embed variables in strings
console.log(\`Hello, \${userName}! Your score: \${score}\`);
// → Hello, Aditya! Your score: 10

// var — avoid this in modern JS
var oldStyle = "not recommended";`,
      tryIt: "In your console, type: let myName = 'YourName'; then: console.log(`I am ${myName}`); See your name appear!",
      mistakes: [
        "Using var instead of let/const — var has confusing scoping rules",
        "Trying to reassign a const variable — this throws an error",
        "Naming variables with spaces (use camelCase: myVariable, not my variable)",
        "Using reserved words like 'let', 'const', or 'return' as variable names",
      ],
      quiz: [
        { q: "Which keyword creates a variable that CAN'T be reassigned?", options: ["let", "var", "const", "set"], answer: 2 },
        { q: "What will score be after: let score = 5; score = score + 3;", options: ["5", "3", "8", "Error"], answer: 2 },
        { q: "Which naming style is correct for JavaScript variables?", options: ["my_variable", "MyVariable", "myVariable", "my-variable"], answer: 2 },
      ],
    },
  },
  {
    id: "data-types",
    title: "Data Types",
    icon: "🧬",
    xp: 150,
    color: "from-emerald-500 to-teal-600",
    accent: "#10b981",
    lesson: {
      what: "Data types define what kind of value a variable holds. JavaScript has 7 primitive types: String, Number, Boolean, Null, Undefined, BigInt, and Symbol — plus Objects for complex data.",
      why: "Knowing data types prevents bugs. Adding a number to a string gives '510' not 15. Understanding types lets you control exactly how your data behaves.",
      analogy: "Data types are like containers in a kitchen: a glass holds liquids (Numbers), a container holds text (Strings), a light switch is on/off (Boolean), an empty box is null/undefined.",
      code: `// String — text in quotes
const name = "ThunderLearn";
const message = 'Hello World';
const template = \`Hi \${name}!\`;  // template literal

// Number — integers and decimals
const age = 21;
const price = 9.99;
const negative = -5;

// Boolean — only true or false
const isAwesome = true;
const isDone = false;

// Null — intentional empty value
const selectedItem = null;

// Undefined — declared but no value assigned
let futureValue;
console.log(futureValue); // undefined

// Check the type of any value
console.log(typeof name);      // "string"
console.log(typeof age);       // "number"
console.log(typeof isAwesome); // "boolean"
console.log(typeof null);      // "object" (JS quirk!)`,
      tryIt: "In console: typeof 42, typeof 'hello', typeof true, typeof null — what does each return?",
      mistakes: [
        "typeof null returns 'object' — this is a historic JS bug, null is NOT an object",
        "Confusing undefined (never assigned) with null (intentionally empty)",
        "Mixing types accidentally: '5' + 5 = '55' not 10 (string + number = concatenation)",
      ],
      quiz: [
        { q: "What is the typeof 'ThunderLearn'?", options: ["text", "string", "word", "char"], answer: 1 },
        { q: "What does typeof null return?", options: ["null", "undefined", "object", "error"], answer: 2 },
        { q: "Which is the correct Boolean value?", options: ["'true'", "True", "TRUE", "true"], answer: 3 },
      ],
    },
  },
  {
    id: "prim-nonprim",
    title: "Primitive vs Non-Primitive",
    icon: "🔬",
    xp: 200,
    color: "from-pink-500 to-rose-600",
    accent: "#ec4899",
    lesson: {
      what: "Primitives (String, Number, Boolean, Null, Undefined, BigInt, Symbol) are immutable values stored directly. Non-primitives (Objects, Arrays, Functions) are stored as references — multiple variables can point to the same object.",
      why: "This distinction explains one of JS's most confusing behaviors: why two seemingly equal objects aren't '===' equal, and why modifying an object in one variable changes it in another.",
      analogy: "Primitives are like printed photos — copying gives you an independent duplicate. Non-primitives are like Google Drive links — sharing a link means everyone sees the same document; if one person edits it, all see the change.",
      code: `// PRIMITIVES — copied by value
let a = 10;
let b = a;    // b gets a COPY of the value
b = 20;
console.log(a); // 10 — unchanged!
console.log(b); // 20

// NON-PRIMITIVES — copied by reference
let obj1 = { score: 100 };
let obj2 = obj1;  // obj2 points to SAME object
obj2.score = 999;
console.log(obj1.score); // 999 — obj1 also changed!

// Arrays behave the same way
let arr1 = [1, 2, 3];
let arr2 = arr1;
arr2.push(4);
console.log(arr1); // [1, 2, 3, 4] — both changed!

// To truly copy an array:
let arr3 = [...arr1]; // spread operator = independent copy
arr3.push(99);
console.log(arr1); // [1, 2, 3, 4] — safe!`,
      tryIt: "Try in console: let x = {name: 'A'}; let y = x; y.name = 'B'; console.log(x.name); — surprise!",
      mistakes: [
        "Assuming objects are copied when you assign them to a new variable — they share the reference",
        "Using === to compare two objects: {} === {} is always false (different references)",
        "Forgetting to use spread [...arr] or Object.assign() when you need an independent copy",
      ],
      quiz: [
        { q: "Which is a primitive type?", options: ["Array", "Object", "Function", "String"], answer: 3 },
        { q: "let a = {x:1}; let b = a; b.x = 5; What is a.x?", options: ["1", "5", "undefined", "Error"], answer: 1 },
        { q: "How do you make an independent copy of an array?", options: ["let b = a", "let b = a.copy()", "let b = [...a]", "let b = a.clone()"], answer: 2 },
      ],
    },
  },
  {
    id: "operators",
    title: "Operators",
    icon: "🧮",
    xp: 150,
    color: "from-blue-500 to-cyan-500",
    accent: "#3b82f6",
    lesson: {
      what: "Operators are symbols that perform actions on values. Arithmetic (+, -, *, /), Comparison (==, ===, >, <), Logical (&&, ||, !), and Assignment (=, +=, -=) are the main types.",
      why: "Operators are the verbs of your code. Without them, you can store values but can't do anything useful — no calculations, no comparisons, no decisions.",
      analogy: "Operators are like tools: + is a calculator, === is a judge, && is a committee that only approves if ALL members agree, || is a committee that approves if ANY member agrees.",
      code: `// Arithmetic Operators
console.log(10 + 5);   // 15
console.log(10 - 3);   // 7
console.log(4 * 6);    // 24
console.log(15 / 4);   // 3.75
console.log(15 % 4);   // 3 (remainder/modulo)
console.log(2 ** 8);   // 256 (exponent)

// Comparison (always returns boolean)
console.log(5 === 5);   // true  (strict: same value AND type)
console.log(5 == "5");  // true  (loose: converts types first)
console.log(5 !== "5"); // false (strict not-equal)
console.log(10 > 7);    // true

// Logical Operators
const age = 20;
const hasID = true;
console.log(age >= 18 && hasID); // true (both must be true)
console.log(age < 18 || hasID);  // true (at least one true)
console.log(!hasID);              // false (flips boolean)

// Assignment Operators
let score = 100;
score += 50;  // score = score + 50 → 150
score -= 20;  // score = score - 20 → 130
score *= 2;   // score = score * 2  → 260`,
      tryIt: "In console: What is 17 % 5? What is 2 ** 10? Is 0 == false? Is 0 === false?",
      mistakes: [
        "Using == instead of === — always use === for predictable comparisons",
        "Confusing = (assignment) with === (comparison): if (x = 5) always runs!",
        "Forgetting operator precedence: 2 + 3 * 4 = 14 not 20 (multiplication first)",
      ],
      quiz: [
        { q: "What does 17 % 5 return?", options: ["3", "2", "5", "17"], answer: 1 },
        { q: "Which operator is strict equality?", options: ["==", "=", "===", "!=="], answer: 2 },
        { q: "true && false evaluates to?", options: ["true", "false", "undefined", "0"], answer: 1 },
      ],
    },
  },
  {
    id: "type-conversion",
    title: "Type Conversion",
    icon: "🔄",
    xp: 175,
    color: "from-amber-500 to-yellow-500",
    accent: "#f59e0b",
    lesson: {
      what: "Type conversion changes a value from one type to another. It can be explicit (you do it intentionally) or implicit/coercion (JavaScript does it automatically, sometimes unexpectedly).",
      why: "JS's automatic type coercion is a source of legendary bugs. '5' + 5 = '55' but '5' - 5 = 0. Understanding this makes you bulletproof against sneaky runtime errors.",
      analogy: "Explicit conversion is like a translator you hire. Implicit coercion is like Google Translate guessing the language — usually works, sometimes hilariously wrong.",
      code: `// EXPLICIT conversion — you control it
Number("42")       // 42
Number("3.14")     // 3.14
Number("")         // 0
Number("hello")    // NaN (Not a Number)
Number(true)       // 1
Number(false)      // 0

String(42)         // "42"
String(true)       // "true"
String(null)       // "null"

Boolean(0)         // false
Boolean("")        // false
Boolean(null)      // false
Boolean(undefined) // false
Boolean("hello")   // true
Boolean(42)        // true

// IMPLICIT coercion — JS does it for you (be careful!)
"5" + 5     // "55" (+ with string = concatenation)
"5" - 5     // 0    (- converts "5" to number)
"5" * "2"   // 10   (both converted to numbers)
true + 1    // 2    (true becomes 1)
false + 1   // 1    (false becomes 0)
null + 1    // 1    (null becomes 0)

// Safe number parsing
parseInt("42px")    // 42 (stops at non-numeric)
parseFloat("3.14rem") // 3.14`,
      tryIt: "In console: typeof (5 + '5'), typeof ('5' - 5), Boolean(''), Boolean('0') — any surprises?",
      mistakes: [
        "Expecting '5' + 5 to equal 10 — the + operator concatenates if either operand is a string",
        "Not handling NaN — always check isNaN() before using parsed numbers",
        "Trusting == for comparisons that involve type coercion (use === instead)",
      ],
      quiz: [
        { q: "What does '5' + 5 produce?", options: ["10", "'55'", "55", "Error"], answer: 1 },
        { q: "What is Boolean('')?", options: ["true", "false", "null", "undefined"], answer: 1 },
        { q: "What does Number('hello') return?", options: ["0", "null", "NaN", "Error"], answer: 2 },
      ],
    },
  },
  {
    id: "conditions",
    title: "Conditions",
    icon: "🔀",
    xp: 175,
    color: "from-violet-500 to-purple-700",
    accent: "#7c3aed",
    lesson: {
      what: "Conditions let your code make decisions. Using if/else, else if, switch, and the ternary operator, your program can respond differently based on different situations.",
      why: "Every intelligent feature in software requires conditions. Login checks, permission systems, showing different content to different users, game logic — all conditionals.",
      analogy: "Conditions are like a traffic light system for your code. Green (if true): go this way. Red (else): take the other road. Multiple lights (else if): pick the right lane.",
      code: `// if / else if / else
const score = 85;

if (score >= 90) {
  console.log("Grade: A ⭐");
} else if (score >= 80) {
  console.log("Grade: B 👍");
} else if (score >= 70) {
  console.log("Grade: C 📚");
} else {
  console.log("Grade: F 😢");
}
// → Grade: B 👍

// Ternary operator — shorthand for simple if/else
const age = 20;
const status = age >= 18 ? "Adult 🎉" : "Minor 🚫";
console.log(status); // Adult 🎉

// Switch statement — great for multiple exact values
const day = "Monday";
switch (day) {
  case "Monday":
  case "Tuesday":
    console.log("Early week — let's go! 💪");
    break;
  case "Friday":
    console.log("Weekend incoming! 🎊");
    break;
  default:
    console.log("Another day, another lesson.");
}

// Nullish coalescing — handle null/undefined elegantly
const username = null;
console.log(username ?? "Guest"); // "Guest"`,
      tryIt: "Write: const myAge = 21; const canVote = myAge >= 18 ? 'Yes I can vote!' : 'Not yet'; console.log(canVote);",
      mistakes: [
        "Forgetting 'break' in switch cases — without it, execution falls through to the next case",
        "Using a single = in an if condition (assignment) instead of === (comparison)",
        "Overusing nested if/else — switch or early returns are often cleaner",
      ],
      quiz: [
        { q: "What is the ternary operator symbol?", options: ["if?", "? :", "?? :", "->"], answer: 1 },
        { q: "What happens if you forget 'break' in a switch case?", options: ["Syntax error", "It skips the case", "Execution falls through to next case", "Nothing"], answer: 2 },
        { q: "null ?? 'default' returns?", options: ["null", "'default'", "undefined", "false"], answer: 1 },
      ],
    },
  },
  {
    id: "loops",
    title: "Loops",
    icon: "🔁",
    xp: 200,
    color: "from-cyan-500 to-blue-600",
    accent: "#06b6d4",
    lesson: {
      what: "Loops repeat a block of code multiple times. for loops run a set number of times, while loops run until a condition is false, and for...of loops iterate over arrays elegantly.",
      why: "Without loops, you'd have to write 1000 console.log statements to print 1000 items. Loops make repetitive tasks effortless and scalable.",
      analogy: "A loop is like a factory conveyor belt — it processes each item (iteration) the same way until there are no items left (condition is false).",
      code: `// for loop — when you know how many times
for (let i = 1; i <= 5; i++) {
  console.log(\`Lesson \${i} complete! ✅\`);
}
// Lesson 1 complete! ✅ ... Lesson 5 complete! ✅

// while loop — when you don't know exact count
let xp = 0;
while (xp < 100) {
  xp += 20;
  console.log(\`XP: \${xp}\`);
}
// XP: 20, 40, 60, 80, 100

// for...of — cleanest way to loop arrays
const modules = ["Variables", "Loops", "Functions"];
for (const module of modules) {
  console.log(\`📚 Learning: \${module}\`);
}

// for...in — loop over object keys
const user = { name: "Aditya", xp: 500, level: 3 };
for (const key in user) {
  console.log(\`\${key}: \${user[key]}\`);
}

// break and continue
for (let i = 0; i < 10; i++) {
  if (i === 3) continue; // skip 3
  if (i === 7) break;    // stop at 7
  console.log(i); // 0,1,2,4,5,6
}`,
      tryIt: "Use a for loop to print the multiplication table of 7 (7x1 to 7x10) in the console!",
      mistakes: [
        "Off-by-one errors: for(i=0; i<=5; i++) runs 6 times (0,1,2,3,4,5), not 5",
        "Creating infinite loops by forgetting to update the loop variable",
        "Using for...in on arrays — it iterates over indices as strings, not values",
      ],
      quiz: [
        { q: "How many times does for(i=0; i<5; i++) run?", options: ["4", "5", "6", "0"], answer: 1 },
        { q: "Which loop is best for iterating array items?", options: ["for...in", "while", "for...of", "do...while"], answer: 2 },
        { q: "What does 'continue' do in a loop?", options: ["Stops the loop", "Skips current iteration", "Restarts the loop", "Breaks the program"], answer: 1 },
      ],
    },
  },
  {
    id: "strings",
    title: "Strings",
    icon: "🔤",
    xp: 175,
    color: "from-rose-500 to-pink-600",
    accent: "#f43f5e",
    lesson: {
      what: "Strings are sequences of characters used to represent text. JS strings are immutable — operations don't change the original, they return new strings. They come with dozens of built-in methods.",
      why: "Text manipulation is everywhere: user input, API data, UI rendering, validation. Mastering strings is mastering the most common data type you'll work with.",
      analogy: "A string is like a pearl necklace — each pearl is a character, positions are fixed (indexed from 0), and you can count, slice, or combine necklaces, but you can't change individual pearls.",
      code: `const course = "ThunderLearn JavaScript";

// Length
console.log(course.length); // 22

// Accessing characters (0-indexed)
console.log(course[0]);      // "T"
console.log(course.at(-1)); // "t" (last char)

// Case
console.log(course.toUpperCase()); // "THUNDERLEARN JAVASCRIPT"
console.log(course.toLowerCase()); // "thunderlearn javascript"

// Searching
console.log(course.includes("Learn"));    // true
console.log(course.indexOf("JavaScript")); // 13
console.log(course.startsWith("Thunder")); // true

// Extracting
console.log(course.slice(0, 11));    // "ThunderLearn"
console.log(course.slice(-10));      // "JavaScript"
console.log(course.substring(13));   // "JavaScript"

// Replacing
console.log(course.replace("JavaScript", "Python")); 
// "ThunderLearn Python"

// Splitting / Joining
const words = course.split(" ");
// ["ThunderLearn", "JavaScript"]
const rejoined = words.join(" — ");
// "ThunderLearn — JavaScript"

// Trimming whitespace
const messy = "  hello  ";
console.log(messy.trim()); // "hello"

// Template literals
const name = "Aditya";
const xp = 500;
console.log(\`\${name} has \${xp} XP! 🏆\`);`,
      tryIt: "In console: 'ThunderLearn'.split('').reverse().join('') — what does this do?",
      mistakes: [
        "Thinking strings are mutable — 'hello'[0] = 'H' silently fails in non-strict mode",
        "Forgetting strings are 0-indexed: 'hello'[0] is 'h' not 'e'",
        "Using + for multi-line strings — use template literals with backticks instead",
      ],
      quiz: [
        { q: "What index does the first character of a string have?", options: ["1", "-1", "0", "start"], answer: 2 },
        { q: "What does 'hello'.toUpperCase() return?", options: ["'hello'", "'Hello'", "'HELLO'", "Error"], answer: 2 },
        { q: "Which method checks if a string contains another string?", options: [".has()", ".contains()", ".includes()", ".find()"], answer: 2 },
      ],
    },
  },
  {
    id: "final-project",
    title: "Final Project",
    icon: "🏆",
    xp: 500,
    color: "from-yellow-400 via-orange-500 to-red-500",
    accent: "#f97316",
    lesson: {
      what: "Congratulations on making it to the final project! You'll combine everything you've learned — variables, data types, operators, conditions, loops, and strings — to build a fully functional Quiz Game.",
      why: "Building a real project cements your knowledge. Employers care about what you've built, not just what you've studied. This project goes in your GitHub portfolio.",
      analogy: "This is your first flight after flight school. All the individual lessons (takeoff, landing, navigation) combine into one complete skill. Time to fly solo!",
      code: `// 🏆 QUIZ GAME — Full Project
const questions = [
  {
    question: "What does typeof null return?",
    options: ["null", "undefined", "object", "string"],
    correct: 2
  },
  {
    question: "What is '5' + 5?",
    options: ["10", "55", "'55'", "Error"],
    correct: 2
  },
  {
    question: "Which is a primitive type?",
    options: ["Array", "Object", "Function", "Boolean"],
    correct: 3
  }
];

let score = 0;
let currentQ = 0;

function displayQuestion() {
  const q = questions[currentQ];
  console.log(\`\\nQ\${currentQ + 1}: \${q.question}\`);
  q.options.forEach((opt, i) => {
    console.log(\`\${i}: \${opt}\`);
  });
}

function checkAnswer(userAnswer) {
  const q = questions[currentQ];
  
  if (userAnswer === q.correct) {
    console.log("✅ Correct! +10 XP");
    score += 10;
  } else {
    const correct = q.options[q.correct];
    console.log(\`❌ Wrong! Answer was: \${correct}\`);
  }

  currentQ++;

  if (currentQ < questions.length) {
    displayQuestion();
  } else {
    const pct = Math.round((score / (questions.length * 10)) * 100);
    console.log(\`\\n🏆 Game Over! Score: \${score}/\${questions.length * 10} (\${pct}%)\`);
    
    if (pct === 100) console.log("Perfect score! You're a JS master! ⚡");
    else if (pct >= 70) console.log("Great job! Keep learning! 💪");
    else console.log("Review the lessons and try again! 📚");
  }
}

// Start the game!
displayQuestion();
// Then call: checkAnswer(2), checkAnswer(2), checkAnswer(3)`,
      tryIt: "Copy this code into your console and play the quiz! Then try adding 3 more questions from the ThunderLearn modules.",
      mistakes: [
        "Not saving your work — push it to GitHub immediately after completing",
        "Hardcoding values instead of using variables — make the game easily extendable",
        "Skipping error handling — what if the user enters a number out of range?",
      ],
      quiz: [
        { q: "You built a full JavaScript quiz game. What should you do next?", options: ["Nothing, it's done", "Push it to GitHub", "Delete the code", "Start over"], answer: 1 },
        { q: "Which concept makes the quiz scalable to 1000 questions?", options: ["Variables", "Loops + Arrays", "Strings", "Type conversion"], answer: 1 },
        { q: "What's the best way to solidify your learning?", options: ["Read more", "Watch videos", "Build more projects", "Take notes"], answer: 2 },
      ],
    },
  },
];

// ─── UTILS ────────────────────────────────────────────────────────────────────

function getProgress() {
  try {
    return JSON.parse(localStorage.getItem("thunderlearn_progress") || "{}");
  } catch {
    return {};
  }
}

function saveProgress(progress) {
  localStorage.setItem("thunderlearn_progress", JSON.stringify(progress));
}

function getTotalXP(progress) {
  return Object.values(progress).reduce((sum, v) => sum + (v.xp || 0), 0);
}

function getLevel(xp) {
  if (xp < 200) return { level: 1, title: "Spark ⚡" };
  if (xp < 500) return { level: 2, title: "Coder 💻" };
  if (xp < 900) return { level: 3, title: "Builder 🔧" };
  if (xp < 1400) return { level: 4, title: "Hacker 🛡️" };
  return { level: 5, title: "Thunder God 🌩️" };
}

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function ParticleField() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full opacity-20"
          style={{
            width: Math.random() * 4 + 1 + "px",
            height: Math.random() * 4 + 1 + "px",
            background: i % 3 === 0 ? "#a855f7" : i % 3 === 1 ? "#6366f1" : "#ec4899",
            left: Math.random() * 100 + "%",
            top: Math.random() * 100 + "%",
            animation: `float ${Math.random() * 10 + 8}s ease-in-out infinite`,
            animationDelay: Math.random() * 5 + "s",
          }}
        />
      ))}
    </div>
  );
}

function XPBar({ xp }) {
  const { level, title } = getLevel(xp);
  const thresholds = [0, 200, 500, 900, 1400, 2000];
  const curr = thresholds[level - 1];
  const next = thresholds[level] || 2000;
  const pct = Math.min(100, ((xp - curr) / (next - curr)) * 100);

  return (
    <div className="flex items-center gap-3">
      <div className="text-right hidden sm:block">
        <div className="text-xs text-purple-300 font-semibold">{title}</div>
        <div className="text-xs text-gray-400">Lv.{level}</div>
      </div>
      <div className="flex flex-col gap-1 min-w-[100px]">
        <div className="flex justify-between text-xs text-gray-400">
          <span>{xp} XP</span>
          <span>{next} XP</span>
        </div>
        <div className="h-2 bg-gray-700 rounded-full overflow-hidden w-28">
          <div
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-700"
            style={{ width: pct + "%" }}
          />
        </div>
      </div>
    </div>
  );
}

function Navbar({ page, setPage, totalXP }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 backdrop-blur-xl"
      style={{ background: "rgba(10,5,20,0.85)" }}>
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <button onClick={() => setPage("home")}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <span className="text-2xl">⚡</span>
          <span className="font-black text-xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent tracking-tight">
            ThunderLearn
          </span>
        </button>
        <div className="flex items-center gap-4">
          <XPBar xp={totalXP} />
          <button
            onClick={() => setPage(page === "home" ? "dashboard" : "home")}
            className="px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200"
            style={{
              background: page === "dashboard"
                ? "rgba(168,85,247,0.15)" : "linear-gradient(135deg,#7c3aed,#a855f7)",
              border: page === "dashboard" ? "1px solid rgba(168,85,247,0.4)" : "none",
              color: "#fff"
            }}>
            {page === "dashboard" ? "🏠 Home" : "📚 Learn JS"}
          </button>
        </div>
      </div>
    </nav>
  );
}

function StatCard({ icon, label, value, accent }) {
  return (
    <div className="rounded-2xl p-5 border border-white/10 text-center"
      style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(16px)" }}>
      <div className="text-3xl mb-1">{icon}</div>
      <div className="text-2xl font-black" style={{ color: accent }}>{value}</div>
      <div className="text-xs text-gray-400 mt-1">{label}</div>
    </div>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────

function HomePage({ setPage }) {
  const testimonials = [
    { name: "Riya Sharma", role: "CS Student, Pune", text: "ThunderLearn made variables actually click for me. The analogies are gold!", avatar: "👩‍💻" },
    { name: "Arjun Mehta", role: "Self-taught Dev", text: "The XP system kept me hooked. Finished the JS module in 3 days!", avatar: "🧑‍💻" },
    { name: "Priya Nair", role: "Bootcamp Grad", text: "Finally understood type coercion thanks to the Google Translate analogy!", avatar: "👩‍🎓" },
  ];

  const paths = [
    { icon: "⚡", title: "JavaScript", desc: "10 modules • Beginner friendly", tag: "Available Now", color: "from-purple-600 to-indigo-600" },
    { icon: "⚛️", title: "React", desc: "8 modules • Components & Hooks", tag: "Coming Soon", color: "from-blue-600 to-cyan-600" },
    { icon: "🗄️", title: "Node.js", desc: "7 modules • Backend basics", tag: "Coming Soon", color: "from-green-600 to-emerald-600" },
    { icon: "🎨", title: "CSS/Tailwind", desc: "9 modules • Design systems", tag: "Coming Soon", color: "from-pink-600 to-rose-600" },
  ];

  const features = [
    { icon: "🧠", title: "Learn by Doing", desc: "Every concept comes with real code examples you can run immediately in your browser." },
    { icon: "🎮", title: "XP & Leveling", desc: "Earn XP for every quiz and module completed. Level up from Spark to Thunder God." },
    { icon: "📱", title: "Study Anywhere", desc: "Fully responsive design. Learn on phone, tablet, or desktop — wherever you are." },
    { icon: "💡", title: "Why, Not Just What", desc: "We explain WHY each concept exists before HOW to use it. Understanding sticks." },
    { icon: "🔥", title: "Zero to Project", desc: "Every module ends with a final project you can show in your portfolio." },
    { icon: "⚡", title: "Instantly Relevant", desc: "Real analogies from Swiggy, Netflix, Instagram — not boring textbook examples." },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-20"
            style={{ background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)", filter: "blur(80px)" }} />
          <div className="absolute bottom-1/4 left-1/4 w-72 h-72 rounded-full opacity-15"
            style={{ background: "radial-gradient(circle, #ec4899 0%, transparent 70%)", filter: "blur(60px)" }} />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-8 border"
            style={{ background: "rgba(124,58,237,0.15)", borderColor: "rgba(124,58,237,0.4)", color: "#a78bfa" }}>
            ⚡ FREE • No signup required • Start instantly
          </div>
          <h1 className="text-5xl sm:text-7xl font-black mb-6 leading-none tracking-tighter">
            Learn to Code with{" "}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
              Thunder
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
            Master JavaScript from zero to portfolio-ready project. Interactive lessons, real code examples, XP rewards — built for students who mean business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setPage("dashboard")}
              className="px-8 py-4 rounded-2xl font-black text-lg transition-all duration-200 hover:scale-105 hover:brightness-110"
              style={{ background: "linear-gradient(135deg,#7c3aed,#a855f7,#ec4899)", boxShadow: "0 0 40px rgba(168,85,247,0.4)" }}>
              ⚡ Start Learning Free →
            </button>
            <button className="px-8 py-4 rounded-2xl font-bold text-lg border transition-all duration-200 hover:bg-white/5"
              style={{ borderColor: "rgba(255,255,255,0.2)", color: "#d1d5db" }}>
              Watch Demo
            </button>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            {["10 JS Modules", "XP System", "Quiz After Each Lesson", "Final Project"].map(t => (
              <span key={t} className="flex items-center gap-1.5">
                <span className="text-purple-400">✓</span> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Why ThunderLearn */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-black mb-4 tracking-tight">Why <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">ThunderLearn?</span></h2>
            <p className="text-gray-400 max-w-xl mx-auto">We obsessed over every lesson so you don't have to struggle with boring documentation.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div key={i} className="group rounded-2xl p-6 border border-white/8 transition-all duration-300 hover:border-purple-500/40 hover:bg-white/5"
                style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(16px)" }}>
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Paths */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-black mb-4 tracking-tight">Learning <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">Paths</span></h2>
            <p className="text-gray-400">Structured tracks from zero to hireable.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {paths.map((p, i) => (
              <div key={i}
                onClick={i === 0 ? () => setPage("dashboard") : undefined}
                className={`rounded-2xl p-6 border border-white/10 flex items-center gap-5 transition-all duration-300 ${i === 0 ? "cursor-pointer hover:scale-[1.02] hover:border-purple-500/50" : "opacity-60"}`}
                style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(16px)" }}>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl bg-gradient-to-br ${p.color} flex-shrink-0`}>
                  {p.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="font-bold text-white">{p.title}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                      style={{ background: i === 0 ? "rgba(168,85,247,0.25)" : "rgba(255,255,255,0.1)", color: i === 0 ? "#c4b5fd" : "#9ca3af" }}>
                      {p.tag}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400">{p.desc}</p>
                </div>
                {i === 0 && <span className="text-purple-400 text-lg">→</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-black mb-4 tracking-tight">Loved by <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">Learners</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <div key={i} className="rounded-2xl p-6 border border-white/10"
                style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(16px)" }}>
                <div className="text-purple-400 text-lg mb-3">★★★★★</div>
                <p className="text-gray-300 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{t.avatar}</span>
                  <div>
                    <div className="font-bold text-white text-sm">{t.name}</div>
                    <div className="text-xs text-gray-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="rounded-3xl p-12 border border-purple-500/30 relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, rgba(124,58,237,0.15), rgba(236,72,153,0.1))", backdropFilter: "blur(20px)" }}>
            <div className="absolute inset-0 opacity-20"
              style={{ background: "radial-gradient(circle at 50% 0%, #7c3aed, transparent 70%)" }} />
            <div className="relative z-10">
              <div className="text-5xl mb-4">⚡</div>
              <h2 className="text-3xl sm:text-4xl font-black mb-4 tracking-tight">Ready to Level Up?</h2>
              <p className="text-gray-300 mb-8">Join thousands of students learning JavaScript the right way. Start your first lesson — free, forever.</p>
              <button
                onClick={() => setPage("dashboard")}
                className="px-10 py-4 rounded-2xl font-black text-lg transition-all duration-200 hover:scale-105"
                style={{ background: "linear-gradient(135deg,#7c3aed,#ec4899)", boxShadow: "0 0 50px rgba(168,85,247,0.5)" }}>
                Start Learning Now — It's Free ⚡
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-gray-500 text-sm">
        <span className="text-purple-400 font-bold">⚡ ThunderLearn</span> — Built for learners, by learners. © 2025
      </footer>
    </div>
  );
}

// ─── QUIZ COMPONENT ───────────────────────────────────────────────────────────

function Quiz({ questions, onComplete }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const q = questions[current];

  function choose(idx) {
    if (selected !== null) return;
    setSelected(idx);
  }

  function next() {
    const newAnswers = [...answers, selected === q.answer];
    if (current + 1 < questions.length) {
      setAnswers(newAnswers);
      setCurrent(c => c + 1);
      setSelected(null);
    } else {
      setAnswers(newAnswers);
      setFinished(true);
      const score = newAnswers.filter(Boolean).length;
      onComplete(score, questions.length);
    }
  }

  if (finished) {
    const score = answers.filter(Boolean).length;
    return (
      <div className="text-center py-6">
        <div className="text-5xl mb-3">{score === questions.length ? "🏆" : score >= 2 ? "🎯" : "📚"}</div>
        <div className="text-2xl font-black text-white mb-1">{score}/{questions.length} Correct</div>
        <div className="text-gray-400 text-sm">{score === questions.length ? "Perfect! You nailed it!" : "Keep going — review the lesson if needed."}</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between text-xs text-gray-500 mb-4">
        <span>Question {current + 1}/{questions.length}</span>
        <span>{answers.filter(Boolean).length} correct so far</span>
      </div>
      <p className="text-white font-semibold mb-4 text-base leading-relaxed">{q.q}</p>
      <div className="grid gap-2">
        {q.options.map((opt, i) => {
          let bg = "rgba(255,255,255,0.05)";
          let border = "rgba(255,255,255,0.1)";
          let textColor = "#d1d5db";
          if (selected !== null) {
            if (i === q.answer) { bg = "rgba(34,197,94,0.15)"; border = "#22c55e"; textColor = "#86efac"; }
            else if (i === selected && selected !== q.answer) { bg = "rgba(239,68,68,0.15)"; border = "#ef4444"; textColor = "#fca5a5"; }
          } else if (selected === i) {
            bg = "rgba(168,85,247,0.2)"; border = "#a855f7";
          }
          return (
            <button key={i} onClick={() => choose(i)}
              className="text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 border"
              style={{ background: bg, borderColor: border, color: textColor }}>
              <span className="mr-2 opacity-50">{String.fromCharCode(65 + i)}.</span>{opt}
            </button>
          );
        })}
      </div>
      {selected !== null && (
        <button onClick={next}
          className="mt-4 w-full py-3 rounded-xl font-bold text-sm transition-all duration-200 hover:brightness-110"
          style={{ background: "linear-gradient(135deg,#7c3aed,#a855f7)" }}>
          {current + 1 < questions.length ? "Next Question →" : "Finish Quiz 🏁"}
        </button>
      )}
    </div>
  );
}

// ─── LESSON MODAL ─────────────────────────────────────────────────────────────

function LessonModal({ module, onClose, onComplete, isCompleted }) {
  const [tab, setTab] = useState("what");
  const [quizDone, setQuizDone] = useState(false);
  const [quizScore, setQuizScore] = useState(null);

  const tabs = [
    { id: "what", label: "📖 What" },
    { id: "why", label: "🎯 Why" },
    { id: "analogy", label: "💡 Analogy" },
    { id: "code", label: "💻 Code" },
    { id: "try", label: "🧪 Try It" },
    { id: "mistakes", label: "⚠️ Mistakes" },
    { id: "quiz", label: "🎮 Quiz" },
  ];

  function handleQuizDone(score, total) {
    setQuizDone(true);
    setQuizScore({ score, total });
    if (score >= 2) onComplete(module.xp);
  }

  const L = module.lesson;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-3xl border border-white/15 flex flex-col"
        style={{ background: "rgba(15,10,30,0.97)" }}>
        {/* Header */}
        <div className={`p-6 bg-gradient-to-r ${module.color} relative`}>
          <button onClick={onClose} className="absolute top-4 right-4 text-white/70 hover:text-white text-2xl leading-none">×</button>
          <div className="text-4xl mb-2">{module.icon}</div>
          <h2 className="text-2xl font-black text-white">{module.title}</h2>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-sm text-white/70">+{module.xp} XP</span>
            {isCompleted && <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full text-white">✓ Completed</span>}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto border-b border-white/10 px-4 gap-1 scrollbar-none">
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className="flex-shrink-0 px-3 py-3 text-xs font-semibold transition-all duration-200 border-b-2"
              style={{
                color: tab === t.id ? "#a855f7" : "#9ca3af",
                borderColor: tab === t.id ? "#a855f7" : "transparent"
              }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === "what" && (
            <div>
              <h3 className="text-lg font-bold text-white mb-3">What is it?</h3>
              <p className="text-gray-300 leading-relaxed">{L.what}</p>
            </div>
          )}
          {tab === "why" && (
            <div>
              <h3 className="text-lg font-bold text-white mb-3">Why do we need it?</h3>
              <p className="text-gray-300 leading-relaxed">{L.why}</p>
            </div>
          )}
          {tab === "analogy" && (
            <div>
              <h3 className="text-lg font-bold text-white mb-3">Real-life Analogy</h3>
              <div className="rounded-2xl p-4 border border-yellow-500/30"
                style={{ background: "rgba(245,158,11,0.08)" }}>
                <span className="text-2xl mr-2">💡</span>
                <span className="text-gray-300 leading-relaxed">{L.analogy}</span>
              </div>
            </div>
          )}
          {tab === "code" && (
            <div>
              <h3 className="text-lg font-bold text-white mb-3">Code Example</h3>
              <div className="rounded-2xl overflow-hidden border border-white/10">
                <div className="flex items-center gap-2 px-4 py-2 border-b border-white/10"
                  style={{ background: "rgba(255,255,255,0.05)" }}>
                  <span className="w-3 h-3 rounded-full bg-red-500"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500"></span>
                  <span className="text-xs text-gray-500 ml-2">script.js</span>
                </div>
                <pre className="p-4 overflow-x-auto text-sm leading-relaxed"
                  style={{ background: "rgba(0,0,0,0.4)", color: "#e2e8f0", fontFamily: "'JetBrains Mono', 'Fira Code', monospace" }}>
                  <code>{L.code}</code>
                </pre>
              </div>
            </div>
          )}
          {tab === "try" && (
            <div>
              <h3 className="text-lg font-bold text-white mb-3">Try It Yourself</h3>
              <div className="rounded-2xl p-5 border border-cyan-500/30"
                style={{ background: "rgba(6,182,212,0.06)" }}>
                <p className="text-gray-300 leading-relaxed text-sm">🧪 {L.tryIt}</p>
                <div className="mt-4 p-3 rounded-xl text-xs text-gray-400 border border-white/10"
                  style={{ background: "rgba(0,0,0,0.3)" }}>
                  💡 Open DevTools with <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-gray-300 font-mono">F12</kbd> → Console tab to run code live!
                </div>
              </div>
            </div>
          )}
          {tab === "mistakes" && (
            <div>
              <h3 className="text-lg font-bold text-white mb-3">Common Mistakes</h3>
              <div className="grid gap-3">
                {L.mistakes.map((m, i) => (
                  <div key={i} className="flex gap-3 p-4 rounded-xl border border-red-500/20"
                    style={{ background: "rgba(239,68,68,0.06)" }}>
                    <span className="text-red-400 text-lg flex-shrink-0">⚠️</span>
                    <p className="text-gray-300 text-sm leading-relaxed">{m}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {tab === "quiz" && (
            <div>
              <h3 className="text-lg font-bold text-white mb-4">Quick Quiz</h3>
              {quizDone ? (
                <div>
                  <div className="text-center py-4 mb-4 rounded-2xl border border-green-500/30"
                    style={{ background: "rgba(34,197,94,0.08)" }}>
                    <div className="text-4xl mb-2">{quizScore.score === quizScore.total ? "🏆" : "🎯"}</div>
                    <div className="text-xl font-black text-white">{quizScore.score}/{quizScore.total}</div>
                    <div className="text-sm text-gray-400 mt-1">
                      {quizScore.score >= 2 ? `+${module.xp} XP earned! 🎉` : "Score 2/3 to earn XP. Try reviewing!"}
                    </div>
                  </div>
                  <button onClick={onClose}
                    className="w-full py-3 rounded-xl font-bold text-sm"
                    style={{ background: "linear-gradient(135deg,#7c3aed,#a855f7)" }}>
                    Continue Learning →
                  </button>
                </div>
              ) : (
                <Quiz questions={L.quiz} onComplete={handleQuizDone} />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────

function Dashboard({ progress, setProgress }) {
  const [activeModule, setActiveModule] = useState(null);

  const totalXP = getTotalXP(progress);
  const completedCount = Object.keys(progress).length;
  const totalModules = MODULES.length;
  const { level, title } = getLevel(totalXP);

  function handleComplete(moduleId, xp) {
    if (progress[moduleId]?.completed) return;
    const newProgress = { ...progress, [moduleId]: { completed: true, xp } };
    setProgress(newProgress);
    saveProgress(newProgress);
  }

  const maxXP = MODULES.reduce((s, m) => s + m.xp, 0);

  return (
    <div className="min-h-screen pt-20 px-4 pb-12">
      <div className="max-w-5xl mx-auto">
        {/* Dashboard Header */}
        <div className="rounded-3xl p-6 sm:p-8 mb-8 border border-white/10 relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(236,72,153,0.1))" }}>
          <div className="absolute inset-0 opacity-30"
            style={{ background: "radial-gradient(circle at 80% 50%, #7c3aed, transparent 60%)" }} />
          <div className="relative z-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white mb-1">
                  ⚡ JavaScript Mastery
                </h1>
                <p className="text-gray-400 text-sm">Complete all 10 modules to become a JS Thunder God</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-black text-white">{totalXP}<span className="text-lg text-purple-400"> XP</span></div>
                <div className="text-sm text-purple-300">{title}</div>
              </div>
            </div>
            <div className="mt-5">
              <div className="flex justify-between text-xs text-gray-400 mb-2">
                <span>{completedCount}/{totalModules} modules complete</span>
                <span>{totalXP}/{maxXP} XP</span>
              </div>
              <div className="h-3 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)" }}>
                <div className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${(totalXP / maxXP) * 100}%`,
                    background: "linear-gradient(90deg, #7c3aed, #a855f7, #ec4899)"
                  }} />
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <StatCard icon="⚡" label="Total XP" value={totalXP} accent="#a855f7" />
          <StatCard icon="✅" label="Completed" value={`${completedCount}/${totalModules}`} accent="#22c55e" />
          <StatCard icon="🏆" label="Level" value={level} accent="#f59e0b" />
          <StatCard icon="🔥" label="Streak" value="1 day" accent="#ef4444" />
        </div>

        {/* Modules */}
        <div className="mb-6">
          <h2 className="text-xl font-black text-white mb-1">Modules</h2>
          <p className="text-gray-400 text-sm">Complete each lesson to earn XP and unlock new concepts.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MODULES.map((mod, i) => {
            const done = !!progress[mod.id]?.completed;
            const prev = i === 0 || !!progress[MODULES[i - 1]?.id]?.completed;
            const locked = !prev && !done;

            return (
              <button
                key={mod.id}
                onClick={() => !locked && setActiveModule(mod)}
                disabled={locked}
                className={`text-left rounded-2xl p-5 border transition-all duration-300 relative overflow-hidden group ${locked ? "opacity-40 cursor-not-allowed" : "hover:scale-[1.02] hover:border-white/20 cursor-pointer"}`}
                style={{
                  background: done ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.03)",
                  borderColor: done ? "rgba(168,85,247,0.5)" : "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(16px)"
                }}>
                {done && (
                  <div className="absolute inset-0 opacity-10 bg-gradient-to-br"
                    style={{ backgroundImage: `linear-gradient(135deg, ${mod.accent}40, transparent)` }} />
                )}
                <div className="relative z-10 flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 bg-gradient-to-br ${mod.color}`}>
                    {locked ? "🔒" : mod.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h3 className="font-bold text-white text-sm">{mod.title}</h3>
                      {done && <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 font-semibold">✓ Done</span>}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-500">+{mod.xp} XP</span>
                      <span className="text-xs text-gray-600">•</span>
                      <span className="text-xs text-gray-500">7 sections</span>
                    </div>
                  </div>
                  {!locked && !done && (
                    <span className="text-purple-400 text-lg flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Reset */}
        {completedCount > 0 && (
          <div className="mt-8 text-center">
            <button
              onClick={() => { setProgress({}); saveProgress({}); }}
              className="text-xs text-gray-600 hover:text-red-400 transition-colors">
              Reset Progress
            </button>
          </div>
        )}
      </div>

      {activeModule && (
        <LessonModal
          module={activeModule}
          onClose={() => setActiveModule(null)}
          onComplete={(xp) => handleComplete(activeModule.id, xp)}
          isCompleted={!!progress[activeModule.id]?.completed}
        />
      )}
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("home");
  const [progress, setProgress] = useState(() => getProgress());
  const totalXP = getTotalXP(progress);

  return (
    <div className="min-h-screen text-white" style={{
      background: "linear-gradient(135deg, #060412 0%, #0a0518 40%, #0d0820 70%, #07041a 100%)",
      fontFamily: "'Syne', 'DM Sans', system-ui, sans-serif"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800;900&family=DM+Sans:wght@300;400;500;600&display=swap');
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          33% { transform: translateY(-20px) translateX(10px); }
          66% { transform: translateY(10px) translateX(-15px); }
        }
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
        * { box-sizing: border-box; }
        pre { white-space: pre-wrap; word-break: break-word; }
      `}</style>
      <ParticleField />
      <Navbar page={page} setPage={setPage} totalXP={totalXP} />
      {page === "home" ? (
        <HomePage setPage={setPage} />
      ) : (
        <Dashboard progress={progress} setProgress={setProgress} />
      )}
    </div>
  );
}
