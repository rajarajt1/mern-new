export default {
  id: 'node',
  title: 'Node.js Fundamentals',
  short: 'Node.js',
  color: 'm2',
  icon: 'hexagon',
  tagline:
    'JavaScript escaped the browser. Learn the runtime that powers your backend: its module system, its built-in toolbox, and the event loop that makes it fast.',
  description:
    'The server-side JavaScript runtime — core modules, npm, building a raw HTTP server, and why non-blocking I/O matters.',
  outcomes: [
    'Explain what Node.js is and how it differs from browser JavaScript',
    'Use core modules: fs, path, http, os',
    'Manage projects with npm, package.json and scripts',
    'Build a working HTTP server with zero dependencies',
    'Describe the event loop and non-blocking I/O convincingly',
    'Read environment config with process.env',
  ],
  lessons: [
    {
      id: 'what-is-node',
      title: 'What Node.js Really Is',
      minutes: 20,
      goal: 'Understand the runtime you will deploy: V8 + an I/O toolbox, minus the browser.',
      blocks: [
        {
          t: 'p',
          md: '**Node.js is not a language and not a framework.** It is a *runtime*: Google’s **V8** JavaScript engine (the same one inside Chrome) bolted to a library of system capabilities — files, networks, processes — that browsers deliberately do not expose. Same language, different superpowers.',
        },
        {
          t: 'table',
          head: ['Capability', 'Browser JS', 'Node.js'],
          rows: [
            ['DOM / document / window', '✅', '— (no page to manipulate)'],
            ['Read & write files', '—', '✅ fs module'],
            ['Create servers / open sockets', '—', '✅ http, net modules'],
            ['fetch, console, setTimeout', '✅', '✅ (shared standard APIs)'],
            ['Global object', 'window', 'globalThis / process'],
          ],
        },
        { t: 'h', text: 'Your first Node program' },
        {
          t: 'code',
          lang: 'js',
          file: 'hello.js',
          code: "const now = new Date().toLocaleTimeString()\nconsole.log(`Hello from Node at ${now}`)\nconsole.log(`Running Node ${process.version} on ${process.platform}`)",
        },
        {
          t: 'code',
          lang: 'bash',
          file: 'terminal',
          code: 'node hello.js\n# Hello from Node at 10:42:01\n# Running Node v20.11.0 on linux',
        },
        {
          t: 'p',
          md: 'That `process` object is Node’s window into the running program: `process.argv` (command-line arguments), `process.env` (environment variables — where secrets and config live), `process.exit()` and more. You will use `process.env` in every real project.',
        },
        { t: 'h', text: 'Why the industry picked Node for APIs' },
        {
          t: 'ul',
          items: [
            '**One language, whole stack** — your team thinks in JavaScript from database to pixel.',
            '**Non-blocking by design** — one Node process juggles thousands of concurrent connections (the next lessons show how).',
            '**npm** — the largest package ecosystem in existence; almost every problem has a well-tested library.',
            '**JSON is native** — the data format of APIs is a JavaScript literal. No translation layer.',
          ],
        },
        {
          t: 'note',
          kind: 'info',
          title: 'REPL: your scratchpad',
          md: 'Run `node` with no arguments to get an interactive prompt (REPL). It is perfect for testing one-liners — try `[1,2,3].map(n => n * 2)` there right now.',
        },
      ],
      takeaways: [
        'Node = V8 engine + system APIs (files, network, processes). Same JS language.',
        'No DOM in Node; no fs in browsers — the environments differ, not the syntax.',
        'process.env carries configuration and secrets into your program.',
        'Node’s non-blocking model makes it excellent for I/O-heavy APIs.',
      ],
      practice: {
        intro: 'Get comfortable running scripts.',
        steps: [
          'Write `info.js` that prints your Node version, platform and current folder (`process.cwd()`).',
          'Print the arguments passed to it: run `node info.js hello world` and inspect `process.argv`.',
          'In the REPL, compute how many days remain until New Year using Date math.',
        ],
      },
    },
    {
      id: 'core-modules',
      title: 'The Core Toolbox: fs, path & friends',
      minutes: 30,
      goal: 'Use Node’s built-in modules to read, write and locate files — no installs required.',
      blocks: [
        {
          t: 'p',
          md: 'Node ships with **core modules** — batteries included, imported with the `node:` prefix. The two you will touch most are **`fs`** (file system) and **`path`** (safe path building). Others worth knowing: `os`, `crypto`, `url`, `http`.',
        },
        { t: 'h', text: 'Reading and writing files' },
        {
          t: 'p',
          md: 'Use the **promise-based** API (`node:fs/promises`) so your file code composes with `async/await` exactly like database calls will later.',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'notes.js',
          code: "import { readFile, writeFile, appendFile } from 'node:fs/promises'\n\n// write (creates or overwrites)\nawait writeFile('notes.txt', 'Learn Node core modules\\n')\n\n// append\nawait appendFile('notes.txt', 'Build something small daily\\n')\n\n// read — specify encoding to get a string, not a Buffer\nconst content = await readFile('notes.txt', 'utf-8')\nconsole.log(content)",
        },
        { t: 'h', text: 'JSON as a mini-database' },
        {
          t: 'p',
          md: 'Before MongoDB enters the picture, a JSON file makes a perfectly good data store for practice projects — and teaches the serialize/parse cycle you will use forever:',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'store.js',
          code: "import { readFile, writeFile } from 'node:fs/promises'\n\nasync function loadTodos() {\n  try {\n    return JSON.parse(await readFile('todos.json', 'utf-8'))\n  } catch {\n    return [] // first run — file does not exist yet\n  }\n}\n\nasync function saveTodos(todos) {\n  await writeFile('todos.json', JSON.stringify(todos, null, 2))\n}\n\nconst todos = await loadTodos()\ntodos.push({ id: Date.now(), text: 'Master fs', done: false })\nawait saveTodos(todos)",
        },
        { t: 'h', text: 'path: never glue paths with +' },
        {
          t: 'p',
          md: 'Windows uses `\\`, everything else uses `/`. The `path` module absorbs that difference, and `import.meta.url` tells a module where *it* lives:',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'paths.js',
          code: "import path from 'node:path'\nimport { fileURLToPath } from 'node:url'\n\nconst __dirname = path.dirname(fileURLToPath(import.meta.url))\n\nconst dataFile = path.join(__dirname, 'data', 'todos.json')\nconsole.log(path.extname(dataFile))   // .json\nconsole.log(path.basename(dataFile))  // todos.json",
        },
        {
          t: 'note',
          kind: 'warn',
          title: 'Sync variants block everything',
          md: '`readFileSync` and friends freeze the entire process while they work. Acceptable in one-off scripts and startup code; **never** inside a server handling requests.',
        },
      ],
      takeaways: [
        'Core modules ship with Node — import them with the node: prefix.',
        'Prefer fs/promises so file I/O reads like the async DB code you will write later.',
        'JSON.parse + JSON.stringify turn files into a practice database.',
        'Build paths with path.join, never string concatenation.',
      ],
      practice: {
        intro: 'Build a tiny journal CLI.',
        steps: [
          'Create `journal.js`: running `node journal.js add "text"` appends a timestamped entry to `journal.json`.',
          'Running `node journal.js list` prints entries newest-first.',
          'Store entries as objects `{ ts, text }` and format the timestamp on output.',
          'Bonus: `node journal.js clear` empties the journal after printing how many entries were removed.',
        ],
      },
    },
    {
      id: 'npm-and-packages',
      title: 'npm: Packages, Scripts & package.json',
      minutes: 25,
      goal: 'Manage dependencies and project commands like every professional JS team does.',
      blocks: [
        {
          t: 'p',
          md: '**npm** is two things: a public registry of ~3 million packages, and the command-line tool that installs them into your project. The contract between your project and npm is a single file: **`package.json`**.',
        },
        {
          t: 'code',
          lang: 'bash',
          file: 'terminal',
          code: 'mkdir quote-api && cd quote-api\nnpm init -y                 # create package.json with defaults\nnpm install express         # runtime dependency\nnpm install -D nodemon      # dev-only dependency',
        },
        {
          t: 'code',
          lang: 'json',
          file: 'package.json',
          code: '{\n  "name": "quote-api",\n  "version": "1.0.0",\n  "type": "module",\n  "scripts": {\n    "dev": "nodemon server.js",\n    "start": "node server.js"\n  },\n  "dependencies": {\n    "express": "^4.19.2"\n  },\n  "devDependencies": {\n    "nodemon": "^3.1.0"\n  }\n}',
        },
        {
          t: 'ul',
          items: [
            '**dependencies** — needed in production (Express, Mongoose).',
            '**devDependencies** — needed only while developing (nodemon, test runners).',
            '**scripts** — named commands run with `npm run <name>`; `npm start` is a shortcut.',
            '**"type": "module"** — enables `import/export` syntax in Node.',
          ],
        },
        { t: 'h', text: 'Semver: what the ^ means' },
        {
          t: 'p',
          md: 'Versions read `MAJOR.MINOR.PATCH`. **Major** = breaking changes, **minor** = new features, **patch** = fixes. The caret `^4.19.2` accepts any compatible `4.x.y` upgrade but never `5.0.0`. The exact resolved versions are pinned in **`package-lock.json`** — commit it, so teammates and servers install identical trees.',
        },
        { t: 'h', text: 'node_modules and the golden rule' },
        {
          t: 'code',
          lang: 'bash',
          file: '.gitignore',
          code: 'node_modules\n.env',
        },
        {
          t: 'p',
          md: '`node_modules` is huge, machine-generated and entirely reproducible from `package.json` + the lockfile — **never commit it**. Anyone cloning the repo just runs `npm install`. (`.env` joins it in .gitignore for a different reason: it holds secrets. More in the deployment module.)',
        },
        {
          t: 'note',
          kind: 'tip',
          title: 'nodemon: your dev loop',
          md: 'nodemon restarts your server every time you save a file. The `"dev": "nodemon server.js"` script means your loop is: edit → save → it is already running the new code. From Node 18.11+ you can also use the built-in `node --watch server.js`.',
        },
      ],
      takeaways: [
        'package.json declares dependencies and scripts; package-lock.json pins exact versions.',
        'dependencies vs devDependencies: production code vs development tooling.',
        '^ allows minor/patch upgrades; major versions may break.',
        'Never commit node_modules or .env.',
      ],
      practice: {
        intro: 'Wire up a real project skeleton.',
        steps: [
          'Create a project with `npm init -y`, set `"type": "module"`, and install `chalk`.',
          'Write `index.js` that prints a colored greeting with chalk.',
          'Add a `dev` script using `node --watch index.js`, run it, and edit the file to watch it restart.',
          'Add a proper .gitignore, then delete node_modules and prove `npm install` restores it.',
        ],
      },
    },
    {
      id: 'http-server-from-scratch',
      title: 'An HTTP Server With Zero Dependencies',
      minutes: 35,
      goal: 'Build a JSON API with only the http core module — and feel exactly what Express will automate.',
      blocks: [
        {
          t: 'p',
          md: 'Express is wonderful *because* raw Node is verbose. Earn that appreciation once: here is a working JSON API in pure Node. Every concept — routing, status codes, headers, parsing bodies — exists here in its rawest form.',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'server.js',
          code: "import http from 'node:http'\n\nconst quotes = [\n  { id: 1, text: 'Simplicity is the soul of efficiency.' },\n  { id: 2, text: 'Programs must be written for people to read.' },\n]\n\nconst server = http.createServer((req, res) => {\n  const { method, url } = req\n\n  if (method === 'GET' && url === '/api/quotes') {\n    res.writeHead(200, { 'Content-Type': 'application/json' })\n    return res.end(JSON.stringify(quotes))\n  }\n\n  if (method === 'POST' && url === '/api/quotes') {\n    let body = ''\n    req.on('data', chunk => (body += chunk))       // body arrives in chunks!\n    req.on('end', () => {\n      const quote = { id: quotes.length + 1, ...JSON.parse(body) }\n      quotes.push(quote)\n      res.writeHead(201, { 'Content-Type': 'application/json' })\n      res.end(JSON.stringify(quote))\n    })\n    return\n  }\n\n  res.writeHead(404, { 'Content-Type': 'application/json' })\n  res.end(JSON.stringify({ error: 'Not found' }))\n})\n\nserver.listen(3000, () => console.log('API on http://localhost:3000'))",
        },
        { t: 'h', text: 'Test it without a browser' },
        {
          t: 'code',
          lang: 'bash',
          file: 'terminal',
          code: 'curl http://localhost:3000/api/quotes\n\ncurl -X POST http://localhost:3000/api/quotes \\\n  -H "Content-Type: application/json" \\\n  -d \'{"text":"Talk is cheap. Show me the code."}\'',
        },
        { t: 'h', text: 'Notice everything you did by hand' },
        {
          t: 'ul',
          items: [
            '**Routing** was an if/else chain on `method` and `url` — imagine 30 endpoints.',
            '**Body parsing** meant collecting chunks and JSON.parsing them yourself.',
            '**Headers and status codes** were set manually on every single response.',
            'URL parameters like `/api/quotes/2` would need string splitting.',
          ],
        },
        {
          t: 'note',
          kind: 'info',
          title: 'This is the Express sales pitch',
          md: 'Express replaces the if/else chain with declarative routes (`app.get("/api/quotes", …)`), the chunk-collecting with `express.json()`, and manual headers with `res.json()`. Same HTTP underneath — you now know what it abstracts.',
        },
      ],
      takeaways: [
        'http.createServer gives you a callback with (req, res) for every request.',
        'Request bodies arrive as a stream of chunks you must assemble.',
        'You set status codes and Content-Type headers explicitly on every response.',
        'Express automates exactly these chores — the HTTP fundamentals stay identical.',
      ],
      practice: {
        intro: 'Extend the raw server before you graduate to Express.',
        steps: [
          'Add `GET /api/quotes/random` returning one random quote.',
          'Add a 400 response when the POST body is not valid JSON (hint: try/catch around JSON.parse).',
          'Support `GET /api/quotes/:id` by splitting the URL and using find().',
          'Return proper 404 JSON when that id does not exist.',
        ],
      },
    },
    {
      id: 'event-loop',
      title: 'The Event Loop & Non-Blocking I/O',
      minutes: 25,
      goal: 'Understand the machinery that lets one Node thread serve thousands of users.',
      blocks: [
        {
          t: 'p',
          md: 'Node runs your JavaScript on **one thread**, yet handles enormous concurrency. The secret is that Node almost never *waits*. Slow operations (disk, network, database) are delegated to the system; when they finish, their callbacks join a queue; the **event loop** feeds that queue back into your single thread.',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'order.js',
          code: "console.log('1: start')\n\nsetTimeout(() => console.log('3: timer fired'), 0)\n\nPromise.resolve().then(() => console.log('2: microtask'))\n\nconsole.log('1.5: end of script')\n\n// Output order: 1 → 1.5 → 2 → 3\n// Sync code first, then microtasks (promises), then timers.",
        },
        {
          t: 'p',
          md: 'Two queues matter for intuition: the **microtask queue** (resolved promises — drained completely after each piece of sync code) and the **macrotask queues** (timers, I/O callbacks). Rule of thumb: *sync code → all pending promise callbacks → the next timer/I/O event*, repeat.',
        },
        { t: 'h', text: 'Why blocking is a crime in a server' },
        {
          t: 'code',
          lang: 'js',
          file: 'blocking-demo.js',
          code: "import http from 'node:http'\n\nhttp.createServer((req, res) => {\n  if (req.url === '/block') {\n    const end = Date.now() + 5000\n    while (Date.now() < end) {} // spins the ONE thread for 5s\n    return res.end('done blocking')\n  }\n  res.end('instant')\n}).listen(3000)\n\n// While /block spins, EVERY other visitor hangs too —\n// even the ones asking for /instant.",
        },
        {
          t: 'note',
          kind: 'warn',
          title: 'The one-sentence rule',
          md: 'Never block the event loop: no busy-waits, no huge synchronous file reads, no heavy CPU crunching inside request handlers. Use async APIs; push genuinely heavy CPU work to worker threads or separate services.',
        },
        { t: 'h', text: 'EventEmitter: the pattern under everything' },
        {
          t: 'p',
          md: 'Streams, servers, sockets — most Node objects are **EventEmitters**: you subscribe to named events with `.on()`, and code fires when they happen. You already used it: `req.on("data", …)` in the HTTP lesson.',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'emitter.js',
          code: "import { EventEmitter } from 'node:events'\n\nconst orders = new EventEmitter()\n\norders.on('placed', order =>\n  console.log(`📦 confirm email for order ${order.id}`)\n)\norders.on('placed', order =>\n  console.log(`📊 analytics ping for ${order.total}`)\n)\n\norders.emit('placed', { id: 42, total: 99 }) // both listeners run",
        },
      ],
      takeaways: [
        'One thread + delegated I/O + a callback queue = Node’s concurrency model.',
        'Microtasks (promises) run before timers; sync code always finishes first.',
        'Blocking the loop stalls every connected user — keep handlers async.',
        'EventEmitter (.on / .emit) is the pub-sub pattern beneath streams and servers.',
      ],
      practice: {
        intro: 'Prove the model to yourself.',
        steps: [
          'Predict the output order of a script mixing console.log, setTimeout(0) and a resolved promise — then run it.',
          'Run the blocking-demo server; open /block in one tab and /instant in another. Feel the freeze.',
          'Fix it: replace the busy-wait with `setTimeout(() => res.end("done"), 5000)` and confirm /instant stays fast.',
          'Build a tiny EventEmitter "chat room" that logs messages and a user-joined announcement.',
        ],
      },
    },
  ],
  quiz: [
    {
      q: 'What is Node.js, most precisely?',
      choices: [
        'A JavaScript framework like React',
        'A new programming language for servers',
        'A runtime: the V8 engine plus system APIs like fs and http',
        'A database query language',
      ],
      answer: 2,
      explain:
        'Node is a runtime environment — V8 executes the JavaScript, and Node adds the system-level APIs browsers do not have.',
    },
    {
      q: 'Which file should you commit: node_modules, package-lock.json, or .env?',
      choices: ['node_modules', 'package-lock.json', '.env', 'All three'],
      answer: 1,
      explain:
        'The lockfile pins exact dependency versions for reproducible installs. node_modules is regenerated by npm install; .env holds secrets and stays out of Git.',
    },
    {
      q: 'In `"express": "^4.19.2"`, what can npm install?',
      choices: [
        'Exactly 4.19.2 and nothing else',
        'Any 4.x.y version ≥ 4.19.2, but never 5.x',
        'Any version including 5.0.0',
        'Only patch updates like 4.19.3',
      ],
      answer: 1,
      explain:
        'The caret permits compatible upgrades: minor and patch versions within the same major. Breaking-change majors are excluded.',
    },
    {
      q: 'What prints last? console.log("A"); setTimeout(() => console.log("B"), 0); Promise.resolve().then(() => console.log("C"))',
      choices: ['A', 'B', 'C', 'The order is random'],
      answer: 1,
      explain:
        'Sync code runs first (A), then the microtask queue drains (C), then macrotasks like timers fire (B) — even with a 0ms delay.',
    },
    {
      q: 'Why is a while-loop that spins for 5 seconds catastrophic inside a request handler?',
      choices: [
        'It uses too much memory',
        'It blocks the single thread, freezing every other user’s request',
        'Node forbids loops in handlers',
        'It only affects that one request, but wastes CPU',
      ],
      answer: 1,
      explain:
        'Node serves all connections from one event loop thread. While it spins, no other callback — anyone’s — can run.',
    },
  ],
}
