export default {
  id: 'deployment',
  title: 'Deployment & Going Live',
  short: 'Deployment',
  color: 'm7',
  icon: 'rocket',
  tagline:
    'localhost is a rehearsal. Package your app for production, put it on real URLs, and keep it healthy once strangers start using it.',
  description:
    'Production builds, environment separation, deploying the API and the React app, and CI + monitoring basics.',
  outcomes: [
    'Separate dev and production configuration cleanly',
    'Build the React app and understand what dist/ contains',
    'Deploy the Express + MongoDB backend to a cloud host',
    'Deploy the React frontend with SPA redirects',
    'Set up a CI pipeline that checks every push',
    'Add health checks and read production logs',
  ],
  lessons: [
    {
      id: 'production-prep',
      title: 'Preparing for Production',
      minutes: 25,
      goal: 'Make one codebase run correctly in two worlds — your laptop and a cloud host.',
      blocks: [
        {
          t: 'p',
          md: 'Deployment fails for boring reasons: hardcoded URLs, missing env vars, ports the host didn’t assign. Production-proofing is mostly making the implicit explicit.',
        },
        { t: 'h', text: 'The environment contract' },
        {
          t: 'code',
          lang: 'js',
          file: 'server.js — production-aware bits',
          code: "const PORT = process.env.PORT || 3000        // hosts assign PORT — never hardcode\nconst isProd = process.env.NODE_ENV === 'production'\n\napp.use(\n  cors({\n    origin: isProd\n      ? process.env.CLIENT_ORIGIN             // https://myapp.netlify.app\n      : 'http://localhost:5173',\n  })\n)\n\nif (!process.env.MONGODB_URI || !process.env.JWT_SECRET) {\n  console.error('Missing required env vars — refusing to start')\n  process.exit(1)                              // fail fast, loudly\n}",
        },
        {
          t: 'note',
          kind: 'tip',
          title: 'Fail fast on missing config',
          md: 'An API that boots without its JWT_SECRET will fail later in confusing ways. Validate required env vars at startup and exit with a clear message — future-you debugging at midnight says thanks.',
        },
        { t: 'h', text: 'What npm run build actually makes' },
        {
          t: 'code',
          lang: 'bash',
          file: 'client/',
          code: 'npm run build\n# vite v5.x building for production…\n# dist/index.html                   0.46 kB\n# dist/assets/index-C7x3kP2q.css   12.80 kB\n# dist/assets/index-D4jN8fQz.js   143.21 kB\n\nnpm run preview   # serve the real build locally — always test this',
        },
        {
          t: 'p',
          md: '`dist/` is your entire frontend: static HTML, minified JS/CSS with hashed filenames (for permanent caching). **There is no Node server in production React** — any static file host can serve it. That insight shapes the two deployment strategies:',
        },
        {
          t: 'table',
          head: ['Strategy', 'How it works', 'When'],
          rows: [
            [
              'Split deploy (this guide)',
              'API on Render/Railway, dist/ on Netlify/Vercel',
              'The modern default — each side scales and deploys independently',
            ],
            [
              'Single server',
              'Express serves dist/ with express.static + an SPA fallback',
              'Simplest ops: one URL, no CORS at all',
            ],
          ],
        },
        {
          t: 'code',
          lang: 'js',
          file: 'the single-server variant, for reference',
          code: "import path from 'node:path'\n\nif (isProd) {\n  const dist = path.join(__dirname, '../client/dist')\n  app.use(express.static(dist))\n  // any non-API GET falls through to index.html → React Router takes over\n  app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')))\n}",
        },
      ],
      takeaways: [
        'Read PORT, origins, URIs and secrets from process.env — with startup validation.',
        'npm run build produces dist/: static, minified, hash-named assets.',
        'Split deploy (API host + static host) is the default; single-server is the zero-CORS alternative.',
        'Always npm run preview the production build before shipping it.',
      ],
      practice: {
        intro: 'Production-proof the notes app from module 6.',
        steps: [
          'Add startup validation for MONGODB_URI, JWT_SECRET and CLIENT_ORIGIN.',
          'Build the client and run npm run preview against your local API.',
          'Grep your code for "localhost" — every hit should live in a config default, not logic.',
          'Write your .env.example files for both client and server.',
        ],
      },
    },
    {
      id: 'deploy-backend',
      title: 'Deploying the API',
      minutes: 30,
      goal: 'Put Express + Atlas on the public internet with real environment variables.',
      blocks: [
        {
          t: 'p',
          md: 'Modern platform-as-a-service hosts (**Render**, **Railway**, **Fly.io**) deploy straight from a GitHub repo: push to main → they run `npm install` and your start command on their machines. Render’s free tier is the classic learning choice; the concepts transfer to any host.',
        },
        {
          t: 'ol',
          items: [
            'Push your project to GitHub (server/ with a `start` script: `node server.js`).',
            'On Render: **New → Web Service** → connect the repo, set root directory to `server`.',
            'Build command `npm install`, start command `npm start`.',
            'Add environment variables: `MONGODB_URI`, `JWT_SECRET`, `CLIENT_ORIGIN`, `NODE_ENV=production`.',
            'Deploy and watch the build logs until you see your “API ready” message.',
          ],
        },
        { t: 'h', text: 'Atlas meets the cloud' },
        {
          t: 'p',
          md: 'Your database allowlist currently knows your laptop’s IP. The API now calls from Render’s servers — in Atlas **Network Access**, allow `0.0.0.0/0` (all IPs) and let the credentials + TLS do the guarding, or use the host’s static IPs if offered. Create a dedicated database user for production with a strong generated password.',
        },
        {
          t: 'code',
          lang: 'bash',
          file: 'smoke-test the live API',
          code: 'curl https://mern-notes-api.onrender.com/api/health\n# {"status":"ok","uptime":42.7}\n\ncurl -X POST https://mern-notes-api.onrender.com/api/auth/register \\\n  -H "Content-Type: application/json" \\\n  -d \'{"name":"Ada","email":"ada@test.dev","password":"correct-horse-9"}\'',
        },
        {
          t: 'note',
          kind: 'info',
          title: 'Free-tier honesty',
          md: 'Free instances **sleep after inactivity** — the first request after a nap takes ~30–60s. That is normal and fine for portfolio projects; mention it in your README so reviewers aren’t confused. Paid tiers remove the nap.',
        },
        {
          t: 'note',
          kind: 'warn',
          title: 'Logs are your only eyes now',
          md: 'There is no terminal showing console.log anymore — the host’s **Logs** tab is where startup errors, crashed requests and Mongo connection failures appear. First stop for any “it works locally” mystery.',
        },
      ],
      takeaways: [
        'PaaS hosts deploy from GitHub: build command + start command + env vars.',
        'Set every secret in the host’s environment settings — .env files don’t ship.',
        'Open Atlas network access for your host and use a dedicated prod DB user.',
        'A /api/health endpoint turns “is it up?” into a one-liner.',
      ],
      practice: {
        intro: 'Ship your API.',
        steps: [
          'Deploy the notes API to Render (or Railway) with all env vars set.',
          'Smoke-test health, register and login with curl against the public URL.',
          'Trigger a deliberate crash (temporarily throw in a route), find it in the host logs, fix, redeploy.',
          'Bookmark your API URL — the next lesson points a frontend at it.',
        ],
      },
    },
    {
      id: 'deploy-frontend',
      title: 'Deploying the React App',
      minutes: 25,
      goal: 'Host dist/ on a static platform, fix the SPA refresh problem, and point it at your live API.',
      blocks: [
        {
          t: 'p',
          md: '**Netlify** and **Vercel** are static hosts with superpowers: connect the repo, they build on every push and serve `dist/` from a global CDN. Configuration is three values:',
        },
        {
          t: 'table',
          head: ['Setting', 'Value'],
          rows: [
            ['Base / root directory', 'client'],
            ['Build command', 'npm run build'],
            ['Publish / output directory', 'dist'],
          ],
        },
        { t: 'h', text: 'Pointing the frontend at the live API' },
        {
          t: 'code',
          lang: 'bash',
          file: 'environment variable on the host (build-time!)',
          code: 'VITE_API_URL=https://mern-notes-api.onrender.com',
        },
        {
          t: 'p',
          md: 'Remember: `VITE_` vars are baked in **at build time**. Changing it on the host requires a rebuild/redeploy — and your API’s `CLIENT_ORIGIN` must be updated to the final frontend URL so CORS lets the two shake hands.',
        },
        { t: 'h', text: 'The SPA refresh problem (and its one-line fix)' },
        {
          t: 'p',
          md: 'Visit `/notes` directly (or refresh there) and the CDN looks for a file called `notes` — 404. Client-side routes only exist *after* React loads. The fix: rewrite all paths to `index.html` and let React Router resolve them:',
        },
        {
          t: 'code',
          lang: 'bash',
          file: 'client/public/_redirects  (Netlify)',
          code: '/*  /index.html  200',
        },
        {
          t: 'code',
          lang: 'json',
          file: 'client/vercel.json  (Vercel)',
          code: '{\n  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]\n}',
        },
        {
          t: 'note',
          kind: 'tip',
          title: 'The full-stack launch checklist',
          md: 'API health returns ok → frontend loads → register a fresh account → create/edit/delete data → refresh on a deep link → check it all again in a private window. Ten minutes, catches 95% of launch bugs.',
        },
      ],
      takeaways: [
        'Static hosts build from Git: base client, build npm run build, publish dist.',
        'VITE_API_URL is set on the host and baked at build time; update the API’s CORS origin to match the final domain.',
        'SPA deep links need the rewrite-to-index.html rule.',
        'Smoke-test the deployed pair as a first-time user would.',
      ],
      practice: {
        intro: 'Take the notes app fully live.',
        steps: [
          'Deploy the client to Netlify or Vercel with VITE_API_URL set.',
          'Update CLIENT_ORIGIN on the API and redeploy it.',
          'Add the SPA redirect file and verify a hard refresh on /notes works.',
          'Run the launch checklist end to end; fix anything that snags.',
        ],
      },
    },
    {
      id: 'ci-and-monitoring',
      title: 'CI & Keeping It Alive',
      minutes: 25,
      goal: 'Automate the boring checks and know about problems before your users tell you.',
      blocks: [
        {
          t: 'p',
          md: '**Continuous Integration** means every push runs your checks automatically. Even a minimal pipeline — install, lint, build — catches broken imports and syntax errors before they reach production, since your host auto-deploys main.',
        },
        {
          t: 'code',
          lang: 'json',
          file: '.github/workflows/ci.yml (shown as YAML)',
          code: 'name: CI\non:\n  push: { branches: [main] }\n  pull_request:\n\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 20, cache: npm }\n\n      - name: Client — install & build\n        working-directory: client\n        run: |\n          npm ci\n          npm run build\n\n      - name: Server — install & syntax check\n        working-directory: server\n        run: |\n          npm ci\n          node --check server.js',
        },
        {
          t: 'p',
          md: 'GitHub shows a ✅ or ❌ on every commit and PR. When you add tests later (Vitest for React, Supertest for Express), they slot into this same file — the habit is what matters now.',
        },
        { t: 'h', text: 'Monitoring on a student budget' },
        {
          t: 'ul',
          items: [
            '**Health endpoint** — `/api/health` returning status + uptime; you built this already.',
            '**Uptime pinger** — a free service (e.g. UptimeRobot) hits your health URL every 5 minutes and emails you when it fails. Bonus: keeps free tiers awake.',
            '**Host logs** — errors, crashes, deploy history. Read them weekly, not just during fires.',
            '**Structured logging** — log one line per request (morgan) and one per error with context; grep-ability is observability.',
          ],
        },
        {
          t: 'note',
          kind: 'info',
          title: 'When something breaks in production',
          md: 'Reproduce → read the exact error in host logs → check the deploy that introduced it → fix locally with a test that fails first → push and watch CI go green → verify live. Panic-editing code directly on a host is never the move.',
        },
        {
          t: 'p',
          md: 'That closes the loop: you can now design, build, secure, ship and operate a MERN application. The final module turns that capability into portfolio proof.',
        },
      ],
      takeaways: [
        'CI on every push: npm ci + build + checks; tests join the same pipeline later.',
        'A health endpoint + free uptime pinger = alerting for $0.',
        'Production debugging starts at the host logs, ends with a green CI run.',
        'Never edit production directly — the pipeline is the only road to prod.',
      ],
      practice: {
        intro: 'Automate your repo.',
        steps: [
          'Add the CI workflow and push a commit; watch it run in the Actions tab.',
          'Break the build on a branch (typo an import), open a PR, and see CI catch it.',
          'Point a free uptime monitor at /api/health with email alerts.',
          'Add morgan request logging and find your own requests in the host logs.',
        ],
      },
    },
  ],
  quiz: [
    {
      q: 'Why must a deployed server read its port from process.env.PORT?',
      choices: [
        'Ports below 3000 are illegal in production',
        'Cloud hosts assign the port dynamically; hardcoding one breaks their routing',
        'It encrypts traffic on that port',
        'Node requires it for cluster mode',
      ],
      answer: 1,
      explain:
        'PaaS platforms route external traffic to a port they choose and expose it via PORT. Binding a hardcoded port means the health check never reaches you.',
    },
    {
      q: 'What is in the dist/ folder after npm run build?',
      choices: [
        'A Node server that renders React on demand',
        'Static HTML/CSS/JS with hashed filenames — servable by any static host',
        'Your source code with comments removed',
        'A Docker image',
      ],
      answer: 1,
      explain:
        'Vite compiles the app into plain static assets. No Node process is needed to serve a client-rendered React app in production.',
    },
    {
      q: 'Your deployed React app 404s when refreshing /notes, but navigation from the homepage works. Why?',
      choices: [
        'The API is asleep',
        'React Router routes exist only client-side; the CDN needs a rewrite of all paths to index.html',
        'CORS is blocking the page',
        'The build forgot the notes component',
      ],
      answer: 1,
      explain:
        'The host looks for a literal /notes file that does not exist. The _redirects / rewrites rule serves index.html so React Router can handle the path.',
    },
    {
      q: 'You changed VITE_API_URL in Netlify settings but the live app still calls the old URL. What’s missing?',
      choices: [
        'A CORS update',
        'A rebuild — VITE_ vars are baked in at build time',
        'Clearing localStorage',
        'A DNS change',
      ],
      answer: 1,
      explain:
        'Client env vars are inlined into the bundle during the build. New values require triggering a new build/deploy.',
    },
    {
      q: 'The cheapest effective way to learn your API went down at 3am is…',
      choices: [
        'Checking it manually every morning',
        'An uptime service pinging /api/health with email alerts',
        'Asking users to report outages',
        'Setting NODE_ENV=production',
      ],
      answer: 1,
      explain:
        'A free uptime pinger against a health endpoint gives you outage alerts (and keeps sleepy free tiers warm) with zero code beyond the endpoint you already have.',
    },
  ],
}
