export default {
  id: 'foundations',
  title: 'Web & JavaScript Foundations',
  short: 'Foundations',
  color: 'm1',
  icon: 'code',
  tagline:
    'Before touching any framework, lock in the mental model of how the web works and the modern JavaScript that every letter of MERN is built on.',
  description:
    'How browsers talk to servers, plus the modern JavaScript — arrow functions, destructuring, async/await — used on every page of this guide.',
  outcomes: [
    'Explain a full request/response cycle from URL to rendered page',
    'Read and write modern ES6+ JavaScript comfortably',
    'Transform data fluently with map, filter and reduce',
    'Use promises and async/await without guesswork',
    'Organize code with ES modules (import/export)',
    'Recognize HTTP methods and status codes on sight',
  ],
  lessons: [
    {
      id: 'how-the-web-works',
      title: 'How the Web Actually Works',
      minutes: 20,
      goal: 'Build the client–server mental model every MERN app is a variation of.',
      blocks: [
        {
          t: 'p',
          md: 'Every web app you have ever used is two programs having a conversation: a **client** (the browser) that asks for things, and a **server** (a computer running your code) that answers. MERN is simply a specific cast for the two roles: **React** plays the client, **Node + Express** play the server, and **MongoDB** is the filing cabinet the server keeps its data in.',
        },
        {
          t: 'flow',
          steps: [
            { t: 'Browser / React', d: 'User clicks "Sign up". The client sends an HTTP request.', mc: 'm5' },
            { t: 'Express on Node', d: 'Routes the request, validates the data, runs your logic.', mc: 'm3' },
            { t: 'MongoDB', d: 'Stores or returns the requested documents.', mc: 'm4' },
            { t: 'Response', d: 'JSON travels back and React updates the screen.', mc: 'm2' },
          ],
        },
        { t: 'h', text: 'The anatomy of a request' },
        {
          t: 'p',
          md: 'When you type `https://shop.example.com/products?sort=price` into a browser, three things get resolved: the **protocol** (`https`), the **host** (`shop.example.com`, turned into a server address by DNS) and the **path + query** (`/products?sort=price`), which tells the server *what* you want. The server replies with a **status code**, some **headers**, and usually a **body** — HTML for pages, JSON for APIs.',
        },
        {
          t: 'code',
          lang: 'http',
          file: 'a real exchange, simplified',
          code: 'GET /api/products?sort=price HTTP/1.1\nHost: shop.example.com\nAccept: application/json\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n[{ "name": "Keyboard", "price": 49 }, { "name": "Mouse", "price": 19 }]',
        },
        { t: 'h', text: 'Methods and status codes' },
        {
          t: 'p',
          md: 'HTTP defines **verbs** that describe intent. REST APIs — the kind you will build in the Express module — map them onto data operations. You will use these four constantly:',
        },
        {
          t: 'table',
          head: ['Method', 'Meaning', 'Typical MERN use'],
          rows: [
            ['GET', 'Read data, no side effects', 'Fetch products, load a profile'],
            ['POST', 'Create something new', 'Register a user, add a todo'],
            ['PUT / PATCH', 'Update something that exists', 'Edit a post, toggle a task'],
            ['DELETE', 'Remove something', 'Delete a comment'],
          ],
        },
        {
          t: 'p',
          md: 'Status codes are the server’s one-glance verdict: **2xx** means success (`200 OK`, `201 Created`), **4xx** means the *client* made a mistake (`400 Bad Request`, `401 Unauthorized`, `404 Not Found`), and **5xx** means the *server* crashed or misbehaved (`500 Internal Server Error`). Memorize those six and you can read almost any API log.',
        },
        {
          t: 'note',
          kind: 'info',
          title: 'Where MERN fits',
          md: 'In classic websites the server sends finished HTML. In a MERN app the server mostly sends **JSON**, and React turns that JSON into UI in the browser. That split — *API backend, UI frontend* — is the architecture this entire guide builds toward.',
        },
      ],
      takeaways: [
        'The web is clients sending HTTP requests and servers sending responses.',
        'A URL = protocol + host + path + query; DNS turns the host into a server address.',
        'GET/POST/PUT/DELETE express intent; 2xx/4xx/5xx report the outcome.',
        'MERN separates concerns: React renders UI, Express/Node serve JSON, MongoDB stores data.',
      ],
      practice: {
        intro: 'No code yet — train your eyes on real traffic.',
        steps: [
          'Open any website with DevTools → **Network** tab and reload the page.',
          'Find the first request: identify its method, status code and response type.',
          'Filter by **Fetch/XHR** and find a request that returned JSON — this is exactly what your Express API will produce.',
          'Click it and read the request headers, response headers and body.',
        ],
      },
    },
    {
      id: 'modern-javascript',
      title: 'Modern JavaScript You Must Know',
      minutes: 35,
      goal: 'Get fluent in the ES6+ syntax used in every single MERN code sample.',
      blocks: [
        {
          t: 'p',
          md: 'React and Node code leans hard on a handful of ES6+ features. If any snippet below surprises you, this lesson is the highest-leverage half hour in the whole guide.',
        },
        { t: 'h', text: 'let, const and block scope' },
        {
          t: 'p',
          md: 'Use **`const` by default** and `let` only when a variable must be reassigned. Both are block-scoped, unlike the legacy `var`. Note that `const` prevents *reassignment*, not *mutation* — you can still push into a `const` array.',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'scope.js',
          code: "const apiUrl = 'https://api.example.com' // never reassigned\nlet retries = 0                            // will change\nretries += 1\n\nconst tags = ['node']\ntags.push('react')      // ✅ allowed — mutating, not reassigning\n// tags = []             // ❌ TypeError: Assignment to constant variable",
        },
        { t: 'h', text: 'Arrow functions' },
        {
          t: 'p',
          md: 'Arrow functions are shorter and do not create their own `this`, which makes them ideal for callbacks. A body without braces **implicitly returns** its expression — the form you will see everywhere in React.',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'arrows.js',
          code: 'function add(a, b) { return a + b }        // classic\nconst addArrow = (a, b) => a + b            // arrow, implicit return\nconst square = n => n * n                   // one param → parens optional\nconst getUser = () => ({ name: \'Ada\' })     // returning an object needs ( )\n\n// as a callback — the shape you will write daily:\n[1, 2, 3].map(n => n * 2)                   // [2, 4, 6]',
        },
        { t: 'h', text: 'Template literals' },
        {
          t: 'code',
          lang: 'js',
          file: 'templates.js',
          code: "const user = 'Ada'\nconst count = 3\n\nconst message = `Hi ${user}, you have ${count} new alerts`\nconst url = `/api/users/${user.toLowerCase()}`\n\nconst multiline = `They also\nspan lines without \\n gymnastics`",
        },
        { t: 'h', text: 'Destructuring, spread and rest' },
        {
          t: 'p',
          md: 'Destructuring pulls values out of objects and arrays. Spread (`...`) copies or merges them. React props, Express handlers and Mongoose results all read better with these.',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'destructuring.js',
          code: "const user = { name: 'Ada', role: 'admin', city: 'London' }\n\nconst { name, role } = user                 // pick fields\nconst { city: hometown = 'N/A' } = user     // rename + default\n\nconst [first, ...others] = ['a', 'b', 'c']  // arrays too\n\n// spread: copy & override — the React state-update pattern\nconst updated = { ...user, role: 'editor' }\n\n// rest in function params\nconst logAll = (...args) => console.log(args)",
        },
        { t: 'h', text: 'Truthiness, ternaries and short-circuits' },
        {
          t: 'code',
          lang: 'js',
          file: 'logic.js',
          code: "const label = count === 1 ? 'item' : 'items'   // ternary\n\nconst display = username || 'Anonymous'         // fallback if falsy\nconst port = process.env.PORT ?? 3000           // fallback only if null/undefined\n\nconst street = user?.address?.street            // optional chaining — no crash\nisLoggedIn && showDashboard()                   // run only when true",
        },
        {
          t: 'note',
          kind: 'tip',
          title: '?? vs ||',
          md: 'Prefer `??` when `0`, `""` or `false` are *valid* values: `enabled || true` would wrongly override `false`, while `enabled ?? true` keeps it.',
        },
      ],
      takeaways: [
        'Default to const; reach for let only on reassignment.',
        'Arrow functions + implicit return are the default callback style in MERN code.',
        'Destructuring and spread make props, state updates and query results readable.',
        'Optional chaining (?.) and nullish coalescing (??) kill entire classes of crashes.',
      ],
      practice: {
        intro: 'Rewrite old-style code with modern syntax in the browser console or a scratch file.',
        steps: [
          'Convert `function greet(name) { return "Hi " + name }` into a one-line arrow with a template literal.',
          'Given `const post = { title: "Hello", author: { name: "Ada" } }`, destructure `title` and the author’s `name` in one statement.',
          'Create `updatedPost` that copies `post` but sets `title: "Hello v2"` without mutating the original.',
          'Write an expression that prints `post.editor.name` safely, defaulting to `"unknown"`.',
        ],
      },
    },
    {
      id: 'arrays-and-objects',
      title: 'Thinking in Arrays: map, filter, reduce',
      minutes: 30,
      goal: 'Transform lists of data fluently — the core skill behind rendering React lists and shaping API responses.',
      blocks: [
        {
          t: 'p',
          md: 'A MERN app is a pipeline of arrays: MongoDB returns an array of documents, Express shapes it, React maps it into components. The three verbs of that pipeline are **`map`** (transform each item), **`filter`** (keep some items) and **`reduce`** (boil everything down to one value).',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'pipeline.js',
          code: "const products = [\n  { name: 'Keyboard', price: 49, inStock: true },\n  { name: 'Monitor', price: 179, inStock: false },\n  { name: 'Mouse', price: 19, inStock: true },\n]\n\nconst names = products.map(p => p.name)\n// ['Keyboard', 'Monitor', 'Mouse']\n\nconst available = products.filter(p => p.inStock)\n// [keyboard, mouse]\n\nconst total = products.reduce((sum, p) => sum + p.price, 0)\n// 247\n\n// they chain — read it top to bottom like a sentence:\nconst cheapNames = products\n  .filter(p => p.price < 100)\n  .map(p => p.name.toUpperCase())\n// ['KEYBOARD', 'MOUSE']",
        },
        { t: 'h', text: 'The lookup crew: find, some, every, includes' },
        {
          t: 'code',
          lang: 'js',
          file: 'lookups.js',
          code: "products.find(p => p.name === 'Mouse')   // the item itself (or undefined)\nproducts.some(p => p.price > 100)         // true — at least one matches\nproducts.every(p => p.inStock)            // false — all must match\n['admin', 'editor'].includes(role)        // simple membership test",
        },
        { t: 'h', text: 'Immutability: update without mutating' },
        {
          t: 'p',
          md: 'React decides what to re-render by comparing references, so you must produce **new** arrays and objects instead of editing existing ones. These four patterns cover 95% of state updates you will ever write:',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'immutable-updates.js',
          code: "// add\nconst added = [...todos, newTodo]\n\n// remove by id\nconst removed = todos.filter(t => t.id !== targetId)\n\n// update one item by id\nconst toggled = todos.map(t =>\n  t.id === targetId ? { ...t, done: !t.done } : t\n)\n\n// sort a COPY (sort mutates in place!)\nconst byPrice = [...products].sort((a, b) => a.price - b.price)",
        },
        {
          t: 'note',
          kind: 'warn',
          title: 'Mutating methods to watch',
          md: '`push`, `pop`, `splice`, `sort` and `reverse` all **mutate** the original array. Inside React state updates, always spread into a copy first.',
        },
        { t: 'h', text: 'Objects: keys, values, entries' },
        {
          t: 'code',
          lang: 'js',
          file: 'object-tools.js',
          code: "const scores = { html: 90, css: 82, js: 74 }\n\nObject.keys(scores)     // ['html', 'css', 'js']\nObject.values(scores)   // [90, 82, 74]\n\nfor (const [skill, score] of Object.entries(scores)) {\n  console.log(`${skill}: ${score}`)\n}",
        },
      ],
      takeaways: [
        'map transforms, filter selects, reduce aggregates — and they chain.',
        'find/some/every/includes answer “is it there?” questions cleanly.',
        'Never mutate arrays or objects held in React state — spread into copies.',
        'sort() mutates; clone with [...arr] before sorting.',
      ],
      practice: {
        intro: 'Use this array: `const users = [{name:"Ada",age:36,pro:true},{name:"Linus",age:29,pro:false},{name:"Grace",age:45,pro:true}]`.',
        steps: [
          'Produce an array of just the names.',
          'Produce an array of pro users older than 30.',
          'Compute the average age with reduce.',
          'Produce a new array where Linus is upgraded to `pro: true` without mutating `users`.',
        ],
      },
    },
    {
      id: 'async-javascript',
      title: 'Async JavaScript: Promises & async/await',
      minutes: 40,
      goal: 'Understand how JavaScript waits for slow things — the concept behind every database query and API call you will write.',
      blocks: [
        {
          t: 'p',
          md: 'JavaScript runs on **one thread** — it can only do one thing at a time. Yet servers wait on databases and browsers wait on networks constantly. The trick: slow operations are handed off, and your code registers **what to do when they finish**. That "what to do later" evolved from callbacks → promises → `async/await`.',
        },
        { t: 'h', text: 'Promises: a value that will arrive' },
        {
          t: 'p',
          md: 'A **promise** is an object representing a future result. It is *pending* until it either **resolves** (success) or **rejects** (failure). You attach handlers with `.then()` and `.catch()`.',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'promises.js',
          code: "fetch('https://api.github.com/users/octocat')\n  .then(res => res.json())        // returns another promise\n  .then(user => console.log(user.name))\n  .catch(err => console.error('Request failed:', err))",
        },
        { t: 'h', text: 'async/await: promises that read like normal code' },
        {
          t: 'p',
          md: '`await` pauses *the function* (not the whole program) until a promise settles. Mark the function `async` and wrap risky awaits in `try/catch`. This is the exact shape of every Express route handler and every React data fetch in this guide.',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'async-await.js',
          code: "async function loadUser(username) {\n  try {\n    const res = await fetch(`https://api.github.com/users/${username}`)\n    if (!res.ok) throw new Error(`HTTP ${res.status}`)\n    const user = await res.json()\n    return user\n  } catch (err) {\n    console.error('Could not load user:', err.message)\n    return null\n  }\n}\n\nconst user = await loadUser('octocat')",
        },
        {
          t: 'note',
          kind: 'warn',
          title: 'fetch does not reject on 404s',
          md: 'A `fetch` promise only rejects on *network* failure. A `404` or `500` still resolves — you must check `res.ok` (or `res.status`) yourself. Forgetting this is the #1 beginner async bug.',
        },
        { t: 'h', text: 'Running work in parallel' },
        {
          t: 'p',
          md: 'Sequential `await`s run one after another. When the tasks are independent, start them together and await them as a group with `Promise.all`:',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'parallel.js',
          code: '// ❌ slow — second request waits for the first\nconst user = await fetchUser()\nconst posts = await fetchPosts()\n\n// ✅ fast — both fly at once\nconst [user2, posts2] = await Promise.all([fetchUser(), fetchPosts()])',
        },
        { t: 'h', text: 'Where the waiting happens: the event loop' },
        {
          t: 'p',
          md: 'While a promise is pending, the **event loop** lets other code run. That is why a Node server can handle thousands of simultaneous requests on one thread: each request that hits the database *yields*, and Node serves someone else until the data arrives. You will see this again from the server side in the Node module.',
        },
      ],
      takeaways: [
        'JavaScript is single-threaded; async code registers work to run later.',
        'A promise is a future value: pending → resolved or rejected.',
        'async/await + try/catch is the standard shape for route handlers and data fetching.',
        'Check res.ok — HTTP error statuses do not reject the fetch promise.',
        'Use Promise.all for independent tasks to run them in parallel.',
      ],
      practice: {
        intro: 'Use the free JSONPlaceholder API (https://jsonplaceholder.typicode.com).',
        steps: [
          'Write `async function getPost(id)` that fetches `/posts/{id}` and returns the JSON.',
          'Add a check that throws when `res.ok` is false; test it with id `99999`.',
          'Fetch posts 1, 2 and 3 in parallel with Promise.all and log their titles.',
          'Add a `.finally()` (or try/finally) that logs "done" in every case.',
        ],
      },
    },
    {
      id: 'es-modules-and-tooling',
      title: 'ES Modules & Your Toolbelt',
      minutes: 25,
      goal: 'Split code across files with import/export and set up the tools used for the rest of the guide.',
      blocks: [
        {
          t: 'p',
          md: 'Real apps are dozens of files, each with a focused job. **ES modules** are how JavaScript files share code: a file `export`s what it offers and `import`s what it needs. React apps use this syntax exclusively, and modern Node supports it natively.',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'utils/format.js',
          code: "// named exports — a file can have many\nexport const currency = n => `$${n.toFixed(2)}`\nexport const shorten = (s, max = 40) =>\n  s.length > max ? s.slice(0, max) + '…' : s\n\n// default export — one per file, for the file's \"main thing\"\nexport default function formatDate(d) {\n  return new Date(d).toLocaleDateString()\n}",
        },
        {
          t: 'code',
          lang: 'js',
          file: 'app.js',
          code: "import formatDate, { currency, shorten } from './utils/format.js'\nimport express from 'express' // package imports skip the ./ prefix\n\nconsole.log(currency(49))            // $49.00\nconsole.log(formatDate(Date.now()))",
        },
        {
          t: 'note',
          kind: 'info',
          title: 'You will also meet require()',
          md: 'Older Node code uses **CommonJS**: `const express = require("express")` and `module.exports = …`. Both systems do the same job. This guide uses ES modules (`"type": "module"` in package.json), but read `require` fluently — most tutorials and legacy codebases use it.',
        },
        { t: 'h', text: 'The toolbelt for this guide' },
        {
          t: 'ul',
          items: [
            '**Node.js (LTS)** — the runtime for everything server-side. Verify with `node -v`.',
            '**VS Code** — with the ESLint and Prettier extensions for instant feedback and formatting.',
            '**A terminal you like** — you will live in it: `npm install`, `npm run dev`, `git`.',
            '**Git + GitHub** — commit after every lesson; your history becomes your portfolio.',
            '**A REST client** — Postman, Insomnia, or the `curl` command for poking APIs before a UI exists.',
          ],
        },
        {
          t: 'code',
          lang: 'bash',
          file: 'sanity check',
          code: 'node -v     # v20+ recommended\nnpm -v      # comes with Node\ngit --version',
        },
        {
          t: 'note',
          kind: 'tip',
          title: 'Habit to start now',
          md: 'Create a `mern-journey` folder with one subfolder per module of this guide. Everything you build in the practice tasks lives there, committed to Git. By the capstone you will have a working portfolio of runnable code.',
        },
      ],
      takeaways: [
        'export shares code from a file; import pulls it in — paths need ./, packages don’t.',
        'One default export per file; any number of named exports.',
        'CommonJS (require/module.exports) is the older equivalent you must be able to read.',
        'Node LTS + VS Code + Git + a REST client is the entire required toolbelt.',
      ],
      practice: {
        intro: 'Set up the workspace you will use for the rest of the guide.',
        steps: [
          'Install Node LTS and verify `node -v` works in your terminal.',
          'Create a `mern-journey` folder, run `git init`, and add a README.',
          'Create `math.js` exporting `add` and `multiply`, and `main.js` that imports and uses them (add `"type": "module"` to a package.json).',
          'Run it with `node main.js` and commit the result.',
        ],
      },
    },
  ],
  quiz: [
    {
      q: 'A browser receives a response with status 404. Whose “fault” is it, according to HTTP semantics?',
      choices: [
        'The server crashed while processing the request',
        'The client asked for something that does not exist',
        'The network dropped the connection',
        'The response was successful',
      ],
      answer: 1,
      explain:
        '4xx codes signal client-side problems — the request was understood but cannot be fulfilled. 5xx codes are server-side failures.',
    },
    {
      q: 'What does `const user = { ...profile, role: "admin" }` do?',
      choices: [
        'Mutates profile by adding a role property',
        'Creates a new object copying profile’s fields, with role set to "admin"',
        'Creates a reference to profile named user',
        'Throws — const objects cannot be created from other objects',
      ],
      answer: 1,
      explain:
        'Spread copies enumerable properties into a brand-new object; later properties override earlier ones. profile itself is untouched.',
    },
    {
      q: 'Which array method is the right tool to compute one total from many items?',
      choices: ['map', 'filter', 'reduce', 'find'],
      answer: 2,
      explain:
        'reduce folds an array into a single accumulated value — sums, maxima, grouped objects. map and filter always return arrays.',
    },
    {
      q: 'A fetch to your API returns HTTP 500. What happens to the promise returned by fetch()?',
      choices: [
        'It rejects, jumping to catch',
        'It resolves normally — you must check res.ok yourself',
        'It stays pending forever',
        'It throws a SyntaxError',
      ],
      answer: 1,
      explain:
        'fetch only rejects on network-level failures. HTTP error statuses resolve successfully, so the res.ok / res.status check is on you.',
    },
    {
      q: 'You need two independent API calls to finish as fast as possible. Which shape is best?',
      choices: [
        'await callA(); await callB()',
        'callA().then(() => callB())',
        'const [a, b] = await Promise.all([callA(), callB()])',
        'setTimeout both calls with 0ms delay',
      ],
      answer: 2,
      explain:
        'Promise.all starts both immediately and resolves when both finish — total time is the slower call, not the sum of both.',
    },
  ],
}
