import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Dashboard from './pages/Dashboard'
import Track from './pages/Track'
import Wins from './pages/Wins'
import Coach from './pages/Coach'

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', background: '#0f0f0f' }}>
        <Nav />
        <main className="max-w-6xl mx-auto px-3 py-4 sm:px-6 sm:py-8 pb-24 sm:pb-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/track" element={<Track />} />
            <Route path="/wins" element={<Wins />} />
            <Route path="/coach" element={<Coach />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
