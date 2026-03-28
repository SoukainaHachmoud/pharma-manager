import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import MedicamentsPage from './pages/MedicamentsPage';
import VentesPage from './pages/VentesPage';
import './index.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', background: '#f4f6f9' }}>
        <nav style={{
          background: '#fff',
          borderBottom: '1px solid #e8ecf0',
          padding: '0 32px',
          display: 'flex',
          alignItems: 'center',
          height: 60,
          gap: 8,
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginRight: 32 }}>
            <i className="fas fa-capsules" style={{ fontSize: 22, color: '#1a6fb3' }}></i>
            <span style={{ fontWeight: 700, fontSize: 17, color: '#1a2f45' }}>PharmaManager</span>
          </div>
          {[
            { to: '/', label: 'Dashboard', icon: 'fas fa-chart-line', end: true },
            { to: '/medicaments', label: 'Médicaments', icon: 'fas fa-capsules' },
            { to: '/ventes', label: 'Ventes', icon: 'fas fa-receipt' },
          ].map(({ to, label, icon, end }) => (
            <NavLink key={to} to={to} end={end} style={({ isActive }) => ({
              padding: '6px 16px',
              borderRadius: 8,
              textDecoration: 'none',
              fontSize: 14,
              fontWeight: 500,
              color: isActive ? '#1a6fb3' : '#4a5568',
              background: isActive ? '#e8f1fb' : 'transparent',
              transition: 'all 0.15s',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            })}>
              <i className={icon} style={{ fontSize: 14 }}></i>
              {label}
            </NavLink>
          ))}
        </nav>
        <main style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px' }}>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/medicaments" element={<MedicamentsPage />} />
            <Route path="/ventes" element={<VentesPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}