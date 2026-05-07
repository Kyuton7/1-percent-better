import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/track', label: 'Track' },
  { to: '/wins', label: 'Wins' },
  { to: '/coach', label: 'Coach' },
]

export default function Nav() {
  return (
    <nav style={{ background: '#141414', borderBottom: '1px solid #222' }} className="sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          <span style={{ color: '#D4AF37', fontSize: '18px', fontWeight: 700, letterSpacing: '-0.5px' }}>
            1% Better
          </span>
          <span style={{ color: '#555', fontSize: '12px', marginTop: '2px' }}>Tracker</span>
        </div>
        <div className="flex gap-1">
          {links.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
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
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}
