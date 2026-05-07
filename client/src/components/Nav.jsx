import { NavLink } from 'react-router-dom'

const GOLD = '#D4AF37'

const tabs = [
  {
    to: '/', label: 'Dashboard',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="2" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="11" y="2" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="2" y="11" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5"/>
        <rect x="11" y="11" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    to: '/track', label: 'Track',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="4" width="16" height="2" rx="1" fill="currentColor"/>
        <rect x="2" y="9" width="16" height="2" rx="1" fill="currentColor"/>
        <rect x="2" y="14" width="16" height="2" rx="1" fill="currentColor"/>
      </svg>
    ),
  },
  {
    to: '/wins', label: 'Wins',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2l2 5h5l-4 3 1.5 5L10 12l-4.5 3L7 10 3 7h5L10 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    to: '/coach', label: 'Coach',
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M3 18c0-3 3.1-5.5 7-5.5s7 2.5 7 5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
]

export default function Nav() {
  return (
    <>
      <nav style={{ background: '#141414', borderBottom: '1px solid #222' }} className="sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14 sm:h-16">
          <div className="flex items-center gap-2">
            <span style={{ color: GOLD, fontSize: '18px', fontWeight: 700, letterSpacing: '-0.5px' }}>
              1% Better
            </span>
            <span style={{ color: '#555', fontSize: '12px', marginTop: '2px' }}>Tracker</span>
          </div>
          <div className="hidden sm:flex gap-1">
            {tabs.map(tab => (
              <NavLink
                key={tab.to}
                to={tab.to}
                end={tab.to === '/'}
                style={({ isActive }) => ({
                  padding: '6px 16px',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: 500,
                  textDecoration: 'none',
                  transition: 'all 0.15s',
                  background: isActive ? '#1e1e1e' : 'transparent',
                  color: isActive ? '#e5e5e5' : '#777',
                  border: isActive ? '1px solid #2a2a2a' : '1px solid transparent',
                })}
              >
                {tab.label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      <div className="fixed bottom-0 left-0 right-0 z-50 sm:hidden" style={{ background: '#141414', borderTop: '1px solid #222' }}>
        <div className="flex">
          {tabs.map(tab => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.to === '/'}
              className="flex-1"
              style={({ isActive }) => ({
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '10px 0 14px',
                textDecoration: 'none',
                color: isActive ? GOLD : '#555',
                transition: 'color 0.15s',
              })}
            >
              {tab.icon}
              <span style={{ fontSize: '10px', marginTop: '4px', fontWeight: 500 }}>{tab.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </>
  )
}
