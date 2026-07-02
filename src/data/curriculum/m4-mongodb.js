export default {
  id: 'mongodb',
  title: 'MongoDB & Mongoose',
  short: 'MongoDB',
  color: 'm4',
  icon: 'database',
  tagline:
    'A database that stores data the way JavaScript already thinks about it — documents. Learn CRUD, schemas with Mongoose, and how to model real relationships.',
  description:
    'Document databases, Atlas setup, CRUD operators, Mongoose schemas and the art of modeling relationships.',
  outcomes: [
    'Explain the document model and when it beats relational tables',
    'Stand up a free Atlas cluster and connect securely',
    'Run CRUD operations with filters and update operators',
    'Define Mongoose schemas with validation and defaults',
    'Choose between embedding and referencing, and use populate()',
    'Paginate, sort, project and index queries for performance',
  ],
  lessons: [
    {
      id: 'documents-not-tables',
      title: 'Documents, Not Tables',
      minutes: 20,
      goal: 'Rewire your data intuition from rows-and-joins to documents-and-collections.',
      blocks: [
        {
          t: 'p',
          md: 'MongoDB stores **documents** — JSON-like objects (technically BSON) — inside **collections**. There is no fixed table schema: each document carries its own structure. For JavaScript developers this is home turf: the thing your API sends and the thing your database stores are *the same shape*.',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'a document in the "users" collection',
          code: "{\n  _id: ObjectId('665f1b2e8c8a4d3f9c1e77a1'), // auto-generated primary key\n  name: 'Grace Hopper',\n  email: 'grace@navy.mil',\n  roles: ['admin', 'engineer'],       // arrays — no join table needed\n  address: {                           // nested objects — no second table\n    city: 'Arlington',\n    country: 'USA',\n  },\n  createdAt: ISODate('2024-06-04T10:00:00Z'),\n}",
        },
        {
          t: 'table',
          head: ['Relational (SQL)', 'MongoDB', 'Mental translation'],
          rows: [
            ['Database', 'Database', 'same idea'],
            ['Table', 'Collection', 'a group of similar things'],
            ['Row', 'Document', 'one thing, as a JSON object'],
            ['Column', 'Field', 'a property on the object'],
            ['JOIN', 'Embedding or $lookup / populate', 'often unnecessary — nest it'],
          ],
        },
        { t: 'h', text: 'Why MERN pairs with Mongo' },
        {
          t: 'ul',
          items: [
            '**One data shape end to end** — Mongo document → Express JSON → React state. No object-relational translation.',
            '**Flexible schema** — evolve fields as the product evolves; great while learning and prototyping.',
            '**Scales horizontally** — sharding is built into its design.',
            '**Rich queries** — filters, sorts, aggregations, text search, geo queries.',
          ],
        },
        {
          t: 'note',
          kind: 'info',
          title: 'Flexible ≠ structureless',
          md: 'Production apps still enforce structure — just at the application layer. That is Mongoose’s job (lesson 4): schemas, types, validation. “Schemaless” really means “schema lives in your code, not the database engine.”',
        },
        {
          t: 'p',
          md: 'When would you *not* choose Mongo? Heavily interconnected data with strict multi-record transactions — banking ledgers, complex reporting across many entities — often fits PostgreSQL better. Knowing both families is the mark of a senior engineer; this guide makes you fluent in the document side.',
        },
      ],
      takeaways: [
        'Documents are JSON-shaped records in collections; every document has an _id.',
        'Arrays and nested objects replace many relational join tables.',
        'Schema flexibility is an application-layer contract — Mongoose enforces it.',
        'Document DBs shine when data is read the way it is stored.',
      ],
      practice: {
        intro: 'Design on paper before touching the database.',
        steps: [
          'Sketch a document for a blog post with title, body, tags and an embedded author.',
          'Sketch the same data as relational tables (posts, authors, tags, post_tags). Count the tables.',
          'Sketch a recipe document: ingredients (array of objects), steps, nutrition (nested).',
          'For each, note one query that is easier as a document and one that is easier in SQL.',
        ],
      },
    },
    {
      id: 'atlas-setup',
      title: 'Your Database in the Cloud: Atlas',
      minutes: 25,
      goal: 'Create a free hosted cluster, secure it, and connect from a shell and from Node.',
      blocks: [
        {
          t: 'p',
          md: '**MongoDB Atlas** is the official hosted service with a permanently free tier — the standard choice for learning and small production apps, and the same platform you will use at deployment time. Setup takes five minutes:',
        },
        {
          t: 'ol',
          items: [
            'Create an account at [mongodb.com/atlas](https://www.mongodb.com/atlas) and choose the **M0 Free** cluster tier.',
            'Create a **database user** (username + strong password) under Database Access.',
            'Under Network Access, allow your current IP — or `0.0.0.0/0` (anywhere) *for learning only*.',
            'Click **Connect → Drivers** and copy your connection string.',
          ],
        },
        {
          t: 'code',
          lang: 'bash',
          file: 'the connection string (URI)',
          code: 'mongodb+srv://appuser:<password>@cluster0.ab1cd.mongodb.net/mern-notes?retryWrites=true&w=majority\n#          └─ user ─┘            └───────── host ─────────┘ └─ database ─┘',
        },
        {
          t: 'note',
          kind: 'warn',
          title: 'The URI is a secret',
          md: 'It contains your database password. It goes in `.env` as `MONGODB_URI`, never in code, never in Git, never in a screenshot. If it leaks, rotate the password in Atlas.',
        },
        { t: 'h', text: 'Three ways to talk to your cluster' },
        {
          t: 'ul',
          items: [
            '**mongosh** — the command-line shell; fastest for experiments and this module’s CRUD lesson.',
            '**Compass** — the official GUI; browse collections visually, build queries, inspect indexes.',
            '**The Node driver / Mongoose** — how your Express app connects; the topic of lesson 4.',
          ],
        },
        {
          t: 'code',
          lang: 'bash',
          file: 'terminal',
          code: '# connect the shell to your cluster\nmongosh "mongodb+srv://cluster0.ab1cd.mongodb.net/mern-notes" --username appuser\n\n# once connected:\nshow dbs          # list databases\nuse mern-notes    # switch (creates lazily)\nshow collections',
        },
        {
          t: 'note',
          kind: 'tip',
          title: 'Prefer local?',
          md: 'You can also run MongoDB locally (Community Server or the official Docker image: `docker run -d -p 27017:27017 mongo`). The URI becomes `mongodb://localhost:27017/mern-notes`; everything else in this module is identical.',
        },
      ],
      takeaways: [
        'Atlas M0 gives you a real, free, cloud-hosted cluster.',
        'Access control = a database user + an IP allowlist.',
        'The connection URI encodes user, password, host and database — treat it as a secret.',
        'mongosh for experiments, Compass for browsing, Mongoose for your app.',
      ],
      practice: {
        intro: 'Get connected end to end.',
        steps: [
          'Create your free cluster, a database user, and network access.',
          'Connect with mongosh and run `db.hello.insertOne({ works: true })`.',
          'Find that document in Atlas’ web UI or Compass.',
          'Store your URI in a .env file in your practice project and confirm it is gitignored.',
        ],
      },
    },
    {
      id: 'crud-operations',
      title: 'CRUD: The Four Verbs of Data',
      minutes: 35,
      goal: 'Create, read, update and delete documents with filters and operators — fluently.',
      blocks: [
        {
          t: 'p',
          md: 'These commands run in **mongosh**, but their names and arguments are *identical* in the Node driver and nearly identical in Mongoose — learn them once, use them everywhere. We will manage a `notes` collection.',
        },
        { t: 'h', text: 'Create' },
        {
          t: 'code',
          lang: 'js',
          file: 'mongosh',
          code: "db.notes.insertOne({\n  title: 'Learn CRUD',\n  tags: ['mongo', 'basics'],\n  priority: 2,\n  done: false,\n  createdAt: new Date(),\n})\n\ndb.notes.insertMany([\n  { title: 'Ship side project', tags: ['react'], priority: 1, done: false },\n  { title: 'Review PRs', tags: ['work'], priority: 3, done: true },\n])",
        },
        { t: 'h', text: 'Read: find with filters' },
        {
          t: 'code',
          lang: 'js',
          file: 'mongosh',
          code: "db.notes.find()                          // everything\ndb.notes.find({ done: false })           // equality filter\ndb.notes.findOne({ title: 'Review PRs' })\n\n// comparison & logical operators\ndb.notes.find({ priority: { $lte: 2 } })          // ≤ 2\ndb.notes.find({ tags: 'mongo' })                   // array contains\ndb.notes.find({ $or: [{ done: true }, { priority: 1 }] })\n\n// projection: return only some fields (1 = include, 0 = exclude)\ndb.notes.find({ done: false }, { title: 1, priority: 1, _id: 0 })",
        },
        {
          t: 'table',
          head: ['Operator', 'Meaning', 'Example'],
          rows: [
            ['$gt / $gte / $lt / $lte', 'greater/less (or equal)', '{ price: { $lt: 50 } }'],
            ['$ne / $in / $nin', 'not equal / in list / not in list', '{ status: { $in: ["new", "open"] } }'],
            ['$and / $or / $not', 'combine conditions', '{ $or: [{a:1},{b:2}] }'],
            ['$exists', 'field presence', '{ deletedAt: { $exists: false } }'],
            ['$regex', 'pattern match', '{ title: { $regex: /crud/i } }'],
          ],
        },
        { t: 'h', text: 'Update: always through operators' },
        {
          t: 'code',
          lang: 'js',
          file: 'mongosh',
          code: "// set fields\ndb.notes.updateOne(\n  { title: 'Learn CRUD' },\n  { $set: { done: true }, $currentDate: { updatedAt: true } }\n)\n\n// increment / push / pull\ndb.notes.updateOne({ title: 'Ship side project' }, { $inc: { priority: 1 } })\ndb.notes.updateOne({ title: 'Ship side project' }, { $push: { tags: 'urgent' } })\ndb.notes.updateMany({ done: true }, { $set: { archived: true } })",
        },
        {
          t: 'note',
          kind: 'warn',
          title: 'Forgetting $set replaces the document',
          md: 'With the raw driver/shell, `updateOne({...}, { done: true })` style mistakes (no operator) either error or, via `replaceOne`, wipe every other field. Updates go through `$set`, `$inc`, `$push` and friends. (Mongoose is more forgiving — it wraps plain objects in $set for you.)',
        },
        { t: 'h', text: 'Delete' },
        {
          t: 'code',
          lang: 'js',
          file: 'mongosh',
          code: "db.notes.deleteOne({ title: 'Review PRs' })\ndb.notes.deleteMany({ archived: true })\ndb.notes.countDocuments()   // sanity check",
        },
      ],
      takeaways: [
        'insertOne/insertMany · find/findOne · updateOne/updateMany · deleteOne/deleteMany.',
        'Filters are documents; operators like $gte, $in, $or express conditions.',
        'Updates use $set/$inc/$push — never hand a bare replacement object by accident.',
        'Projections trim responses to just the fields you need.',
      ],
      practice: {
        intro: 'Seed and query a movies collection in mongosh.',
        steps: [
          'insertMany five movies: { title, year, rating, genres: [...] }.',
          'Find movies rated above 8 released after 2000, showing only title and year.',
          'Add a "classic" genre to every movie before 1990 with updateMany + $push.',
          'Increment one movie’s rating with $inc, then delete the lowest-rated movie.',
        ],
      },
    },
    {
      id: 'mongoose-models',
      title: 'Mongoose: Schemas, Models & Validation',
      minutes: 35,
      goal: 'Give your documents a contract: typed fields, validation, defaults — and connect Express to Atlas.',
      blocks: [
        {
          t: 'p',
          md: '**Mongoose** is an ODM (Object Data Modeling) library: you define a **Schema** (the shape of a document), compile it into a **Model** (a class with query methods), and every read/write flows through validation. It is the standard way Express apps talk to MongoDB.',
        },
        {
          t: 'code',
          lang: 'bash',
          file: 'terminal',
          code: 'npm install mongoose',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'db.js — connect once at startup',
          code: "import mongoose from 'mongoose'\n\nexport async function connectDB() {\n  try {\n    await mongoose.connect(process.env.MONGODB_URI)\n    console.log('✅ MongoDB connected')\n  } catch (err) {\n    console.error('❌ MongoDB connection failed:', err.message)\n    process.exit(1) // no DB, no point running the API\n  }\n}",
        },
        {
          t: 'code',
          lang: 'js',
          file: 'models/Note.js',
          code: "import mongoose from 'mongoose'\n\nconst noteSchema = new mongoose.Schema(\n  {\n    title: {\n      type: String,\n      required: [true, 'Title is required'],\n      trim: true,\n      maxlength: [120, 'Title too long'],\n    },\n    body: { type: String, default: '' },\n    tags: [{ type: String, lowercase: true, trim: true }],\n    priority: { type: Number, min: 1, max: 5, default: 3 },\n    done: { type: Boolean, default: false },\n  },\n  { timestamps: true } // adds createdAt + updatedAt automatically\n)\n\nexport const Note = mongoose.model('Note', noteSchema)\n// collection name: 'notes' (lowercased, pluralized)",
        },
        { t: 'h', text: 'CRUD through the model' },
        {
          t: 'code',
          lang: 'js',
          file: 'controllers/notes.controller.js',
          code: "import { Note } from '../models/Note.js'\n\nexport async function createNote(req, res, next) {\n  try {\n    const note = await Note.create(req.body) // validates against the schema\n    res.status(201).json(note)\n  } catch (err) {\n    if (err.name === 'ValidationError') {\n      return res.status(400).json({ error: err.message })\n    }\n    next(err)\n  }\n}\n\nexport async function listNotes(req, res, next) {\n  try {\n    const notes = await Note.find({ done: false }).sort('-createdAt')\n    res.json(notes)\n  } catch (err) {\n    next(err)\n  }\n}\n\nexport async function updateNote(req, res, next) {\n  try {\n    const note = await Note.findByIdAndUpdate(req.params.id, req.body, {\n      new: true,          // return the updated doc, not the old one\n      runValidators: true // validate updates too (off by default!)\n    })\n    if (!note) return res.status(404).json({ error: 'Note not found' })\n    res.json(note)\n  } catch (err) {\n    next(err)\n  }\n}\n\nexport async function deleteNote(req, res, next) {\n  try {\n    const note = await Note.findByIdAndDelete(req.params.id)\n    if (!note) return res.status(404).json({ error: 'Note not found' })\n    res.sendStatus(204)\n  } catch (err) {\n    next(err)\n  }\n}",
        },
        {
          t: 'p',
          md: 'Notice what changed from the in-memory Express module — and what didn’t. Routes, status codes and error shapes are identical; only the storage calls swapped. That is the payoff of the layered structure.',
        },
        {
          t: 'note',
          kind: 'warn',
          title: 'Two defaults that bite',
          md: '`findByIdAndUpdate` returns the **old** document unless `{ new: true }`, and **skips validators** unless `{ runValidators: true }`. Set both, every time, until it is muscle memory.',
        },
        {
          t: 'note',
          kind: 'info',
          title: 'Invalid ObjectId = CastError',
          md: 'GET /api/notes/banana throws a `CastError` before your logic runs. Handle it centrally: in your error middleware, map `err.name === "CastError"` to a 400 “invalid id”.',
        },
      ],
      takeaways: [
        'Schema defines shape + validation; Model gives you query methods.',
        'connect once at startup; exit loudly if the DB is unreachable.',
        'timestamps: true gives free createdAt/updatedAt.',
        'findByIdAndUpdate needs { new: true, runValidators: true }.',
        'Map ValidationError → 400 and CastError → 400 in error middleware.',
      ],
      practice: {
        intro: 'Upgrade your Express books API to real persistence.',
        steps: [
          'Add mongoose, a connectDB() helper, and a Book model (title & author required, year min 1450).',
          'Swap every in-memory array operation for the equivalent Model call.',
          'Confirm validation: POST a book without a title and expect a 400 with the schema message.',
          'Restart the server and confirm data survives — you have a real database now.',
        ],
      },
    },
    {
      id: 'data-modeling',
      title: 'Modeling Relationships: Embed or Reference?',
      minutes: 30,
      goal: 'Make the one design decision document databases hinge on — and wire references with populate().',
      blocks: [
        {
          t: 'p',
          md: 'Every relationship in MongoDB is a choice between two strategies. **Embedding** nests related data inside the parent document. **Referencing** stores an `_id` pointer to a document in another collection. Neither is “correct” — the access pattern decides.',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'embedding — data that lives and dies with its parent',
          code: "// A blog post with comments embedded:\n{\n  title: 'Why MERN',\n  body: '…',\n  comments: [\n    { author: 'sam', text: 'Great read', at: ISODate('…') },\n    { author: 'rio', text: '🔥', at: ISODate('…') },\n  ],\n}\n// One read fetches everything the post page needs.",
        },
        {
          t: 'code',
          lang: 'js',
          file: 'referencing — data shared across parents',
          code: "// posts reference their author by _id:\n{ title: 'Why MERN', author: ObjectId('665f…77a1') }\n\n// authors live once, in their own collection:\n{ _id: ObjectId('665f…77a1'), name: 'Grace', avatar: '…' }\n// Rename Grace once → every post reflects it.",
        },
        {
          t: 'table',
          head: ['Question', 'Points to embed', 'Points to reference'],
          rows: [
            ['Is the child always read with the parent?', 'Yes', 'No — accessed independently'],
            ['Is the child shared by many parents?', 'No', 'Yes (users, categories)'],
            ['Does the child list grow without bound?', 'No (bounded)', 'Yes (unbounded — could blow the 16MB doc limit)'],
            ['Does the child update frequently on its own?', 'No', 'Yes'],
          ],
        },
        { t: 'h', text: 'References in Mongoose + populate()' },
        {
          t: 'code',
          lang: 'js',
          file: 'models/Post.js',
          code: "const postSchema = new mongoose.Schema(\n  {\n    title: { type: String, required: true, trim: true },\n    body: String,\n    author: {\n      type: mongoose.Schema.Types.ObjectId,\n      ref: 'User',            // which model the id points at\n      required: true,\n    },\n    comments: [\n      {\n        text: { type: String, required: true },\n        author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },\n        at: { type: Date, default: Date.now },\n      },\n    ], // embedded comments, referenced commenter — hybrids are normal\n  },\n  { timestamps: true }\n)",
        },
        {
          t: 'code',
          lang: 'js',
          file: 'querying with populate',
          code: "// without populate: author is just an ObjectId\nconst post = await Post.findById(id)\n\n// with populate: the referenced doc is fetched and inlined\nconst full = await Post.findById(id)\n  .populate('author', 'name avatar')        // only these fields\n  .populate('comments.author', 'name')\n\nfull.author.name // 'Grace'",
        },
        {
          t: 'note',
          kind: 'tip',
          title: 'The heuristic that survives interviews',
          md: '“**Store together what you read together.** Reference what is shared or unbounded.” Say that, then walk through the table above — it answers 90% of modeling questions.',
        },
      ],
      takeaways: [
        'Embed when the child is read with the parent, bounded, and not shared.',
        'Reference when data is shared, unbounded, or independently updated.',
        'ref + populate() joins referenced documents at query time.',
        'Hybrid models (embedded comments with referenced authors) are idiomatic.',
      ],
      practice: {
        intro: 'Model a course platform: users, courses, enrollments, reviews.',
        steps: [
          'Decide embed vs reference for: course lessons, course reviews, the review author, a user’s enrolled courses.',
          'Write the Mongoose schemas for User, Course and Review.',
          'Seed one user + one course + two reviews via a seed script.',
          'Query the course with reviews populated, showing only reviewer names and ratings.',
        ],
      },
    },
    {
      id: 'queries-and-indexes',
      title: 'Queries at Scale: Pagination, Indexes, Aggregation',
      minutes: 30,
      goal: 'Ship list endpoints that stay fast at 100k documents, not just 10.',
      blocks: [
        { t: 'h', text: 'The list-endpoint trio: sort, skip/limit, select' },
        {
          t: 'code',
          lang: 'js',
          file: 'controllers/notes.controller.js',
          code: "export async function listNotes(req, res, next) {\n  try {\n    const page = Math.max(1, Number(req.query.page) || 1)\n    const limit = Math.min(50, Number(req.query.limit) || 10)\n\n    const [items, total] = await Promise.all([\n      Note.find({ done: false })\n        .sort('-createdAt')            // newest first\n        .skip((page - 1) * limit)\n        .limit(limit)\n        .select('title priority createdAt'), // only what the UI needs\n      Note.countDocuments({ done: false }),\n    ])\n\n    res.json({ items, page, totalPages: Math.ceil(total / limit), total })\n  } catch (err) {\n    next(err)\n  }\n}",
        },
        {
          t: 'p',
          md: 'Cap `limit` on the server (here at 50) — never let a client ask for a million rows. Returning `total`/`totalPages` lets the React frontend render pagination without a second endpoint.',
        },
        { t: 'h', text: 'Indexes: the difference between scan and seek' },
        {
          t: 'p',
          md: 'Without an index, a filtered query **scans every document** in the collection. An index is a sorted lookup structure on a field — reads become near-instant, at a small cost to writes. Index the fields you filter and sort on routinely:',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'in the schema',
          code: "noteSchema.index({ createdAt: -1 })          // the default sort\nnoteSchema.index({ done: 1, priority: -1 })  // compound: filter + sort\n\n// unique constraint = index with a rule (add to the field definition):\n// email: { type: String, unique: true }\n\n// verify what a query does in mongosh:\n// db.notes.find({ done: false }).explain('executionStats')\n// look for stage: 'IXSCAN' (good) vs 'COLLSCAN' (table scan)",
        },
        {
          t: 'note',
          kind: 'warn',
          title: 'unique is an index, not a validator',
          md: 'Violating `unique: true` raises a MongoServerError with code **11000**, not a Mongoose ValidationError. Catch it in your error middleware and answer 409 Conflict with a friendly “email already registered”.',
        },
        { t: 'h', text: 'Aggregation: queries that compute' },
        {
          t: 'p',
          md: 'When you need grouping and statistics — “notes per tag”, “average rating per course” — the **aggregation pipeline** processes documents through stages, like array methods on the server:',
        },
        {
          t: 'code',
          lang: 'js',
          file: 'notes per tag, busiest first',
          code: "const stats = await Note.aggregate([\n  { $match: { done: false } },       // like filter()\n  { $unwind: '$tags' },              // one doc per tag entry\n  { $group: { _id: '$tags', count: { $sum: 1 } } }, // like reduce()\n  { $sort: { count: -1 } },\n  { $limit: 5 },\n])\n// [{ _id: 'mongo', count: 12 }, { _id: 'react', count: 9 }, …]",
        },
      ],
      takeaways: [
        'List endpoints = sort + skip/limit + select, with a server-side cap on limit.',
        'Run count and page query in parallel with Promise.all.',
        'Index what you filter/sort on; verify with explain() — IXSCAN beats COLLSCAN.',
        'Duplicate-key errors (11000) deserve a 409, not a 500.',
        'Aggregation pipelines are match/unwind/group/sort — server-side map/filter/reduce.',
      ],
      practice: {
        intro: 'Load-test your intuition.',
        steps: [
          'Write a seed script inserting 5,000 fake notes (a loop + insertMany in batches).',
          'Add pagination to your list endpoint and fetch page 3 with limit 20.',
          'Run the query with .explain("executionStats") before and after adding an index on your sort field; compare totalDocsExamined.',
          'Write an aggregation returning the count of notes per priority level.',
        ],
      },
    },
  ],
  quiz: [
    {
      q: 'What is the MongoDB equivalent of a SQL table row?',
      choices: ['A collection', 'A document', 'A field', 'An index'],
      answer: 1,
      explain:
        'A document is one record, stored as a BSON object inside a collection (the table-equivalent).',
    },
    {
      q: 'You need to set done=true on one document without touching other fields. Which is correct?',
      choices: [
        'db.notes.updateOne({ _id }, { done: true })',
        'db.notes.updateOne({ _id }, { $set: { done: true } })',
        'db.notes.replaceOne({ _id }, { done: true })',
        'db.notes.find({ _id }).update({ done: true })',
      ],
      answer: 1,
      explain:
        'Updates modify through operators like $set. A bare object with updateOne errors, and replaceOne would erase every other field.',
    },
    {
      q: 'Comments that are always displayed with their post, are bounded in number, and never queried alone should be…',
      choices: [
        'Referenced from a comments collection',
        'Embedded in the post document',
        'Stored in a separate database',
        'Stored as a JSON string field',
      ],
      answer: 1,
      explain:
        'Read-together, bounded, not shared — all three signals point to embedding. Store together what you read together.',
    },
    {
      q: 'Why does findByIdAndUpdate often surprise beginners?',
      choices: [
        'It deletes the document if validation fails',
        'It returns the pre-update document and skips validators unless you pass options',
        'It only works on embedded documents',
        'It requires a transaction',
      ],
      answer: 1,
      explain:
        'Without { new: true, runValidators: true } you get the old document back and invalid updates slip through — two defaults to override every time.',
    },
    {
      q: 'A filtered query on 200k documents is slow. explain() shows COLLSCAN. The standard fix is…',
      choices: [
        'Add more RAM to the cluster',
        'Switch to insertMany',
        'Create an index on the filtered field',
        'Shard the collection',
      ],
      answer: 2,
      explain:
        'COLLSCAN means every document was examined. An index on the queried field turns it into an IXSCAN seek.',
    },
  ],
}
