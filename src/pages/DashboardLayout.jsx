import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { Home, FolderOpen, GitCompare, Building2, Settings, LogOut, Bell } from 'lucide-react'

const navItems = [
  { icon: Home, label: 'Dashboard', to: '/dashboard', end: true },
  { icon: FolderOpen, label: 'Dossiers locataires', to: '/dashboard/dossiers' },
  { icon: GitCompare, label: 'Comparaison EDL', to: '/dashboard/edl' },
  { icon: Building2, label: 'Mes biens', to: '/dashboard/biens' },
  { icon: Settings, label: 'Paramètres', to: '/dashboard/parametres' },
]

export default function DashboardLayout() {
  const navigate = useNavigate()

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#F9FAFB' }}>
      {/* SIDEBAR */}
      <aside style={{
        width: 240,
        backgroundColor: '#fff',
        borderRight: '1px solid #E5E7EB',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        top: 0,
        left: 0,
        height: '100vh',
        zIndex: 40,
      }}>
        {/* Logo */}
        <div style={{ padding: '24px 20px', borderBottom: '1px solid #F3F4F6' }}>
          <div
            style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
            onClick={() => navigate('/')}
          >
            <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #E8850C, #F59E0B)', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Home size={17} color="#fff" />
            </div>
            <span style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 18, color: '#1A1A2E', letterSpacing: '-0.3px' }}>
              Loca<span style={{ color: '#E8850C' }}>Gest</span>
            </span>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {navItems.map(({ icon: Icon, label, to, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 12px',
                borderRadius: 10,
                textDecoration: 'none',
                fontSize: 14,
                fontWeight: isActive ? 600 : 500,
                color: isActive ? '#E8850C' : '#6B7280',
                backgroundColor: isActive ? '#FFF4E6' : 'transparent',
                transition: 'all 0.15s',
              })}
            >
              {({ isActive }) => (
                <>
                  <Icon size={18} color={isActive ? '#E8850C' : '#9CA3AF'} />
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div style={{ padding: '16px 12px', borderTop: '1px solid #F3F4F6' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', marginBottom: 4 }}>
            <div style={{ width: 34, height: 34, background: '#FFF4E6', borderRadius: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, color: '#E8850C' }}>M</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#1A1A2E' }}>Marie Leclerc</div>
              <div style={{ fontSize: 11, color: '#9CA3AF' }}>Gestionnaire</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('/')}
            style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '10px 12px', background: 'none', border: 'none', cursor: 'pointer', borderRadius: 10, fontSize: 14, color: '#9CA3AF', fontWeight: 500 }}
          >
            <LogOut size={16} />
            Retour accueil
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div style={{ marginLeft: 240, flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Top bar */}
        <header style={{ backgroundColor: '#fff', borderBottom: '1px solid #E5E7EB', padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 12, position: 'sticky', top: 0, zIndex: 30 }}>
          <button
            type="button"
            onClick={() => {}}
            aria-label="Notifications"
            style={{ position: 'relative', background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 10, width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
          >
            <Bell size={18} color="#6B7280" />
            <div style={{ position: 'absolute', top: 8, right: 8, width: 8, height: 8, background: '#E8850C', borderRadius: 50, border: '2px solid #fff' }} />
          </button>
          <div style={{ height: 32, width: 1, background: '#E5E7EB' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 34, height: 34, background: '#FFF4E6', borderRadius: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, color: '#E8850C' }}>M</div>
            <span style={{ fontSize: 14, fontWeight: 500, color: '#374151' }}>Marie Leclerc</span>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, padding: '32px' }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
