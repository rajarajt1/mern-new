export default {
  id: 'express',
  title: 'Express.js — APIs Done Right',
  short: 'Express',
  color: 'm3',
  icon: 'server',
  tagline:
    'The minimalist framework that turns Node’s raw HTTP into clean, declarative routes, composable middleware and production-shaped REST APIs.',
  description:
    'Routing, middleware, REST design, error handling and the project structure used by real Express backends.',
  outcomes: [
    'Spin up an Express server and return JSON responses',
    'Design routes with URL params, query strings and routers',
    'Explain middleware and compose the request pipeline',
    'Build a complete CRUD REST API with correct status codes',
    'Handle errors and validation centrally, including async errors',
    'Structure a backend in routes/controllers layers with env config',
  ],
  lessons: [
    {
      id: 'hello-express',
      title: 'Hello, Express',
      minutes: 20,
      goal: 'Replace 40 lines of raw Node with 10 lines of Express — and understand each one.',
      blocks: [
        {
          t: 'p',
          md: 'Express is a thin layer over the `http` module you already used. It gives you three gifts: **declarative routing** (`app.get(path, handler)`), **helper-rich req/res objects** (`res.json()`, `req.body`), and a **middleware pipeline**. Install it and compare with the raw version from the Node module:',
        },
        {
          t: 'code',
          lang: 'bash',
          file: 'terminal',
          code: 'mkdir quotes-api && cd quotes-api\nnpm init -y && npm pkg set type=module\nnpm install express\nnpm install -D nodemon',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'server.js',
          code: "import express from 'express'\n\nconst app = express()\napp.use(express.json()) // parse JSON bodies → req.body\n\nconst quotes = [\n  { id: 1, text: 'Simplicity is the soul of efficiency.' },\n  { id: 2, text: 'Programs must be written for people to read.' },\n]\n\napp.get('/api/quotes', (req, res) => {\n  res.json(quotes) // sets Content-Type + status 200 + stringifies\n})\n\napp.post('/api/quotes', (req, res) => {\n  const quote = { id: quotes.length + 1, text: req.body.text }\n  quotes.push(quote)\n  res.status(201).json(quote)\n})\n\nconst PORT = process.env.PORT || 3000\napp.listen(PORT, () => console.log(`API ready on http://localhost:${PORT}`))",
        },
        {
          t: 'p',
          md: 'Compare it to the raw-Node version: no manual header writing, no chunk collecting, no if/else routing. `res.json()` handles serialization and headers; `express.json()` middleware fills `req.body`; each route declares itself.',
        },
        {
          t: 'code',
          lang: 'json',
          file: 'package.json (scripts)',
          code: '{\n  "scripts": {\n    "dev": "nodemon server.js",\n    "start": "node server.js"\n  }\n}',
        },
        {
          t: 'note',
          kind: 'tip',
          title: 'The req/res cheat sheet',
          md: 'Read: `req.params`, `req.query`, `req.body`, `req.headers`. Respond: `res.json(data)`, `res.status(code)`, `res.send(text)`, `res.sendStatus(204)`. Chain them: `res.status(201).json(quote)`.',
        },
      ],
      takeaways: [
        'Express = routing + req/res helpers + middleware on top of node:http.',
        'express.json() middleware is required to read JSON request bodies.',
        'res.json() sets headers, status and serialization in one call.',
        'Read PORT from process.env with a local fallback — production hosts assign it.',
      ],
      practice: {
        intro: 'Get the baseline API running.',
        steps: [
          'Build and run the quotes API above with `npm run dev`.',
          'Add `GET /api/health` returning `{ status: "ok", uptime: process.uptime() }`.',
          'POST a new quote with curl or Postman and confirm the 201 + response body.',
          'Break it on purpose: remove `app.use(express.json())` and observe what req.body becomes.',
        ],
      },
    },
    {
      id: 'routing',
      title: 'Routing in Depth',
      minutes: 30,
      goal: 'Capture URL parameters, read query strings, and organize routes with express.Router.',
      blocks: [
        {
          t: 'p',
          md: 'Real APIs address individual resources (`/api/quotes/42`) and accept options (`?author=hopper&limit=5`). Express parses both for you.',
        },
        { t: 'h', text: 'Route params: the :id pattern' },
        {
          t: 'code',
          lang: 'js',
          file: 'params.js',
          code: "// /api/quotes/42 → req.params.id === '42'  (always a string!)\napp.get('/api/quotes/:id', (req, res) => {\n  const id = Number(req.params.id)\n  const quote = quotes.find(q => q.id === id)\n\n  if (!quote) {\n    return res.status(404).json({ error: 'Quote not found' })\n  }\n  res.json(quote)\n})",
        },
        {
          t: 'note',
          kind: 'warn',
          title: 'Params are strings',
          md: '`req.params.id` for `/quotes/42` is `"42"`, not `42`. Convert with `Number()` before strict comparison — `q.id === "42"` silently matches nothing. (With MongoDB later, ids stay strings, so this bites in both directions.)',
        },
        { t: 'h', text: 'Query strings: optional modifiers' },
        {
          t: 'code',
          lang: 'js',
          file: 'query.js',
          code: "// /api/quotes?author=hopper&limit=1\napp.get('/api/quotes', (req, res) => {\n  const { author, limit } = req.query\n  let result = quotes\n\n  if (author) {\n    result = result.filter(q =>\n      q.author.toLowerCase().includes(author.toLowerCase())\n    )\n  }\n  if (limit) result = result.slice(0, Number(limit))\n\n  res.json(result)\n})",
        },
        {
          t: 'p',
          md: 'Convention worth internalizing: **params identify** a resource (required, part of the path), **queries modify** the request (optional filters, sorting, pagination).',
        },
        { t: 'h', text: 'express.Router: routes as modules' },
        {
          t: 'p',
          md: 'Dumping every route into server.js stops scaling around the third resource. A **Router** is a mini-app you mount at a prefix:',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'routes/quotes.routes.js',
          code: "import { Router } from 'express'\n\nconst router = Router()\n\nrouter.get('/', listQuotes)        // GET  /api/quotes\nrouter.get('/:id', getQuote)       // GET  /api/quotes/42\nrouter.post('/', createQuote)      // POST /api/quotes\nrouter.put('/:id', updateQuote)\nrouter.delete('/:id', deleteQuote)\n\nexport default router",
        },
        {
          t: 'code',
          lang: 'js',
          file: 'server.js',
          code: "import quotesRouter from './routes/quotes.routes.js'\nimport usersRouter from './routes/users.routes.js'\n\napp.use('/api/quotes', quotesRouter)\napp.use('/api/users', usersRouter)",
        },
      ],
      takeaways: [
        ':id segments land in req.params — as strings.',
        '?key=value pairs land in req.query — use them for filters and pagination.',
        'Params identify resources; queries modify the request.',
        'One Router per resource, mounted with app.use(prefix, router).',
      ],
      practice: {
        intro: 'Grow the quotes API.',
        steps: [
          'Move all quote routes into routes/quotes.routes.js and mount at /api/quotes.',
          'Implement GET /api/quotes/:id with a correct 404 case.',
          'Support ?search= to match quote text, plus ?limit=.',
          'Add DELETE /api/quotes/:id returning 204 on success.',
        ],
      },
    },
    {
      id: 'middleware',
      title: 'Middleware: The Heart of Express',
      minutes: 30,
      goal: 'Understand the pipeline every request flows through — and write your own stages for it.',
      blocks: [
        {
          t: 'p',
          md: 'An Express app is a **pipeline of functions**. Each request enters at the top and flows through every `app.use()` and matching route in order. Each function — a **middleware** — can inspect or modify `req`/`res`, then either **respond** or call **`next()`** to pass the request onward.',
        },
        {
          t: 'flow',
          steps: [
            { t: 'Request in', d: 'POST /api/quotes arrives', mc: 'm5' },
            { t: 'Logger', d: 'logs method + path, calls next()', mc: 'm3' },
            { t: 'express.json()', d: 'parses body onto req.body, next()', mc: 'm3' },
            { t: 'Auth check', d: 'verifies token or responds 401', mc: 'm3' },
            { t: 'Route handler', d: 'creates the quote, res.json()', mc: 'm2' },
          ],
        },
        {
          t: 'code',
          lang: 'js',
          file: 'logger.js',
          code: "// a middleware is just (req, res, next)\nexport function logger(req, res, next) {\n  console.log(`${req.method} ${req.url} — ${new Date().toISOString()}`)\n  next() // forget this and the request hangs forever\n}\n\n// usage — order matters, top to bottom:\napp.use(logger)\napp.use(express.json())",
        },
        {
          t: 'note',
          kind: 'warn',
          title: 'The hanging request',
          md: 'A middleware must either send a response **or** call `next()`. Doing neither leaves the client spinning until timeout — the classic “my API never responds” bug.',
        },
        { t: 'h', text: 'Scoped middleware: protect specific routes' },
        {
          t: 'code',
          lang: 'js',
          file: 'requireAuth.js',
          code: "function requireAuth(req, res, next) {\n  const token = req.headers.authorization?.split(' ')[1]\n  if (!token) {\n    return res.status(401).json({ error: 'Login required' })\n  }\n  req.user = verifyToken(token) // attach data for later handlers\n  next()\n}\n\n// pass it before the handler — only this route is guarded:\napp.post('/api/quotes', requireAuth, createQuote)",
        },
        {
          t: 'p',
          md: 'Note the pattern `req.user = …` — middleware often **enriches the request** so downstream handlers get pre-computed context. Authentication (module 6) works exactly this way.',
        },
        { t: 'h', text: 'The third-party ecosystem' },
        {
          t: 'table',
          head: ['Package', 'Job', 'One-liner'],
          rows: [
            ['cors', 'Allow browser apps on other origins to call you', 'app.use(cors())'],
            ['morgan', 'Production-grade request logging', "app.use(morgan('dev'))"],
            ['helmet', 'Security headers by default', 'app.use(helmet())'],
            ['express.static', 'Serve files from a folder (built-in)', "app.use(express.static('public'))"],
          ],
        },
      ],
      takeaways: [
        'Middleware = (req, res, next); the stack runs in registration order.',
        'Respond or call next() — never neither.',
        'Route-scoped middleware (auth checks) goes between the path and the handler.',
        'Middleware can attach data to req for downstream handlers — the auth pattern.',
      ],
      practice: {
        intro: 'Instrument the quotes API.',
        steps: [
          'Write a logger middleware that also measures response time (hint: res.on("finish", …)).',
          'Write requireKey middleware rejecting requests without header `x-api-key: dev123`, and guard only the POST/DELETE routes.',
          'Install cors and enable it; you will need it the moment React calls this API.',
          'Reorder your logger after the routes and observe what stops being logged — then put it back.',
        ],
      },
    },
    {
      id: 'rest-crud',
      title: 'Designing a REST API: Full CRUD',
      minutes: 35,
      goal: 'Assemble routes, status codes and conventions into a complete, correct CRUD API.',
      blocks: [
        {
          t: 'p',
          md: '**REST** is a set of conventions that make APIs predictable: URLs name **resources** (nouns), HTTP methods express **actions** (verbs), status codes report **outcomes**. If you know one well-designed REST API, you can guess the rest.',
        },
        {
          t: 'table',
          head: ['Action', 'Method + Path', 'Success status'],
          rows: [
            ['List todos', 'GET /api/todos', '200 + array'],
            ['Read one', 'GET /api/todos/:id', '200 + object'],
            ['Create', 'POST /api/todos', '201 + created object'],
            ['Update', 'PUT/PATCH /api/todos/:id', '200 + updated object'],
            ['Delete', 'DELETE /api/todos/:id', '204, empty body'],
          ],
        },
        {
          t: 'code',
          lang: 'js',
          file: 'routes/todos.routes.js — complete',
          code: "import { Router } from 'express'\n\nconst router = Router()\nlet todos = []\nlet nextId = 1\n\n// LIST\nrouter.get('/', (req, res) => {\n  res.json(todos)\n})\n\n// READ ONE\nrouter.get('/:id', (req, res) => {\n  const todo = todos.find(t => t.id === Number(req.params.id))\n  if (!todo) return res.status(404).json({ error: 'Todo not found' })\n  res.json(todo)\n})\n\n// CREATE\nrouter.post('/', (req, res) => {\n  const { text } = req.body\n  if (!text?.trim()) {\n    return res.status(400).json({ error: 'text is required' })\n  }\n  const todo = { id: nextId++, text: text.trim(), done: false }\n  todos.push(todo)\n  res.status(201).json(todo)\n})\n\n// UPDATE\nrouter.patch('/:id', (req, res) => {\n  const todo = todos.find(t => t.id === Number(req.params.id))\n  if (!todo) return res.status(404).json({ error: 'Todo not found' })\n\n  const { text, done } = req.body\n  if (text !== undefined) todo.text = text\n  if (done !== undefined) todo.done = Boolean(done)\n  res.json(todo)\n})\n\n// DELETE\nrouter.delete('/:id', (req, res) => {\n  const before = todos.length\n  todos = todos.filter(t => t.id !== Number(req.params.id))\n  if (todos.length === before) {\n    return res.status(404).json({ error: 'Todo not found' })\n  }\n  res.sendStatus(204)\n})\n\nexport default router",
        },
        {
          t: 'p',
          md: 'This in-memory version is deliberately database-free so the REST shape stays visible. In the MongoDB module you will swap the array operations for Mongoose calls **without touching the route design** — that separation is the point.',
        },
        {
          t: 'note',
          kind: 'tip',
          title: 'API design smells',
          md: 'Verbs in URLs (`/getTodos`, `/todos/delete/4`), returning 200 for failures with `{ success: false }`, and inconsistent plurals (`/todo/4` vs `/todos`) are the three classic smells. Nouns, real status codes, consistent plural resources.',
        },
      ],
      takeaways: [
        'Resources are plural nouns in the URL; the method carries the verb.',
        '201 for created, 204 for deleted, 400 for bad input, 404 for missing resources.',
        'Validate input at the boundary and fail fast with a helpful message.',
        'Keep route design independent of storage — the DB swap comes later, routes stay.',
      ],
      practice: {
        intro: 'Build a fresh CRUD API for a `books` resource.',
        steps: [
          'Scaffold routes for list/read/create/update/delete of books ({ title, author, read }).',
          'Enforce that title and author are non-empty strings on create (400 otherwise).',
          'Test every endpoint including both 404 paths with Postman or curl.',
          'Add ?read=true filtering to the list endpoint.',
        ],
      },
    },
    {
      id: 'errors-and-validation',
      title: 'Error Handling & Validation',
      minutes: 30,
      goal: 'Centralize failures: one 404 handler, one error handler, zero unhandled crashes.',
      blocks: [
        {
          t: 'p',
          md: 'Sprinkling `res.status(500)` through every handler duplicates logic and misses cases. Express has a dedicated mechanism: an **error-handling middleware** with *four* arguments `(err, req, res, next)`, registered last. Anything passed to `next(err)` — or thrown inside an async handler in Express 5 — lands there.',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'server.js — the tail of the pipeline',
          code: "// after ALL routes: catch unknown paths\napp.use((req, res) => {\n  res.status(404).json({ error: `No route for ${req.method} ${req.url}` })\n})\n\n// the error handler — four params make it one\napp.use((err, req, res, next) => {\n  console.error(err) // log the real thing for yourself\n  const status = err.status || 500\n  res.status(status).json({\n    error: status === 500 ? 'Something went wrong' : err.message,\n  })\n})",
        },
        { t: 'h', text: 'Async errors: the classic trap' },
        {
          t: 'p',
          md: 'In **Express 4**, an error thrown inside an `async` handler is a rejected promise Express never sees — the request hangs. You must catch and forward with `next(err)`. **Express 5 fixes this** and forwards rejected promises automatically, but you will meet Express 4 code everywhere, so know both:',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'async-handlers.js',
          code: "// Express 4 — wrap or try/catch:\nrouter.get('/:id', async (req, res, next) => {\n  try {\n    const todo = await Todo.findById(req.params.id)\n    if (!todo) {\n      const err = new Error('Todo not found')\n      err.status = 404\n      throw err\n    }\n    res.json(todo)\n  } catch (err) {\n    next(err) // → error middleware\n  }\n})\n\n// Express 5 — throwing inside async handlers just works:\nrouter.get('/:id', async (req, res) => {\n  const todo = await Todo.findById(req.params.id)\n  if (!todo) throw Object.assign(new Error('Todo not found'), { status: 404 })\n  res.json(todo)\n})",
        },
        { t: 'h', text: 'Validation at the boundary' },
        {
          t: 'p',
          md: 'Never trust `req.body`. Validate shape and types before your logic runs — by hand for small apps, or with a schema library like **zod** as apps grow:',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'validate.js',
          code: "import { z } from 'zod'\n\nconst TodoInput = z.object({\n  text: z.string().trim().min(1).max(200),\n  done: z.boolean().optional(),\n})\n\nexport function validateTodo(req, res, next) {\n  const parsed = TodoInput.safeParse(req.body)\n  if (!parsed.success) {\n    return res.status(400).json({\n      error: 'Invalid input',\n      details: parsed.error.issues.map(i => `${i.path.join('.')}: ${i.message}`),\n    })\n  }\n  req.body = parsed.data // sanitized!\n  next()\n}\n\n// router.post('/', validateTodo, createTodo)",
        },
        {
          t: 'note',
          kind: 'info',
          title: 'Never leak internals',
          md: 'Stack traces and database error messages reveal your structure to attackers. Log the full error server-side; send clients a generic message for 500s and a *specific but safe* one for 4xx.',
        },
      ],
      takeaways: [
        'One 404 catch-all and one (err, req, res, next) handler close the pipeline.',
        'Express 4 async handlers need try/catch + next(err); Express 5 forwards automatically.',
        'Attach err.status so the central handler can answer with the right code.',
        'Validate and sanitize req.body before it reaches your logic.',
      ],
      practice: {
        intro: 'Retrofit robustness onto your books API.',
        steps: [
          'Add the 404 catch-all and central error handler.',
          'Refactor one route to throw a status-tagged error instead of responding inline.',
          'Add zod validation middleware to POST and PATCH.',
          'Verify: unknown route → 404 JSON; bad body → 400 with details; thrown error → clean 500, full log in the terminal.',
        ],
      },
    },
    {
      id: 'project-structure',
      title: 'Structuring a Real Express App',
      minutes: 25,
      goal: 'Adopt the routes/controllers layout and environment-based config that scale past toy apps.',
      blocks: [
        {
          t: 'p',
          md: 'When everything lives in `server.js`, adding a feature means scrolling. The standard cure is **separation by responsibility**: routes declare *what exists*, controllers implement *what happens*, and config is isolated from code.',
        },
        {
          t: 'code',
          lang: 'bash',
          file: 'the layout you will reuse all guide long',
          code: 'quotes-api/\n├── server.js            # app assembly: middleware + routers + listen\n├── .env                 # secrets & config (gitignored)\n├── routes/\n│   └── todos.routes.js  # path → controller wiring only\n├── controllers/\n│   └── todos.controller.js  # the actual logic\n├── middleware/\n│   ├── logger.js\n│   └── errors.js\n└── models/              # (empty until the MongoDB module)',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'controllers/todos.controller.js',
          code: "let todos = []\nlet nextId = 1\n\nexport function listTodos(req, res) {\n  res.json(todos)\n}\n\nexport function createTodo(req, res) {\n  const todo = { id: nextId++, text: req.body.text.trim(), done: false }\n  todos.push(todo)\n  res.status(201).json(todo)\n}\n// …getTodo, updateTodo, deleteTodo",
        },
        {
          t: 'code',
          lang: 'js',
          file: 'routes/todos.routes.js',
          code: "import { Router } from 'express'\nimport * as todos from '../controllers/todos.controller.js'\nimport { validateTodo } from '../middleware/validate.js'\n\nconst router = Router()\n\nrouter.get('/', todos.listTodos)\nrouter.post('/', validateTodo, todos.createTodo)\nrouter.get('/:id', todos.getTodo)\nrouter.patch('/:id', validateTodo, todos.updateTodo)\nrouter.delete('/:id', todos.deleteTodo)\n\nexport default router",
        },
        { t: 'h', text: 'Environment config with dotenv' },
        {
          t: 'p',
          md: 'Ports, database URLs and secrets differ between your laptop and production — so they live in the **environment**, not the code. A `.env` file feeds `process.env` in development:',
        },
        {
          t: 'code',
          lang: 'bash',
          file: '.env  (gitignored — commit a .env.example instead)',
          code: 'PORT=3000\nDATABASE_URL=mongodb://localhost:27017/quotes\nJWT_SECRET=change-me-in-production',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'server.js',
          code: "import 'dotenv/config' // loads .env before anything reads process.env\nimport express from 'express'\n\nconst app = express()\n// …middleware & routers…\n\napp.listen(process.env.PORT || 3000)",
        },
        {
          t: 'note',
          kind: 'tip',
          title: 'The assembly-only server.js',
          md: 'A healthy `server.js` reads like a table of contents: imports, `app.use()` lines, router mounts, error handlers, `listen`. If logic creeps in, a controller is missing.',
        },
      ],
      takeaways: [
        'Routes wire paths to controllers; controllers hold logic; server.js only assembles.',
        'Configuration lives in process.env, loaded from .env in development.',
        'Commit .env.example with placeholder values; never the real .env.',
        'This layout is exactly what the MongoDB module extends with models/.',
      ],
      practice: {
        intro: 'Refactor — the skill you will use on every real codebase.',
        steps: [
          'Restructure your books API into routes/, controllers/, middleware/.',
          'Move PORT into .env and load it with dotenv; add .env to .gitignore.',
          'Create .env.example documenting every variable.',
          'Confirm all endpoints still work exactly as before — refactors must not change behavior.',
        ],
      },
    },
  ],
  quiz: [
    {
      q: 'What does app.use(express.json()) actually do?',
      choices: [
        'Makes all responses JSON automatically',
        'Parses incoming JSON request bodies onto req.body',
        'Validates that request bodies match a schema',
        'Enables CORS for JSON requests',
      ],
      answer: 1,
      explain:
        'It is body-parsing middleware: it reads the request stream, parses JSON, and attaches the result to req.body. Responses are your job.',
    },
    {
      q: 'For GET /api/books/7?fields=title, where do 7 and "title" appear?',
      choices: [
        'Both in req.params',
        'req.params.id === "7" and req.query.fields === "title"',
        'req.body.id === 7 and req.query.fields === "title"',
        'req.query.id === "7" and req.params.fields === "title"',
      ],
      answer: 1,
      explain:
        'Path segments declared as :id land in req.params (as strings); ?key=value pairs land in req.query.',
    },
    {
      q: 'A middleware neither sends a response nor calls next(). What does the client experience?',
      choices: [
        'A 500 error',
        'A 404 error',
        'The request hangs until it times out',
        'Express skips to the next middleware automatically',
      ],
      answer: 2,
      explain:
        'The pipeline stops dead: no response is ever written, so the connection stays open until the client gives up.',
    },
    {
      q: 'Which status should a successful POST /api/todos return?',
      choices: ['200', '201', '204', '302'],
      answer: 1,
      explain:
        '201 Created is the REST convention for successful creation, typically with the new resource in the body. 204 is for successful responses with no body (like DELETE).',
    },
    {
      q: 'What makes Express recognize a middleware as the error handler?',
      choices: [
        'Naming the function errorHandler',
        'Registering it before all routes',
        'Its four-argument signature (err, req, res, next)',
        'Calling app.useError() instead of app.use()',
      ],
      answer: 2,
      explain:
        'Express inspects function arity: exactly four parameters marks an error-handling middleware. It should be registered last.',
    },
  ],
}
