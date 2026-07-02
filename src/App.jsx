import { useEffect, useState } from 'react'
import { useHashRoute } from './hooks/useHashRoute.js'
import { Sidebar } from './components/Sidebar.jsx'
import { Topbar } from './components/Topbar.jsx'
import { SearchModal } from './components/SearchModal.jsx'
import { HomePage } from './pages/HomePage.jsx'
import { ModulePage } from './pages/ModulePage.jsx'
import { LessonPage } from './pages/LessonPage.jsx'
import { ResourcesPage } from './pages/ResourcesPage.jsx'
import { NotFound } from './pages/NotFound.jsx'

function Router({ route }) {
  const [section, seg1, seg2, seg3] = route.segments

  if (route.segments.length === 0) return <HomePage />
  if (section === 'resources') return <ResourcesPage />
  if (section === 'module' && seg1) {
    if (seg2 === 'lesson' && seg3) return <LessonPage moduleId={seg1} lessonId={seg3} />
    if (seg2 === 'quiz') return <ModulePage moduleId={seg1} showQuiz />
    if (!seg2) return <ModulePage moduleId={seg1} />
  }
  return <NotFound />
}

export default function App() {
  const route = useHashRoute()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  // global shortcuts: ⌘K / Ctrl+K and "/" open search
  useEffect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((open) => !open)
      } else if (e.key === '/' && !searchOpen) {
        const tag = document.activeElement?.tagName
        if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
          e.preventDefault()
          setSearchOpen(true)
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [searchOpen])

  // close the mobile drawer on navigation
  useEffect(() => {
    setSidebarOpen(false)
  }, [route.raw])

  return (
    <div className="shell">
      <Sidebar
        open={sidebarOpen}
        route={route}
        onClose={() => setSidebarOpen(false)}
        onOpenSearch={() => {
          setSidebarOpen(false)
          setSearchOpen(true)
        }}
      />
      <div className="main">
        <Topbar route={route} onOpenSidebar={() => setSidebarOpen(true)} />
        <Router route={route} />
      </div>
      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
    </div>
  )
}
