export default {
  id: 'react',
  title: 'React — Building the Frontend',
  short: 'React',
  color: 'm5',
  icon: 'atom',
  tagline:
    'Describe your UI as components of state, and let React keep the screen in sync. From JSX to hooks to routing — the complete frontend toolkit.',
  description:
    'Components, JSX, state, effects, hooks, context and routing — everything needed to build the UI half of a MERN app.',
  outcomes: [
    'Scaffold a React app with Vite and think in components',
    'Pass data with props and render lists with stable keys',
    'Manage state and forms with useState',
    'Fetch API data with useEffect, handling loading and errors',
    'Reach for useRef/useMemo/useCallback and write custom hooks',
    'Share state via context and navigate with React Router',
  ],
  lessons: [
    {
      id: 'thinking-in-react',
      title: 'Thinking in Components',
      minutes: 30,
      goal: 'Set up Vite, understand JSX, and split a UI into components.',
      blocks: [
        {
          t: 'p',
          md: 'React’s core idea in one sentence: **UI is a function of state**. You describe *what the screen looks like* for any given data; when data changes, React re-renders the affected pieces. No manual DOM surgery, no “find the element and update its text”.',
        },
        {
          t: 'code',
          lang: 'bash',
          file: 'terminal — scaffold with Vite',
          code: 'npm create vite@latest my-app -- --template react\ncd my-app\nnpm install\nnpm run dev   # → http://localhost:5173',
        },
        { t: 'h', text: 'JSX: JavaScript that looks like HTML' },
        {
          t: 'p',
          md: 'JSX is syntax sugar for building UI trees in JavaScript. Three rules cover most surprises: use `{}` to embed any expression, use `className` instead of `class`, and every component must return **one** root element (use a fragment `<>…</>` if needed).',
        },
        {
          t: 'code',
          lang: 'jsx',
          file: 'src/App.jsx',
          code: "function App() {\n  const user = { name: 'Ada', unread: 3 }\n  const loggedIn = true\n\n  return (\n    <main className=\"app\">\n      <h1>Welcome back, {user.name}</h1>\n      {loggedIn && <p>You have {user.unread} unread messages.</p>}\n      <p>{user.unread > 0 ? 'Busy day!' : 'All clear ✨'}</p>\n    </main>\n  )\n}\n\nexport default App",
        },
        { t: 'h', text: 'Components: functions that return UI' },
        {
          t: 'p',
          md: 'A component is a capitalized function returning JSX. You compose them like HTML tags. The skill to practice: look at a design and see the component tree.',
        },
        {
          t: 'code',
          lang: 'jsx',
          file: 'composition',
          code: "function Badge() {\n  return <span className=\"badge\">PRO</span>\n}\n\nfunction ProfileCard() {\n  return (\n    <article>\n      <h2>\n        Grace Hopper <Badge />\n      </h2>\n      <p>Rear admiral of debugging</p>\n    </article>\n  )\n}\n\nfunction App() {\n  return (\n    <section>\n      <ProfileCard />\n      <ProfileCard />\n    </section>\n  )\n}",
        },
        {
          t: 'note',
          kind: 'tip',
          title: 'How to slice a UI',
          md: 'Each component should have one reason to exist: a `TodoList` renders the list, a `TodoItem` renders one row, a `NewTodoForm` creates items. If you struggle to name it, it is probably two components.',
        },
      ],
      takeaways: [
        'UI = f(state): describe the screen, React syncs the DOM.',
        'JSX: {expressions}, className, one root element per component.',
        'Components are capitalized functions returning JSX, composed like tags.',
        'Vite is the standard dev server + build tool for React apps.',
      ],
      practice: {
        intro: 'Scaffold and slice.',
        steps: [
          'Create a Vite React app and clean App.jsx down to a blank page.',
          'Build a ProfileCard component with your name, a tagline and a skills line.',
          'Extract a Badge component and render it conditionally with &&.',
          'Render three ProfileCards with different hardcoded data (props come next lesson).',
        ],
      },
    },
    {
      id: 'props-and-lists',
      title: 'Props, Lists & Conditional Rendering',
      minutes: 30,
      goal: 'Flow data into components and render collections — the daily bread of React work.',
      blocks: [
        {
          t: 'p',
          md: '**Props** are the arguments of a component — data flowing from parent to child, read-only. Destructure them in the signature and provide defaults where sensible:',
        },
        {
          t: 'code',
          lang: 'jsx',
          file: 'props',
          code: "function PriceTag({ amount, currency = 'USD', onSale = false }) {\n  return (\n    <span className={onSale ? 'price price--sale' : 'price'}>\n      {amount.toLocaleString('en-US', { style: 'currency', currency })}\n    </span>\n  )\n}\n\n// usage — strings as text, everything else in braces:\n<PriceTag amount={49.9} onSale />\n<PriceTag amount={1299} currency=\"EUR\" />",
        },
        {
          t: 'p',
          md: 'The special prop **`children`** carries whatever you nest between a component’s tags — the key to reusable wrappers like cards, modals and layouts:',
        },
        {
          t: 'code',
          lang: 'jsx',
          file: 'children',
          code: 'function Card({ title, children }) {\n  return (\n    <section className="card">\n      <h3>{title}</h3>\n      {children}\n    </section>\n  )\n}\n\n<Card title="Stats">\n  <p>Anything can go here — the Card doesn’t care.</p>\n</Card>',
        },
        { t: 'h', text: 'Rendering lists with map + key' },
        {
          t: 'code',
          lang: 'jsx',
          file: 'TodoList.jsx',
          code: "const todos = [\n  { id: 1, text: 'Learn props', done: true },\n  { id: 2, text: 'Render lists', done: false },\n]\n\nfunction TodoList() {\n  return (\n    <ul>\n      {todos.map(todo => (\n        <TodoItem key={todo.id} todo={todo} />\n      ))}\n    </ul>\n  )\n}\n\nfunction TodoItem({ todo }) {\n  return <li className={todo.done ? 'done' : ''}>{todo.text}</li>\n}",
        },
        {
          t: 'note',
          kind: 'warn',
          title: 'Why key={index} is a trap',
          md: 'Keys tell React which rendered item corresponds to which data item across re-renders. Array indexes shift when you insert, delete or reorder — React then reuses the *wrong* DOM (checkboxes stay checked on the wrong row). Use a stable id from your data; Mongo’s `_id` is perfect.',
        },
        { t: 'h', text: 'The conditional-rendering toolkit' },
        {
          t: 'code',
          lang: 'jsx',
          file: 'conditionals',
          code: "{isLoading && <Spinner />}                    // render-if\n{error ? <ErrorBox msg={error} /> : <List />} // either/or\n{items.length === 0 && <EmptyState />}        // empty states matter!\n\n// early returns keep components flat:\nfunction Dashboard({ user }) {\n  if (!user) return <LoginPrompt />\n  return <main>Hello {user.name}</main>\n}",
        },
      ],
      takeaways: [
        'Props flow down, are read-only, and destructure cleanly with defaults.',
        'children makes wrapper components composable.',
        'map + a stable key renders collections; never key by index for dynamic lists.',
        'Design the empty, loading and error states — not just the happy path.',
      ],
      practice: {
        intro: 'Build a small product grid.',
        steps: [
          'Create a products array (name, price, stock) and render a ProductCard per item via map.',
          'Show a "Sold out" badge when stock === 0, and format prices via a PriceTag component.',
          'Wrap the grid in a Card component that accepts a title and children.',
          'Render the empty state when the array is empty.',
        ],
      },
    },
    {
      id: 'state-and-forms',
      title: 'State, Events & Forms',
      minutes: 35,
      goal: 'Make the UI interactive: useState, event handlers, and controlled inputs.',
      blocks: [
        {
          t: 'p',
          md: '**State** is data that changes over time and should re-render the UI when it does. The `useState` hook returns the current value and a setter — calling the setter is what triggers the re-render. Plain variables reset on every render; state persists.',
        },
        {
          t: 'code',
          lang: 'jsx',
          file: 'Counter.jsx',
          code: "import { useState } from 'react'\n\nfunction Counter() {\n  const [count, setCount] = useState(0)\n\n  return (\n    <button onClick={() => setCount(count + 1)}>\n      Clicked {count} times\n    </button>\n  )\n}",
        },
        {
          t: 'note',
          kind: 'info',
          title: 'Updates based on previous state',
          md: 'State setters are asynchronous and may batch. When the next value depends on the previous one, pass a function: `setCount(c => c + 1)`. Calling `setCount(count + 1)` twice in one handler increments once; the functional form increments twice.',
        },
        { t: 'h', text: 'State must be replaced, not mutated' },
        {
          t: 'code',
          lang: 'jsx',
          file: 'TodoApp.jsx',
          code: "function TodoApp() {\n  const [todos, setTodos] = useState([])\n\n  const addTodo = text =>\n    setTodos(prev => [...prev, { id: crypto.randomUUID(), text, done: false }])\n\n  const toggleTodo = id =>\n    setTodos(prev =>\n      prev.map(t => (t.id === id ? { ...t, done: !t.done } : t))\n    )\n\n  const removeTodo = id =>\n    setTodos(prev => prev.filter(t => t.id !== id))\n\n  // todos.push(…) would mutate — React sees the same reference\n  // and skips the re-render. Always produce a new array/object.\n  …\n}",
        },
        {
          t: 'p',
          md: 'Recognize these three updates? They are the exact immutable patterns from the Foundations module — this is where that investment pays off.',
        },
        { t: 'h', text: 'Controlled inputs: the form pattern' },
        {
          t: 'p',
          md: 'A **controlled input** stores its value in state: the input displays state, and typing updates it. The form becomes ordinary data you can validate, clear or submit:',
        },
        {
          t: 'code',
          lang: 'jsx',
          file: 'NewTodoForm.jsx',
          code: "function NewTodoForm({ onAdd }) {\n  const [text, setText] = useState('')\n\n  function handleSubmit(e) {\n    e.preventDefault()           // stop the full-page reload\n    if (!text.trim()) return\n    onAdd(text.trim())           // hand the value up to the parent\n    setText('')                  // clear the field\n  }\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input\n        value={text}\n        onChange={e => setText(e.target.value)}\n        placeholder=\"What needs doing?\"\n      />\n      <button disabled={!text.trim()}>Add</button>\n    </form>\n  )\n}",
        },
        { t: 'h', text: 'Lifting state up' },
        {
          t: 'p',
          md: 'Notice `onAdd`: the form doesn’t own the todo list — the parent does. When two components need the same state, move it to their **closest common parent** and pass values down as props, updates up as callbacks. “Props down, events up” is the flow of every React app.',
        },
      ],
      takeaways: [
        'useState persists data across renders; the setter triggers re-rendering.',
        'Use the functional form setX(prev => …) when the update depends on previous state.',
        'Never mutate state — spread into new arrays/objects.',
        'Controlled inputs put form data in state; submit handlers preventDefault.',
        'Shared state lives in the closest common parent.',
      ],
      practice: {
        intro: 'Assemble the classic: a full todo app (no backend yet).',
        steps: [
          'Build TodoApp holding todos in state, with NewTodoForm and TodoList as children.',
          'Implement add, toggle (checkbox) and delete via the immutable patterns.',
          'Add a filter row: All / Active / Done — derive the visible list, don’t store it.',
          'Show a count: "3 of 7 remaining". Derive it too.',
        ],
      },
    },
    {
      id: 'effects-and-fetching',
      title: 'useEffect & Fetching Data',
      minutes: 35,
      goal: 'Synchronize your component with the outside world — starting with your own API.',
      blocks: [
        {
          t: 'p',
          md: 'Rendering must be pure, but real apps talk to networks, timers and browser APIs. **`useEffect`** runs code *after* render, re-running only when its **dependencies** change. Its shape: `useEffect(setup, deps)` with an optional cleanup returned from setup.',
        },
        {
          t: 'code',
          lang: 'jsx',
          file: 'the three dependency modes',
          code: "useEffect(() => {\n  console.log('after every render')       // no array — rarely what you want\n})\n\nuseEffect(() => {\n  console.log('once, after first render') // [] — setup work, initial fetch\n}, [])\n\nuseEffect(() => {\n  console.log('when userId changes')      // [userId] — re-sync on change\n}, [userId])",
        },
        { t: 'h', text: 'The canonical data fetch' },
        {
          t: 'p',
          md: 'A fetch has three UI states — **loading**, **error**, **data** — and all three deserve rendering. This component shape will carry you through the entire full-stack module:',
        },
        {
          t: 'code',
          lang: 'jsx',
          file: 'UserList.jsx',
          code: "import { useEffect, useState } from 'react'\n\nfunction UserList() {\n  const [users, setUsers] = useState([])\n  const [loading, setLoading] = useState(true)\n  const [error, setError] = useState(null)\n\n  useEffect(() => {\n    let cancelled = false\n\n    async function load() {\n      try {\n        setLoading(true)\n        const res = await fetch('/api/users')\n        if (!res.ok) throw new Error(`HTTP ${res.status}`)\n        const data = await res.json()\n        if (!cancelled) setUsers(data)\n      } catch (err) {\n        if (!cancelled) setError(err.message)\n      } finally {\n        if (!cancelled) setLoading(false)\n      }\n    }\n    load()\n\n    return () => { cancelled = true } // cleanup: ignore late responses\n  }, [])\n\n  if (loading) return <p>Loading users…</p>\n  if (error) return <p role=\"alert\">Failed to load: {error}</p>\n  if (users.length === 0) return <p>No users yet.</p>\n\n  return (\n    <ul>\n      {users.map(u => <li key={u._id ?? u.id}>{u.name}</li>)}\n    </ul>\n  )\n}",
        },
        {
          t: 'note',
          kind: 'warn',
          title: 'The infinite-loop classic',
          md: 'Setting state inside an effect **with no dependency array** re-renders → re-runs the effect → sets state → forever. If your network tab is a waterfall of identical requests, check the deps array first.',
        },
        { t: 'h', text: 'Cleanup: leaving no mess behind' },
        {
          t: 'p',
          md: 'The function returned from an effect runs before the next execution and on unmount. Use it to clear timers, remove listeners and cancel/ignore stale requests:',
        },
        {
          t: 'code',
          lang: 'jsx',
          file: 'cleanup examples',
          code: "useEffect(() => {\n  const id = setInterval(tick, 1000)\n  return () => clearInterval(id)\n}, [])\n\nuseEffect(() => {\n  window.addEventListener('resize', onResize)\n  return () => window.removeEventListener('resize', onResize)\n}, [])",
        },
        {
          t: 'note',
          kind: 'tip',
          title: 'Not everything is an effect',
          md: 'Deriving data (filtered lists, totals) belongs in plain render code, not effects. Handling clicks belongs in event handlers. Reach for useEffect only to **synchronize with something outside React** — a server, a timer, the DOM, a subscription.',
        },
      ],
      takeaways: [
        'useEffect runs after render; the deps array controls when it re-runs.',
        'Every fetch renders three states: loading, error, data (plus empty).',
        'Return a cleanup to cancel timers/listeners and ignore stale responses.',
        'No deps array + setState inside = infinite loop.',
        'Derived values are computed in render, not stored via effects.',
      ],
      practice: {
        intro: 'Fetch from JSONPlaceholder (or your own Express API if it’s running).',
        steps: [
          'Build PostList fetching /posts?_limit=10 with full loading/error/empty handling.',
          'Add a "Reload" button that re-triggers the fetch (hint: a refreshKey state in the deps).',
          'Add a select dropdown for userId that refetches when it changes.',
          'Unplug your network (devtools offline) and verify the error state renders.',
        ],
      },
    },
    {
      id: 'hooks-toolbox',
      title: 'The Hooks Toolbox: useRef, useMemo, Custom Hooks',
      minutes: 30,
      goal: 'Round out your hook vocabulary and extract reusable logic into custom hooks.',
      blocks: [
        { t: 'h', text: 'useRef: a box that survives renders (without causing them)' },
        {
          t: 'code',
          lang: 'jsx',
          file: 'two uses of useRef',
          code: "import { useRef, useEffect } from 'react'\n\n// 1) reach a DOM element\nfunction SearchBox() {\n  const inputRef = useRef(null)\n  useEffect(() => inputRef.current.focus(), []) // autofocus on mount\n  return <input ref={inputRef} placeholder=\"Search…\" />\n}\n\n// 2) remember a value between renders without re-rendering\nfunction Stopwatch() {\n  const intervalRef = useRef(null)\n  const [elapsed, setElapsed] = useState(0)\n\n  const start = () => {\n    if (intervalRef.current) return // already running\n    intervalRef.current = setInterval(() => setElapsed(e => e + 1), 1000)\n  }\n  const stop = () => {\n    clearInterval(intervalRef.current)\n    intervalRef.current = null\n  }\n  …\n}",
        },
        {
          t: 'p',
          md: 'Rule of thumb: **state** for data the UI shows; **ref** for data the UI doesn’t care about (timer ids, DOM nodes, “was this already done” flags).',
        },
        { t: 'h', text: 'useMemo & useCallback: skip redundant work' },
        {
          t: 'code',
          lang: 'jsx',
          file: 'memoization',
          code: "// cache an expensive computation until deps change\nconst visible = useMemo(\n  () => todos.filter(matchesFilter).sort(byPriority),\n  [todos, filter]\n)\n\n// keep a stable function reference (for memoized children / effect deps)\nconst handleSelect = useCallback(id => setSelected(id), [])",
        },
        {
          t: 'note',
          kind: 'info',
          title: 'Optimize when it hurts',
          md: 'These are performance tools, not correctness tools. Default to plain code; add useMemo/useCallback when a list is visibly slow or a memoized child re-renders too often. Premature memo is clutter.',
        },
        { t: 'h', text: 'Custom hooks: your logic, portable' },
        {
          t: 'p',
          md: 'Any function starting with `use` that calls other hooks is a **custom hook**. They are how React code stops repeating itself. Two you can write today and reuse forever:',
        },
        {
          t: 'code',
          lang: 'jsx',
          file: 'hooks/useFetch.js',
          code: "export function useFetch(url) {\n  const [data, setData] = useState(null)\n  const [loading, setLoading] = useState(true)\n  const [error, setError] = useState(null)\n\n  useEffect(() => {\n    let cancelled = false\n    setLoading(true)\n    setError(null)\n\n    fetch(url)\n      .then(res => {\n        if (!res.ok) throw new Error(`HTTP ${res.status}`)\n        return res.json()\n      })\n      .then(d => !cancelled && setData(d))\n      .catch(e => !cancelled && setError(e.message))\n      .finally(() => !cancelled && setLoading(false))\n\n    return () => { cancelled = true }\n  }, [url])\n\n  return { data, loading, error }\n}\n\n// any component, one line:\nconst { data: users, loading, error } = useFetch('/api/users')",
        },
        {
          t: 'code',
          lang: 'jsx',
          file: 'hooks/useLocalStorage.js',
          code: "export function useLocalStorage(key, initial) {\n  const [value, setValue] = useState(() => {\n    try {\n      const stored = localStorage.getItem(key)\n      return stored !== null ? JSON.parse(stored) : initial\n    } catch {\n      return initial\n    }\n  })\n\n  useEffect(() => {\n    localStorage.setItem(key, JSON.stringify(value))\n  }, [key, value])\n\n  return [value, setValue] // same contract as useState\n}",
        },
      ],
      takeaways: [
        'useRef holds DOM nodes and mutable values without triggering renders.',
        'useMemo caches computations; useCallback stabilizes function references — apply on evidence.',
        'Custom hooks = use-prefixed functions composing other hooks.',
        'useFetch and useLocalStorage remove the two most-repeated chunks of React code.',
      ],
      practice: {
        intro: 'Extract and reuse.',
        steps: [
          'Add useLocalStorage to your todo app so todos survive refresh.',
          'Refactor your PostList to consume useFetch.',
          'Build useDebounce(value, ms) and use it to delay a search input’s filtering.',
          'Add an input that autofocuses on mount via useRef.',
        ],
      },
    },
    {
      id: 'context-and-reducer',
      title: 'Context & useReducer: App-Wide State',
      minutes: 30,
      goal: 'Share state across the tree without prop drilling, and tame complex updates.',
      blocks: [
        {
          t: 'p',
          md: 'Passing `user` through five components that never use it — **prop drilling** — is the sign you need **context**: a value provided high in the tree, readable anywhere below it. The pattern has three parts: create, provide, consume.',
        },
        {
          t: 'code',
          lang: 'jsx',
          file: 'context/ThemeContext.jsx',
          code: "import { createContext, useContext, useState } from 'react'\n\nconst ThemeContext = createContext(null)\n\nexport function ThemeProvider({ children }) {\n  const [theme, setTheme] = useState('dark')\n  const toggle = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'))\n\n  return (\n    <ThemeContext.Provider value={{ theme, toggle }}>\n      {children}\n    </ThemeContext.Provider>\n  )\n}\n\n// a custom hook makes consumption one line and adds a guard:\nexport function useTheme() {\n  const ctx = useContext(ThemeContext)\n  if (!ctx) throw new Error('useTheme requires <ThemeProvider>')\n  return ctx\n}",
        },
        {
          t: 'code',
          lang: 'jsx',
          file: 'usage anywhere below the provider',
          code: "function ThemeButton() {\n  const { theme, toggle } = useTheme()\n  return <button onClick={toggle}>Now: {theme}</button>\n}\n\n// main.jsx\n<ThemeProvider>\n  <App />\n</ThemeProvider>",
        },
        {
          t: 'note',
          kind: 'info',
          title: 'What belongs in context',
          md: 'Truly global, slowly-changing values: the signed-in user, theme, language, a cart. Fast-changing data in context re-renders every consumer on every change — keep high-frequency state local.',
        },
        { t: 'h', text: 'useReducer: updates with many verbs' },
        {
          t: 'p',
          md: 'When one piece of state has many update types, `useReducer` centralizes them: components **dispatch actions** (plain objects describing *what happened*), a **reducer** computes the next state. Testable, predictable, and the mental model behind Redux.',
        },
        {
          t: 'code',
          lang: 'jsx',
          file: 'cartReducer.js',
          code: "function cartReducer(state, action) {\n  switch (action.type) {\n    case 'add': {\n      const existing = state.find(i => i.id === action.item.id)\n      return existing\n        ? state.map(i =>\n            i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i\n          )\n        : [...state, { ...action.item, qty: 1 }]\n    }\n    case 'remove':\n      return state.filter(i => i.id !== action.id)\n    case 'clear':\n      return []\n    default:\n      throw new Error(`Unknown action: ${action.type}`)\n  }\n}\n\nfunction Cart() {\n  const [items, dispatch] = useReducer(cartReducer, [])\n\n  return (\n    <>\n      <button onClick={() => dispatch({ type: 'add', item: product })}>\n        Add to cart\n      </button>\n      <button onClick={() => dispatch({ type: 'clear' })}>Empty cart</button>\n    </>\n  )\n}",
        },
        {
          t: 'p',
          md: '**Context + useReducer together** — provider owns the reducer, context shares `state` and `dispatch` — is a complete, dependency-free state-management setup, and exactly how the auth state in the full-stack module will work.',
        },
      ],
      takeaways: [
        'Context solves prop drilling: create → provide → consume via a custom hook.',
        'Keep context for global, low-frequency state (user, theme, cart).',
        'useReducer centralizes multi-verb updates as dispatched actions.',
        'Context + useReducer is the standard hand-rolled global store.',
      ],
      practice: {
        intro: 'Globalize your todo app.',
        steps: [
          'Convert todo updates (add/toggle/remove/clear-done) to a reducer.',
          'Move state + dispatch into a TodosProvider with a useTodos() hook.',
          'Consume it from TodoList and NewTodoForm with zero prop drilling.',
          'Add a theme context with a toggle button that restyles the app.',
        ],
      },
    },
    {
      id: 'react-router',
      title: 'React Router: Multi-Page Feel, Single-Page App',
      minutes: 30,
      goal: 'Give your SPA real URLs: routes, links, params and layouts.',
      blocks: [
        {
          t: 'p',
          md: 'A React app is one HTML page, but users expect URLs: `/products/42` should deep-link, back buttons should work. **React Router** maps URL paths to components client-side — no full page reloads.',
        },
        {
          t: 'code',
          lang: 'bash',
          file: 'terminal',
          code: 'npm install react-router-dom',
        },
        {
          t: 'code',
          lang: 'jsx',
          file: 'main.jsx — route table',
          code: "import { BrowserRouter, Routes, Route } from 'react-router-dom'\n\n<BrowserRouter>\n  <Routes>\n    <Route path=\"/\" element={<Layout />}>\n      <Route index element={<Home />} />\n      <Route path=\"products\" element={<ProductList />} />\n      <Route path=\"products/:id\" element={<ProductDetail />} />\n      <Route path=\"*\" element={<NotFound />} />\n    </Route>\n  </Routes>\n</BrowserRouter>",
        },
        {
          t: 'code',
          lang: 'jsx',
          file: 'Layout.jsx — shared chrome + Outlet',
          code: "import { Link, NavLink, Outlet } from 'react-router-dom'\n\nfunction Layout() {\n  return (\n    <>\n      <nav>\n        {/* NavLink knows when it is active */}\n        <NavLink to=\"/\" end>Home</NavLink>\n        <NavLink to=\"/products\">Products</NavLink>\n      </nav>\n      <main>\n        <Outlet /> {/* the matched child route renders here */}\n      </main>\n    </>\n  )\n}",
        },
        {
          t: 'note',
          kind: 'warn',
          title: 'Link, not <a>',
          md: 'An `<a href>` reloads the whole app, wiping state. `<Link to>` updates the URL and swaps components client-side. Use `<a>` only for external URLs.',
        },
        { t: 'h', text: 'URL params and navigation in code' },
        {
          t: 'code',
          lang: 'jsx',
          file: 'ProductDetail.jsx',
          code: "import { useParams, useNavigate } from 'react-router-dom'\n\nfunction ProductDetail() {\n  const { id } = useParams()            // '/products/42' → { id: '42' }\n  const navigate = useNavigate()\n  const { data: product, loading, error } = useFetch(`/api/products/${id}`)\n\n  if (loading) return <Spinner />\n  if (error) return <ErrorBox msg={error} />\n\n  async function handleDelete() {\n    await fetch(`/api/products/${id}`, { method: 'DELETE' })\n    navigate('/products') // programmatic redirect\n  }\n\n  return (\n    <article>\n      <h1>{product.name}</h1>\n      <button onClick={handleDelete}>Delete</button>\n    </article>\n  )\n}",
        },
        {
          t: 'p',
          md: 'See the shape forming? URL param → fetch from your Express API → render states → navigate on success. That loop *is* a MERN frontend; the next module builds it end to end.',
        },
      ],
      takeaways: [
        'Routes map paths to components; nested routes render via <Outlet>.',
        'Link/NavLink navigate client-side; plain <a> reloads the app.',
        'useParams reads dynamic segments (as strings); useNavigate redirects in code.',
        'A * route gives you a proper 404 page.',
      ],
      practice: {
        intro: 'Route your product app.',
        steps: [
          'Add routes: / (home), /products, /products/:id, and a 404.',
          'Build a Layout with NavLinks and an Outlet.',
          'On ProductDetail, read the id and fetch that product (JSONPlaceholder /posts/:id works too).',
          'Add a Back button using useNavigate(-1).',
        ],
      },
    },
  ],
  quiz: [
    {
      q: 'What actually causes a React component to re-render?',
      choices: [
        'Any variable inside it changing',
        'Calling its state setter (or a parent re-rendering with new props)',
        'Mutating an object it references',
        'The browser repainting',
      ],
      answer: 1,
      explain:
        'Renders are triggered by state setters and by parents re-rendering. Mutations React cannot see — same reference, no render.',
    },
    {
      q: 'Why must list items get a stable key (not the array index)?',
      choices: [
        'Keys make rendering faster in all cases',
        'React uses keys to match items across renders; shifting indexes attach state to the wrong rows',
        'Indexes are not allowed by the JSX compiler',
        'Keys are required for CSS styling',
      ],
      answer: 1,
      explain:
        'Keys are identity. When items reorder or are removed, index-keys point at different data, so DOM state (inputs, checkboxes) sticks to the wrong item.',
    },
    {
      q: 'A component fetches in useEffect with no dependency array and sets state with the result. What happens?',
      choices: [
        'It fetches once, correctly',
        'It never fetches',
        'It fetches in an infinite loop — every render re-runs the effect',
        'React throws a compile error',
      ],
      answer: 2,
      explain:
        'No deps array means “run after every render”. The effect sets state → re-render → effect runs again → forever. Pass [] to run once.',
    },
    {
      q: 'Which is the correct way to add an item to array state?',
      choices: [
        'items.push(newItem)',
        'setItems(items.push(newItem))',
        'setItems(prev => [...prev, newItem])',
        'items[items.length] = newItem; setItems(items)',
      ],
      answer: 2,
      explain:
        'State updates must produce a new array. push mutates (and returns a length, not an array); the spread-into-new-array via the functional setter is the safe pattern.',
    },
    {
      q: 'When is context + useReducer the right tool over plain useState?',
      choices: [
        'Always — it is strictly better',
        'For fast-changing local input values',
        'For app-wide state with many update types, needed by distant components',
        'Only when using Redux',
      ],
      answer: 2,
      explain:
        'Context removes prop drilling for shared state; useReducer organizes many update verbs. Local, simple state stays with useState.',
    },
  ],
}
