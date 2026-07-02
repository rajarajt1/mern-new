export default {
  id: 'capstone',
  title: 'Capstone Projects & Career Prep',
  short: 'Capstone',
  color: 'm8',
  icon: 'trophy',
  tagline:
    'Knowledge becomes proof. Build portfolio-grade projects with guided milestones, then package yourself for interviews.',
  description:
    'Three graded capstone builds with milestone checklists, plus portfolio polish and the interview questions that actually come up.',
  outcomes: [
    'Scope and ship a full MERN project without a tutorial',
    'Practice the feature loop until it is reflex',
    'Write READMEs that make reviewers trust your work',
    'Deploy portfolio projects with live demos',
    'Answer the MERN interview questions that actually get asked',
    'Know exactly what to learn next, and why',
  ],
  lessons: [
    {
      id: 'capstone-taskboard',
      title: 'Capstone 1: TaskBoard — Kanban with Auth',
      minutes: 300,
      goal: 'Your first unguided build: a personal kanban board covering every skill from modules 1–7.',
      blocks: [
        {
          t: 'p',
          md: 'A kanban board (think a personal Trello) is the ideal first capstone: familiar enough to need no product design, deep enough to exercise auth, relations, and rich UI state. **Build it without following a tutorial** — use your own modules as reference instead.',
        },
        { t: 'h', text: 'The spec' },
        {
          t: 'ul',
          items: [
            'Users register and log in; each user sees only their own boards.',
            'A board has three fixed columns: **To do · Doing · Done**.',
            'Cards have a title, optional description, and a priority (low/med/high).',
            'Cards move between columns (buttons are fine; drag-and-drop is a stretch goal).',
            'Cards can be edited, deleted, and filtered by priority.',
          ],
        },
        { t: 'h', text: 'Suggested data model' },
        {
          t: 'code',
          lang: 'js',
          file: 'models — a starting point, adapt freely',
          code: "// User: name, email (unique), password (hashed, select: false)\n\nconst cardSchema = new mongoose.Schema(\n  {\n    title: { type: String, required: true, trim: true, maxlength: 140 },\n    description: { type: String, default: '' },\n    column: { type: String, enum: ['todo', 'doing', 'done'], default: 'todo' },\n    priority: { type: String, enum: ['low', 'med', 'high'], default: 'med' },\n    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },\n  },\n  { timestamps: true }\n)\ncardSchema.index({ owner: 1, column: 1 })",
        },
        { t: 'h', text: 'Milestones — commit after each' },
        {
          t: 'ol',
          items: [
            '**M1 · API skeleton** — Express + Mongoose + auth endpoints; cards CRUD owner-scoped and tested in Postman.',
            '**M2 · Read-only UI** — React app with login/register pages; board renders the three columns from the API.',
            '**M3 · Interactivity** — create, edit, delete, move cards; optimistic-feeling UI with pending states.',
            '**M4 · Polish** — priority filter, empty states, error toasts, responsive layout.',
            '**M5 · Live** — deployed API + frontend, README with screenshots and demo credentials.',
          ],
        },
        {
          t: 'note',
          kind: 'tip',
          title: 'When you get stuck',
          md: 'Re-read the relevant lesson, not a random tutorial — the point is consolidating *your* mental model. Budget rule of thumb: half a stuck-hour on your own, then check the lesson, then search. Copy-pasting a full solution resets the learning to zero.',
        },
      ],
      takeaways: [
        'You can now build auth + CRUD + relations without hand-holding — prove it.',
        'Milestone commits tell a story reviewers love reading.',
        'Enum fields + owner-scoped indexes handle kanban semantics cleanly.',
        'Pending states and empty states are what make it feel professional.',
      ],
      practice: {
        intro: 'Ship it.',
        steps: [
          'Complete all five milestones; keep a running NOTES.md of decisions and stuck-points.',
          'Ask a friend to break it; fix the two worst things they find.',
          'Record a 60-second demo GIF for the README.',
        ],
      },
    },
    {
      id: 'capstone-shelfspace',
      title: 'Capstone 2: ShelfSpace — Social Book Tracker',
      minutes: 480,
      goal: 'Level up with multi-model relations, search, pagination and a public/private data split.',
      blocks: [
        {
          t: 'p',
          md: 'TaskBoard was single-user CRUD. ShelfSpace adds the patterns real products need: data shared **between** users, search and pagination at scale, and pages that mix public and private content.',
        },
        { t: 'h', text: 'The spec' },
        {
          t: 'ul',
          items: [
            'Anyone (logged out!) can browse and search the book catalog with pagination.',
            'Users add books to personal shelves: **Want to read · Reading · Finished**.',
            'Users rate (1–5) and review finished books; reviews are public with the reviewer’s name.',
            'A book page shows aggregate rating + all reviews (populate in action).',
            'A user profile shows their shelves and review history.',
          ],
        },
        { t: 'h', text: 'The interesting decisions (make them consciously)' },
        {
          t: 'table',
          head: ['Decision', 'Options', 'Think about'],
          rows: [
            ['Shelf storage', 'Array on user vs Shelf collection', 'Unbounded growth? Queried alone?'],
            ['Reviews', 'Embedded in book vs referenced collection', 'Public queries: “all reviews by user X”'],
            ['Aggregate rating', 'Compute per request vs stored field', 'Read/write ratio; aggregation pipeline practice'],
            ['Search', 'regex filter vs MongoDB text index', 'Try both; measure with explain()'],
            ['Mixed auth pages', 'Optional-auth middleware', 'Same route, richer response when logged in'],
          ],
        },
        {
          t: 'code',
          lang: 'js',
          file: 'the optional-auth middleware pattern',
          code: "// attaches req.user when a valid token is present, but never rejects —\n// public pages get personalized when possible\nexport async function optionalAuth(req, res, next) {\n  const header = req.headers.authorization\n  const token = header?.startsWith('Bearer ') ? header.slice(7) : null\n  if (!token) return next()\n\n  try {\n    const payload = jwt.verify(token, process.env.JWT_SECRET)\n    req.user = await User.findById(payload.sub)\n  } catch {\n    // invalid token on a public route: proceed as guest\n  }\n  next()\n}",
        },
        { t: 'h', text: 'Milestones' },
        {
          t: 'ol',
          items: [
            '**M1 · Catalog** — Book model, seed script with ~100 books, paginated + searchable public list endpoint.',
            '**M2 · Shelves** — auth, shelf model/endpoints, “add to shelf” from the catalog UI.',
            '**M3 · Reviews** — post/edit/delete own review; book page with populate’d reviews and aggregate rating.',
            '**M4 · Profiles** — public profile pages; optional-auth personalization on the catalog (“on your shelf ✓”).',
            '**M5 · Live + write-up** — deploy, README with an architecture diagram and your decision table.',
          ],
        },
        {
          t: 'note',
          kind: 'info',
          title: 'This project is interview fuel',
          md: 'Every row of the decision table is a classic interview question (“embed or reference reviews — and why?”). Writing down your reasoning in the README turns a portfolio piece into a talking-points script.',
        },
      ],
      takeaways: [
        'Public/private data splits need optional-auth, not just requireAuth.',
        'Every modeling decision is a trade-off you should be able to defend aloud.',
        'Pagination + search + indexes are where module 4’s scale lessons pay off.',
        'Documented decisions are worth as much as the code to interviewers.',
      ],
      practice: {
        intro: 'Ship it, bigger.',
        steps: [
          'Complete the milestones; fill the decision table with what you chose and why.',
          'Run explain() on your search query and include the before/after index numbers in the README.',
          'Load-test the catalog with 5k seeded books and fix anything that crawls.',
        ],
      },
    },
    {
      id: 'capstone-chat',
      title: 'Capstone 3 (Stretch): LiveThreads — Real-Time Chat',
      minutes: 420,
      goal: 'Step beyond request/response: WebSockets with Socket.IO for real-time rooms.',
      blocks: [
        {
          t: 'p',
          md: 'HTTP is client-asks-server-answers. Chat needs the server to **push** — that is **WebSockets**, and Socket.IO is the standard Node library for it. This stretch capstone introduces one genuinely new concept on top of everything you know.',
        },
        {
          t: 'code',
          lang: 'bash',
          file: 'terminal',
          code: 'npm install socket.io           # server\nnpm install socket.io-client    # client',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'server — sockets alongside Express',
          code: "import { createServer } from 'node:http'\nimport { Server } from 'socket.io'\n\nconst app = express()\n// …all your normal middleware & REST routes…\n\nconst httpServer = createServer(app)\nconst io = new Server(httpServer, {\n  cors: { origin: process.env.CLIENT_ORIGIN },\n})\n\nio.on('connection', socket => {\n  socket.on('room:join', room => socket.join(room))\n\n  socket.on('message:send', async ({ room, text, token }) => {\n    const user = await verifySocketUser(token)      // JWT works here too\n    if (!user || !text?.trim()) return\n\n    const message = await Message.create({ room, text, author: user._id })\n    io.to(room).emit('message:new', {\n      _id: message._id,\n      text: message.text,\n      author: { name: user.name },\n      createdAt: message.createdAt,\n    })\n  })\n})\n\nhttpServer.listen(process.env.PORT || 3000)",
        },
        {
          t: 'code',
          lang: 'jsx',
          file: 'client — a useSocket hook',
          code: "import { io } from 'socket.io-client'\nimport { useEffect, useState } from 'react'\n\nexport function useRoom(room) {\n  const [messages, setMessages] = useState([])\n\n  useEffect(() => {\n    const socket = io(import.meta.env.VITE_API_URL)\n    socket.emit('room:join', room)\n    socket.on('message:new', msg => setMessages(prev => [...prev, msg]))\n\n    return () => socket.disconnect()   // the cleanup habit pays off again\n  }, [room])\n\n  const send = text =>\n    io(import.meta.env.VITE_API_URL).emit('message:send', {\n      room,\n      text,\n      token: localStorage.getItem('auth-token'),\n    })\n\n  return { messages, send }\n}",
        },
        { t: 'h', text: 'The spec & milestones' },
        {
          t: 'ol',
          items: [
            '**M1** — REST base: auth + rooms list + last 50 messages per room (plain HTTP, from memory of the earlier modules).',
            '**M2** — live messages: Socket.IO wired, two browser windows chatting in real time.',
            '**M3** — presence: “3 online” per room using join/leave events.',
            '**M4** — typing indicator + unread badges (client state practice).',
            '**M5** — deploy (note: WebSockets need a host that supports them — Render does).',
          ],
        },
        {
          t: 'note',
          kind: 'tip',
          title: 'History via REST, liveness via sockets',
          md: 'Fetch the last 50 messages over normal HTTP when entering a room, then let sockets append. Mixing the two transports cleanly — instead of doing everything over sockets — is the architecture lesson of this capstone.',
        },
      ],
      takeaways: [
        'WebSockets give the server a push channel; Socket.IO adds rooms + reconnection.',
        'JWTs authenticate socket events just like HTTP requests.',
        'Load history via REST; stream new events via sockets.',
        'useEffect cleanup discipline is what keeps socket apps leak-free.',
      ],
      practice: {
        intro: 'Ship the stretch.',
        steps: [
          'Complete the milestones with at least presence working.',
          'Open three windows and hammer it; fix duplicate-message and reconnect bugs.',
          'Write a README section explaining REST-for-history / sockets-for-live.',
        ],
      },
    },
    {
      id: 'portfolio-and-interviews',
      title: 'Portfolio Polish & Interview Prep',
      minutes: 60,
      goal: 'Package three shipped projects into a portfolio that opens doors, and rehearse the questions behind them.',
      blocks: [
        { t: 'h', text: 'The README template that sells a project' },
        {
          t: 'code',
          lang: 'bash',
          file: 'README.md skeleton',
          code: '# TaskBoard\nKanban productivity app · React + Express + MongoDB · [Live demo](https://…)\n\n![demo](docs/demo.gif)\n\n## Try it\nDemo login: demo@taskboard.dev / demo-pass-123\n\n## Features\n- JWT auth, owner-scoped data\n- Card CRUD across three columns, priority filters\n- Responsive, with loading/empty/error states throughout\n\n## Architecture\nclient/ (React + Vite)  →  server/ (Express)  →  MongoDB Atlas\n[diagram]\n\n## Decisions & trade-offs\n- Embedded vs referenced cards: referenced, because …\n- JWT in localStorage vs cookies: chose …, mitigated by …\n\n## Run locally\n(clone → env vars → npm run dev — exact commands)',
        },
        {
          t: 'ul',
          items: [
            '**Live demo + demo credentials** — reviewers give you 90 seconds; don’t spend them on a register form.',
            '**A GIF beats screenshots** — show the thing working.',
            '**Decisions section** — the single strongest differentiator from tutorial-followers.',
            'Pin the three capstones on your GitHub profile; archive the noise.',
          ],
        },
        { t: 'h', text: 'The questions that actually get asked' },
        {
          t: 'table',
          head: ['Question', 'Your one-line opener (expand from your modules)'],
          rows: [
            ['How does JWT auth work end to end?', 'Login verifies bcrypt hash → server signs claims → client sends Bearer header → middleware verifies & attaches user (module 6)'],
            ['Embed or reference — how do you decide?', '“Store together what you read together; reference what’s shared or unbounded” + the four-question table (module 4)'],
            ['Why does React need keys?', 'Identity across renders — index keys attach DOM state to the wrong rows (module 5)'],
            ['How does Node handle 10k concurrent users on one thread?', 'Non-blocking I/O + the event loop; handlers yield while awaiting (module 2)'],
            ['What happens when you type a URL and hit enter?', 'DNS → HTTP request → server routes → response → render (module 1, told with your own app as the example)'],
            ['How would you make this endpoint faster?', 'Measure with explain() → index the filter/sort → paginate → cap payloads with select (module 4)'],
          ],
        },
        {
          t: 'note',
          kind: 'tip',
          title: 'Answer with your projects',
          md: 'Every answer lands harder as “In ShelfSpace I chose X because Y” than as textbook recitation. You now own three codebases full of real examples — use them relentlessly.',
        },
        { t: 'h', text: 'What to learn next (in rough order of leverage)' },
        {
          t: 'ul',
          items: [
            '**TypeScript** — the industry default; type your next project end to end.',
            '**Testing** — Vitest + React Testing Library, Supertest for APIs.',
            '**Next.js** — React with server rendering; the natural second framework.',
            '**Docker** — containerize a MERN app and understand what deploys really ship.',
            '**A relational database** — PostgreSQL + Prisma; know both data families.',
          ],
        },
        {
          t: 'p',
          md: 'You made it. Three deployed projects, a defensible mental model of every layer, and a map for what’s next. Go build something only you would think of. 🚀',
        },
      ],
      takeaways: [
        'READMEs: live demo, demo creds, GIF, decisions — in that order of importance.',
        'Interview answers = your modules’ takeaways told through your projects.',
        'TypeScript and testing are the two highest-leverage next skills.',
        'The portfolio is never “done” — it versions with you.',
      ],
      practice: {
        intro: 'The final checklist.',
        steps: [
          'Write the full README (with decisions!) for all three capstones.',
          'Rehearse each interview question aloud, with a project example, until smooth.',
          'Publish your portfolio (GitHub profile README or a simple site) and share it for feedback.',
          'Pick your next-skill from the list and start a TypeScript branch on TaskBoard this week.',
        ],
      },
    },
  ],
  quiz: [
    {
      q: 'A reviewer opens your portfolio project. What should they be able to do within 90 seconds?',
      choices: [
        'Clone and run it locally',
        'Read your full commit history',
        'Use the live demo with provided credentials and see it work',
        'Review your database schema',
      ],
      answer: 2,
      explain:
        'Live demo + demo credentials + a GIF respect the reviewer’s time. Local setup instructions matter, but nobody clones before being impressed.',
    },
    {
      q: 'In ShelfSpace, reviews must appear on book pages AND on user profiles (“all reviews by X”). Best model?',
      choices: [
        'Embed reviews in the book document',
        'Embed reviews in the user document',
        'A referenced Review collection pointing at both book and user',
        'Duplicate reviews in both documents',
      ],
      answer: 2,
      explain:
        'Two independent access paths (by book, by user) mean the data is shared — reference it once and populate from either side.',
    },
    {
      q: 'What does WebSockets add over plain HTTP for a chat app?',
      choices: [
        'Faster JSON parsing',
        'A persistent connection where the server can push events to clients',
        'Automatic database syncing',
        'Built-in authentication',
      ],
      answer: 1,
      explain:
        'HTTP is request/response only. A WebSocket stays open in both directions, letting the server emit new messages the instant they exist.',
    },
    {
      q: 'The strongest signal that a portfolio project is not just a followed tutorial is…',
      choices: [
        'The number of features',
        'A documented decisions-and-trade-offs section you can defend aloud',
        'Using the newest framework versions',
        'Perfect Lighthouse scores',
      ],
      answer: 1,
      explain:
        'Trade-off reasoning (embed vs reference, token storage, pagination strategy) is what tutorials cannot give you — and what interviews probe.',
    },
    {
      q: 'Which two skills does this guide recommend as the highest-leverage next steps after MERN?',
      choices: [
        'PHP and jQuery',
        'TypeScript and testing',
        'Kubernetes and Rust',
        'GraphQL and Web3',
      ],
      answer: 1,
      explain:
        'TypeScript is the industry default for JS codebases, and testing (Vitest/RTL/Supertest) is the top gap between junior and hireable — both compound everything you just learned.',
    },
  ],
}
