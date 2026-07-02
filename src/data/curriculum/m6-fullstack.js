export default {
  id: 'fullstack',
  title: 'Full-Stack Integration',
  short: 'Integration',
  color: 'm6',
  icon: 'layers',
  tagline:
    'The letters become a word. Connect React to Express, add JWT authentication, and build complete features that flow from click to database and back.',
  description:
    'Wiring React to your API: project architecture, CORS, JWT auth, protected routes and an end-to-end feature build.',
  outcomes: [
    'Structure a MERN monorepo and run client + server together',
    'Explain and fix CORS correctly (proxy vs headers)',
    'Build register/login with bcrypt password hashing and JWTs',
    'Protect API routes and client routes with auth state',
    'Ship a complete CRUD feature: UI → API → DB → UI',
    'Apply the baseline security checklist to any Express app',
  ],
  lessons: [
    {
      id: 'mern-architecture',
      title: 'Architecture of a MERN App',
      minutes: 25,
      goal: 'Set up the two-app workspace — React client, Express server — and make them talk in development.',
      blocks: [
        {
          t: 'p',
          md: 'A MERN project is **two applications in one repository**: a React app (the client) and an Express app (the server). In development they run as two processes on two ports; in production the server often serves the built client as static files.',
        },
        {
          t: 'code',
          lang: 'bash',
          file: 'the standard monorepo layout',
          code: 'mern-notes/\n├── client/                  # React (Vite)\n│   ├── src/\n│   │   ├── api/             # fetch wrappers — ALL server calls live here\n│   │   ├── components/\n│   │   ├── context/\n│   │   ├── hooks/\n│   │   └── pages/\n│   └── vite.config.js\n├── server/                  # Express + Mongoose\n│   ├── controllers/\n│   ├── middleware/\n│   ├── models/\n│   ├── routes/\n│   ├── server.js\n│   └── .env\n└── README.md',
        },
        { t: 'h', text: 'The CORS problem, explained once and for all' },
        {
          t: 'p',
          md: 'Your client runs on `localhost:5173`, your API on `localhost:3000` — different **origins**. Browsers block cross-origin responses unless the server opts in via headers (the **CORS** mechanism). Two clean solutions:',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'option A — dev proxy (client/vite.config.js)',
          code: "import { defineConfig } from 'vite'\nimport react from '@vitejs/plugin-react'\n\nexport default defineConfig({\n  plugins: [react()],\n  server: {\n    proxy: {\n      // fetch('/api/notes') → forwarded to Express, same-origin as far\n      // as the browser can tell. No CORS headers needed in dev.\n      '/api': 'http://localhost:3000',\n    },\n  },\n})",
        },
        {
          t: 'code',
          lang: 'js',
          file: 'option B — CORS headers (server)',
          code: "import cors from 'cors'\n\n// allow exactly your frontend origin (never '*' when sending credentials)\napp.use(cors({ origin: 'http://localhost:5173' }))",
        },
        {
          t: 'note',
          kind: 'tip',
          title: 'Use the proxy in dev',
          md: 'With the proxy, client code calls relative paths (`/api/notes`) that work unchanged in production when the same server hosts both. You will still configure CORS for real when the API and frontend are deployed to different domains.',
        },
        { t: 'h', text: 'Running both apps with one command' },
        {
          t: 'code',
          lang: 'json',
          file: 'root package.json',
          code: '{\n  "name": "mern-notes",\n  "scripts": {\n    "dev": "concurrently -n api,web -c blue,green \\"npm run dev --prefix server\\" \\"npm run dev --prefix client\\""\n  },\n  "devDependencies": {\n    "concurrently": "^9.0.0"\n  }\n}',
        },
      ],
      takeaways: [
        'MERN = two apps: client (React) and server (Express), usually in one repo.',
        'CORS is the browser enforcing opt-in for cross-origin responses.',
        'Dev proxy makes /api same-origin in development; cors() with an explicit origin for cross-domain production.',
        'concurrently runs both dev servers with one npm script.',
      ],
      practice: {
        intro: 'Assemble the workspace this module builds on.',
        steps: [
          'Create mern-notes/ with a Vite React client and your Express+Mongoose notes API in server/.',
          'Add the Vite proxy and confirm fetch("/api/notes") works from the React devtools console.',
          'Remove the proxy temporarily, call the API directly, and read the CORS error in the console — know your enemy.',
          'Add the concurrently root script so `npm run dev` boots both.',
        ],
      },
    },
    {
      id: 'react-to-api',
      title: 'Connecting React to Your API',
      minutes: 30,
      goal: 'Build a clean API layer in the client and drive full CRUD against Express from the UI.',
      blocks: [
        {
          t: 'p',
          md: 'Scattering `fetch` calls through components makes changes painful. Centralize them: one module owns URLs, headers and error handling; components import *functions with names*.',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'client/src/api/client.js',
          code: "const BASE = import.meta.env.VITE_API_URL ?? '' // '' → same origin/proxy\n\nasync function request(path, options = {}) {\n  const res = await fetch(`${BASE}${path}`, {\n    headers: { 'Content-Type': 'application/json', ...options.headers },\n    ...options,\n  })\n\n  // DELETE returns 204 — no body to parse\n  const data = res.status === 204 ? null : await res.json().catch(() => null)\n\n  if (!res.ok) {\n    throw new Error(data?.error ?? `Request failed (${res.status})`)\n  }\n  return data\n}\n\nexport const api = {\n  get: path => request(path),\n  post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) }),\n  patch: (path, body) => request(path, { method: 'PATCH', body: JSON.stringify(body) }),\n  delete: path => request(path, { method: 'DELETE' }),\n}",
        },
        {
          t: 'code',
          lang: 'js',
          file: 'client/src/api/notes.js',
          code: "import { api } from './client.js'\n\nexport const listNotes = () => api.get('/api/notes')\nexport const createNote = data => api.post('/api/notes', data)\nexport const updateNote = (id, data) => api.patch(`/api/notes/${id}`, data)\nexport const deleteNote = id => api.delete(`/api/notes/${id}`)",
        },
        {
          t: 'note',
          kind: 'info',
          title: 'Environment variables in Vite',
          md: 'Client env vars must start with `VITE_` and are **baked in at build time — and visible to anyone with devtools**. Only ever put public config there (API URLs), never secrets. Server secrets stay in the server’s .env.',
        },
        { t: 'h', text: 'CRUD from the component' },
        {
          t: 'code',
          lang: 'jsx',
          file: 'client/src/pages/NotesPage.jsx',
          code: "import { useEffect, useState } from 'react'\nimport * as notesApi from '../api/notes.js'\n\nexport default function NotesPage() {\n  const [notes, setNotes] = useState([])\n  const [loading, setLoading] = useState(true)\n  const [error, setError] = useState(null)\n\n  useEffect(() => {\n    notesApi\n      .listNotes()\n      .then(setNotes)\n      .catch(e => setError(e.message))\n      .finally(() => setLoading(false))\n  }, [])\n\n  async function handleAdd(title) {\n    const created = await notesApi.createNote({ title })\n    setNotes(prev => [created, ...prev]) // server's copy has _id + timestamps\n  }\n\n  async function handleToggle(note) {\n    const updated = await notesApi.updateNote(note._id, { done: !note.done })\n    setNotes(prev => prev.map(n => (n._id === updated._id ? updated : n)))\n  }\n\n  async function handleDelete(id) {\n    await notesApi.deleteNote(id)\n    setNotes(prev => prev.filter(n => n._id !== id))\n  }\n\n  if (loading) return <p>Loading…</p>\n  if (error) return <p role=\"alert\">{error}</p>\n\n  return (\n    <NotesList notes={notes} onToggle={handleToggle} onDelete={handleDelete} />\n  )\n}",
        },
        {
          t: 'p',
          md: 'Note the state discipline: after each mutation, local state is updated **from the server’s response**, not from what we *hoped* happened. The server is the source of truth; the UI mirrors it.',
        },
        {
          t: 'note',
          kind: 'tip',
          title: 'Key by _id now',
          md: 'MongoDB documents arrive with `_id` (a 24-char string). That is your React `key` and your update/delete handle: `key={note._id}`.',
        },
      ],
      takeaways: [
        'One api/ module owns fetch, headers and error normalization.',
        'VITE_ env vars are public, build-time constants — never secrets.',
        'Update state from server responses; the database is the source of truth.',
        'Mongo _id becomes the React key and the resource identifier in URLs.',
      ],
      practice: {
        intro: 'Wire your notes UI to the real API.',
        steps: [
          'Build the api/client.js wrapper and notes.js functions.',
          'Render the notes list with loading/error/empty states.',
          'Implement create (form), toggle (checkbox) and delete (button) against Express.',
          'Kill the server and confirm the UI degrades gracefully with the error state.',
        ],
      },
    },
    {
      id: 'jwt-auth-server',
      title: 'Authentication I: Hashing & JWTs on the Server',
      minutes: 40,
      goal: 'Build register and login endpoints that never store plaintext passwords and issue signed tokens.',
      blocks: [
        {
          t: 'p',
          md: 'Two iron rules before any code. **One:** passwords are never stored — only slow, salted **hashes** (bcrypt). **Two:** HTTP is stateless, so after login the server issues a **JWT** (JSON Web Token): a signed statement like “user 665f… is authenticated”, which the client presents on every request.',
        },
        {
          t: 'code',
          lang: 'bash',
          file: 'terminal',
          code: 'npm install bcryptjs jsonwebtoken',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'models/User.js',
          code: "import mongoose from 'mongoose'\nimport bcrypt from 'bcryptjs'\n\nconst userSchema = new mongoose.Schema(\n  {\n    name: { type: String, required: true, trim: true },\n    email: {\n      type: String,\n      required: true,\n      unique: true,\n      lowercase: true,\n      trim: true,\n    },\n    password: { type: String, required: true, minlength: 8, select: false },\n  },\n  { timestamps: true }\n)\n\n// hash automatically whenever the password field changes\nuserSchema.pre('save', async function () {\n  if (!this.isModified('password')) return\n  this.password = await bcrypt.hash(this.password, 12)\n})\n\nuserSchema.methods.checkPassword = function (plain) {\n  return bcrypt.compare(plain, this.password)\n}\n\nexport const User = mongoose.model('User', userSchema)",
        },
        {
          t: 'p',
          md: 'Details that matter: `select: false` keeps the hash out of every query by default; the `pre("save")` hook means no controller can forget to hash; `unique: true` prevents duplicate accounts (remember — that raises error code 11000, answer with 409).',
        },
        { t: 'h', text: 'Register and login' },
        {
          t: 'code',
          lang: 'js',
          file: 'controllers/auth.controller.js',
          code: "import jwt from 'jsonwebtoken'\nimport { User } from '../models/User.js'\n\nfunction signToken(userId) {\n  return jwt.sign({ sub: userId }, process.env.JWT_SECRET, {\n    expiresIn: '7d',\n  })\n}\n\nexport async function register(req, res, next) {\n  try {\n    const { name, email, password } = req.body\n    const user = await User.create({ name, email, password })\n    res.status(201).json({\n      token: signToken(user._id),\n      user: { id: user._id, name: user.name, email: user.email },\n    })\n  } catch (err) {\n    if (err.code === 11000) {\n      return res.status(409).json({ error: 'Email already registered' })\n    }\n    next(err)\n  }\n}\n\nexport async function login(req, res, next) {\n  try {\n    const { email, password } = req.body\n    const user = await User.findOne({ email }).select('+password')\n\n    // same message for both failures — don't reveal which emails exist\n    if (!user || !(await user.checkPassword(password))) {\n      return res.status(401).json({ error: 'Invalid email or password' })\n    }\n\n    res.json({\n      token: signToken(user._id),\n      user: { id: user._id, name: user.name, email: user.email },\n    })\n  } catch (err) {\n    next(err)\n  }\n}",
        },
        { t: 'h', text: 'What a JWT actually is' },
        {
          t: 'p',
          md: 'Three base64url parts joined by dots: `header.payload.signature`. The payload (your `{ sub, iat, exp }`) is **readable by anyone** — it is encoded, not encrypted. What makes it trustworthy is the **signature**: only a holder of `JWT_SECRET` can produce it, so any tampering is detectable. Never put sensitive data in the payload; never commit the secret.',
        },
        {
          t: 'note',
          kind: 'warn',
          title: 'Login responses stay vague on purpose',
          md: 'Returning “email not found” vs “wrong password” lets attackers enumerate accounts. One combined message, one status: `401 Invalid email or password`.',
        },
      ],
      takeaways: [
        'Passwords are bcrypt-hashed in a pre-save hook; select: false hides the hash.',
        'JWT = signed (not encrypted) claims; the secret lives in .env.',
        'Register → 201 + token; login → findOne + compare → 401 on any mismatch.',
        'Duplicate email = Mongo error 11000 = HTTP 409.',
      ],
      practice: {
        intro: 'Add auth endpoints to your notes API.',
        steps: [
          'Create the User model with the pre-save hash hook and checkPassword method.',
          'Implement POST /api/auth/register and /api/auth/login as above.',
          'Register a user, then check in mongosh that the stored password is a hash.',
          'Decode your token’s payload at jwt.io (or with atob) and find your user id and exp.',
        ],
      },
    },
    {
      id: 'auth-client-protected',
      title: 'Authentication II: Protecting Both Sides',
      minutes: 40,
      goal: 'Verify tokens in Express middleware, keep auth state in React context, and gate routes on both ends.',
      blocks: [
        { t: 'h', text: 'Server side: the auth middleware' },
        {
          t: 'p',
          md: 'Clients send the token on every request as `Authorization: Bearer <token>`. A middleware verifies it and attaches the user — exactly the “enrich req and next()” pattern from the Express module:',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'middleware/requireAuth.js',
          code: "import jwt from 'jsonwebtoken'\nimport { User } from '../models/User.js'\n\nexport async function requireAuth(req, res, next) {\n  const header = req.headers.authorization\n  const token = header?.startsWith('Bearer ') ? header.slice(7) : null\n\n  if (!token) return res.status(401).json({ error: 'Login required' })\n\n  try {\n    const payload = jwt.verify(token, process.env.JWT_SECRET) // throws if bad\n    const user = await User.findById(payload.sub)\n    if (!user) return res.status(401).json({ error: 'Account no longer exists' })\n\n    req.user = user\n    next()\n  } catch {\n    return res.status(401).json({ error: 'Invalid or expired token' })\n  }\n}\n\n// routes/notes.routes.js — one line guards everything below:\n// router.use(requireAuth)",
        },
        {
          t: 'code',
          lang: 'js',
          file: 'scoping data to the signed-in user',
          code: "// every query filters by owner; every create stamps it\nexport async function listNotes(req, res, next) {\n  try {\n    const notes = await Note.find({ owner: req.user._id }).sort('-createdAt')\n    res.json(notes)\n  } catch (err) { next(err) }\n}\n\nexport async function createNote(req, res, next) {\n  try {\n    const note = await Note.create({ ...req.body, owner: req.user._id })\n    res.status(201).json(note)\n  } catch (err) { next(err) }\n}",
        },
        { t: 'h', text: 'Client side: auth context' },
        {
          t: 'code',
          lang: 'jsx',
          file: 'client/src/context/AuthContext.jsx',
          code: "import { createContext, useContext, useState } from 'react'\nimport { api } from '../api/client.js'\n\nconst AuthContext = createContext(null)\n\nexport function AuthProvider({ children }) {\n  const [user, setUser] = useState(() =>\n    JSON.parse(localStorage.getItem('auth-user') ?? 'null')\n  )\n\n  async function login(email, password) {\n    const data = await api.post('/api/auth/login', { email, password })\n    localStorage.setItem('auth-token', data.token)\n    localStorage.setItem('auth-user', JSON.stringify(data.user))\n    setUser(data.user)\n  }\n\n  function logout() {\n    localStorage.removeItem('auth-token')\n    localStorage.removeItem('auth-user')\n    setUser(null)\n  }\n\n  return (\n    <AuthContext.Provider value={{ user, login, logout }}>\n      {children}\n    </AuthContext.Provider>\n  )\n}\n\nexport const useAuth = () => useContext(AuthContext)",
        },
        {
          t: 'code',
          lang: 'js',
          file: 'client/src/api/client.js — attach the token',
          code: "async function request(path, options = {}) {\n  const token = localStorage.getItem('auth-token')\n  const res = await fetch(`${BASE}${path}`, {\n    ...options,\n    headers: {\n      'Content-Type': 'application/json',\n      ...(token && { Authorization: `Bearer ${token}` }),\n      ...options.headers,\n    },\n  })\n  // …same as before\n}",
        },
        { t: 'h', text: 'Protected routes in React Router' },
        {
          t: 'code',
          lang: 'jsx',
          file: 'client/src/components/RequireAuth.jsx',
          code: "import { Navigate, useLocation } from 'react-router-dom'\nimport { useAuth } from '../context/AuthContext.jsx'\n\nexport function RequireAuth({ children }) {\n  const { user } = useAuth()\n  const location = useLocation()\n\n  if (!user) {\n    // remember where they were heading; go back after login\n    return <Navigate to=\"/login\" state={{ from: location }} replace />\n  }\n  return children\n}\n\n// in the route table:\n// <Route path=\"/notes\" element={<RequireAuth><NotesPage /></RequireAuth>} />",
        },
        {
          t: 'note',
          kind: 'warn',
          title: 'Client guards are UX, not security',
          md: 'Anyone can bypass React route guards with devtools. The **server middleware is the security boundary** — client-side protection just avoids showing pages that would only error. Always enforce on the API.',
        },
      ],
      takeaways: [
        'requireAuth verifies the Bearer token and attaches req.user.',
        'Scope every query and create to req.user — users see only their data.',
        'Auth context holds user + login/logout; the api layer injects the token.',
        'RequireAuth redirects guests; real enforcement lives server-side.',
      ],
      practice: {
        intro: 'Close the loop on your notes app.',
        steps: [
          'Guard all /api/notes routes and add owner scoping to every controller.',
          'Build Login and Register pages using the auth context.',
          'Protect /notes client-side and redirect back after login using location.state.from.',
          'Prove the boundary: call the API with no token via curl and confirm 401.',
        ],
      },
    },
    {
      id: 'feature-walkthrough',
      title: 'Anatomy of a Feature: Click to Database and Back',
      minutes: 30,
      goal: 'Trace one complete feature through every layer — the mental model for all future work.',
      blocks: [
        {
          t: 'p',
          md: 'Let’s slow-motion a single feature — *“user tags a note as favorite”* — through the entire stack. Every feature you ever ship is a remix of these eight steps.',
        },
        {
          t: 'flow',
          steps: [
            { t: 'Click', d: 'onClick fires handleFavorite(note)', mc: 'm5' },
            { t: 'API layer', d: 'PATCH /api/notes/:id { favorite: true }', mc: 'm6' },
            { t: 'Middleware', d: 'express.json → requireAuth → validate', mc: 'm3' },
            { t: 'Controller + DB', d: 'findOneAndUpdate scoped to owner', mc: 'm4' },
            { t: 'Response → State', d: '200 + doc → setNotes(map…) → re-render', mc: 'm2' },
          ],
        },
        { t: 'h', text: 'The layers, in code order' },
        {
          t: 'code',
          lang: 'jsx',
          file: '1 · component (client)',
          code: "function FavoriteButton({ note, onChange }) {\n  const [saving, setSaving] = useState(false)\n\n  async function handleClick() {\n    setSaving(true)\n    try {\n      const updated = await notesApi.updateNote(note._id, {\n        favorite: !note.favorite,\n      })\n      onChange(updated)\n    } catch (err) {\n      alert(err.message) // or a toast\n    } finally {\n      setSaving(false)\n    }\n  }\n\n  return (\n    <button onClick={handleClick} disabled={saving} aria-pressed={note.favorite}>\n      {note.favorite ? '★' : '☆'}\n    </button>\n  )\n}",
        },
        {
          t: 'code',
          lang: 'js',
          file: '2 · route + 3 · controller (server)',
          code: "// routes/notes.routes.js\nrouter.patch('/:id', requireAuth, validateNoteUpdate, updateNote)\n\n// controllers/notes.controller.js\nexport async function updateNote(req, res, next) {\n  try {\n    const note = await Note.findOneAndUpdate(\n      { _id: req.params.id, owner: req.user._id }, // scoped — can't touch others'\n      req.body,\n      { new: true, runValidators: true }\n    )\n    if (!note) return res.status(404).json({ error: 'Note not found' })\n    res.json(note)\n  } catch (err) {\n    next(err)\n  }\n}",
        },
        {
          t: 'p',
          md: 'Worth savoring: the ownership check is **part of the query filter** (`_id` AND `owner`), not an if-statement after fetching. A user probing someone else’s note id gets an indistinguishable 404 — no data leak, no extra round trip.',
        },
        { t: 'h', text: 'Debugging across the stack' },
        {
          t: 'ul',
          items: [
            '**Network tab first.** Did the request fire? Right URL, method, payload? What status came back?',
            '**Server logs second.** Did the route match? Did middleware reject? What did the controller throw?',
            '**Database third.** Check the document in Compass/mongosh — did it actually change?',
            'The bug is always in the seam where your assumption changed layers. Follow the request, not your hunch.',
          ],
        },
        {
          t: 'note',
          kind: 'tip',
          title: 'Loading and failure are part of the feature',
          md: 'Disable the button while saving, show errors, and reconcile state from the server response. The difference between tutorial code and production code is mostly this paragraph.',
        },
      ],
      takeaways: [
        'Every feature: event → api layer → middleware → controller → model → response → setState.',
        'Authorization belongs in the query filter: { _id, owner }.',
        'Debug in request order: network tab → server logs → database.',
        'Buttons disable while pending; state reconciles from the response.',
      ],
      practice: {
        intro: 'Ship two features end to end on your notes app.',
        steps: [
          'Add favorite (boolean) to the Note schema, an API patch path, and a star button with pending state.',
          'Add a "favorites only" filter in the UI backed by ?favorite=true on the list endpoint.',
          'Break each layer once on purpose (wrong URL, missing auth header, bad body) and watch where each error surfaces.',
          'Write down your debugging order — seriously, it becomes reflex.',
        ],
      },
    },
    {
      id: 'security-essentials',
      title: 'Security Essentials for MERN',
      minutes: 25,
      goal: 'Apply the baseline hardening checklist every public Express API needs.',
      blocks: [
        {
          t: 'p',
          md: 'You already practice the big three: hashed passwords, verified JWTs, owner-scoped queries. This lesson adds the standard hardening layer — cheap to apply, expensive to skip.',
        },
        {
          t: 'code',
          lang: 'bash',
          file: 'terminal',
          code: 'npm install helmet express-rate-limit',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'server.js — the hardening block',
          code: "import helmet from 'helmet'\nimport rateLimit from 'express-rate-limit'\nimport cors from 'cors'\n\napp.use(helmet())                       // sane security headers\n\napp.use(cors({ origin: process.env.CLIENT_ORIGIN })) // allowlist, not '*'\n\napp.use(express.json({ limit: '10kb' })) // reject megabyte 'bodies'\n\n// throttle brute-force targets hard\nconst authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 })\napp.use('/api/auth', authLimiter)",
        },
        { t: 'h', text: 'The checklist' },
        {
          t: 'table',
          head: ['Threat', 'Defense', 'Where'],
          rows: [
            ['Stolen password database', 'bcrypt hashes, never plaintext', 'User model'],
            ['Forged identity', 'jwt.verify on every protected route', 'requireAuth'],
            ['Reading others’ data (IDOR)', 'owner in every query filter', 'controllers'],
            ['Brute-force login', 'rate limiting on /api/auth', 'server.js'],
            ['NoSQL injection', 'validate/sanitize input; never build queries from raw body', 'validation middleware'],
            ['Leaked secrets', '.env + .gitignore; rotate if exposed', 'repo hygiene'],
            ['Oversized payloads', 'express.json({ limit })', 'server.js'],
          ],
        },
        {
          t: 'p',
          md: '**NoSQL injection** deserves one concrete look. If your login does `User.findOne({ email: req.body.email })` and an attacker posts `{ "email": { "$ne": null } }`, that object becomes a real operator query matching *some user*. Defenses: validate types at the boundary (zod’s `z.string()` refuses objects outright) and keep bodies out of query builders.',
        },
        {
          t: 'note',
          kind: 'warn',
          title: 'Secrets hygiene',
          md: 'JWT_SECRET should be long and random (`openssl rand -base64 48`). If a secret ever lands in Git history, treat it as public: rotate it. Commit `.env.example` with placeholders so teammates know what to configure.',
        },
        {
          t: 'note',
          kind: 'info',
          title: 'Where tokens live: the honest trade-off',
          md: 'This guide stores JWTs in localStorage: simple, but readable by any XSS. The alternative — httpOnly cookies — resists XSS but requires CSRF protection. Both are used in industry; what matters is knowing the trade-off you chose and defending accordingly (escape output, sanitize input, keep dependencies patched).',
        },
      ],
      takeaways: [
        'helmet + explicit CORS origin + body-size limits are three one-liners — always on.',
        'Rate-limit auth endpoints against brute force.',
        'Type-validate all input; objects where strings belong = NoSQL injection.',
        'Secrets are long, random, env-only, and rotated when exposed.',
      ],
      practice: {
        intro: 'Harden the notes app.',
        steps: [
          'Add helmet, an explicit CORS origin from .env, and a 10kb body limit.',
          'Rate-limit /api/auth and verify with a rapid-fire curl loop that you get 429s.',
          'Attempt the { "$ne": null } login trick against your API; add zod validation until it is cleanly rejected with a 400.',
          'Generate a strong JWT_SECRET and move every config value into .env(.example).',
        ],
      },
    },
  ],
  quiz: [
    {
      q: 'The browser console shows: “blocked by CORS policy”. What is actually happening?',
      choices: [
        'The server is down',
        'The browser is enforcing that cross-origin responses require the server’s opt-in headers',
        'Your fetch syntax is wrong',
        'The API rejected your JWT',
      ],
      answer: 1,
      explain:
        'CORS is a browser-side rule: responses from another origin are withheld from your code unless the server sends Access-Control-Allow-Origin headers (or you proxy to make requests same-origin).',
    },
    {
      q: 'Why bcrypt instead of storing passwords directly, even in a toy app?',
      choices: [
        'bcrypt compresses passwords to save space',
        'A database leak then exposes only slow-to-crack salted hashes, not credentials',
        'bcrypt encrypts passwords so you can decrypt them later',
        'MongoDB requires hashed strings',
      ],
      answer: 1,
      explain:
        'Hashing is one-way; bcrypt is deliberately slow and salted, so leaked hashes resist cracking. You verify by hashing the attempt and comparing — decryption never happens.',
    },
    {
      q: 'What part of a JWT prevents a user from changing their payload to { sub: "someone-else" }?',
      choices: [
        'The payload is encrypted',
        'The signature — recomputing it requires the server’s secret',
        'The token is stored in localStorage',
        'Nothing — JWTs are not secure',
      ],
      answer: 1,
      explain:
        'The payload is only base64-encoded and fully readable. Tampering breaks the signature, which only the JWT_SECRET holder can recompute — jwt.verify rejects it.',
    },
    {
      q: 'The safest way to ensure users can only update their own notes is…',
      choices: [
        'Checking ownership in React before sending the request',
        'Hiding other users’ notes in the UI',
        'Including owner: req.user._id in the update query filter itself',
        'Trusting the note id sent by the client',
      ],
      answer: 2,
      explain:
        'Client checks are bypassable. findOneAndUpdate({ _id, owner }) makes it impossible to touch others’ documents — wrong owner simply matches nothing → 404.',
    },
    {
      q: 'An attacker POSTs { "email": { "$ne": null }, "password": "x" } to your login. What class of attack is this?',
      choices: ['Cross-site scripting', 'CSRF', 'NoSQL injection', 'Rate-limit evasion'],
      answer: 2,
      explain:
        'The object smuggles a Mongo operator into your query, matching any user. Type validation at the boundary (email must be a string) shuts it down.',
    },
  ],
}
