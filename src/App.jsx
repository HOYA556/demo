import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import TabBar from './components/TabBar.jsx'
import DemoMenu from './components/DemoMenu.jsx'
import Toast from './components/Toast.jsx'
import Welcome from './screens/Welcome.jsx'
import Dashboard from './screens/Dashboard.jsx'
import Benchmark from './screens/Benchmark.jsx'
import Alerts from './screens/Alerts.jsx'
import Planner from './screens/Planner.jsx'
import Split from './screens/Split.jsx'
import Plans from './screens/Plans.jsx'

export default function App() {
  const location = useLocation()
  const isWelcome = location.pathname === '/'

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="app-shell">
      <div className={`phone ${isWelcome ? 'phone--welcome' : ''}`}>
        <main key={location.pathname} className="screen">
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/benchmark" element={<Benchmark />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/split" element={<Split />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        {!isWelcome && <TabBar />}
        <DemoMenu />
        <Toast />
      </div>
    </div>
  )
}
