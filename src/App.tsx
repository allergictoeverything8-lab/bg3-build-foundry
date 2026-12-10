import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import DashboardPage from './pages/DashboardPage'
import BuildsPage from './pages/BuildsPage'
import BuildDetailPage from './pages/BuildDetailPage'
import PartyPage from './pages/PartyPage'
import TiersPage from './pages/TiersPage'
import ResourcesPage from './pages/ResourcesPage'
import MethodologyPage from './pages/MethodologyPage'
import GimmicksPage from './pages/GimmicksPage'
import ScoutingPage from './pages/ScoutingPage'

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/builds" element={<BuildsPage />} />
          <Route path="/builds/:id" element={<BuildDetailPage />} />
          <Route path="/party" element={<PartyPage />} />
          <Route path="/tiers" element={<TiersPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/methodology" element={<MethodologyPage />} />
          <Route path="/gimmicks" element={<GimmicksPage />} />
          <Route path="/scouting" element={<ScoutingPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
