const GOLD = '#D4AF37'

const quotes = [
  "You uninstalled the game. Now install the discipline.",
  "200 hours in ML was practice for 200 hours in the grind.",
  "Every morning walk is a rep. Every application is a rep. Stack them.",
  "The version of you that wins OLJ already woke up early today.",
  "1% better every day = 37x better in a year. The math doesn't lie.",
  "Job hunt + upskill + discipline. That's the entire formula.",
]

const todayQuote = quotes[new Date().getDay() % quotes.length]

export default function Coach() {
  return (
    <div style={{ maxWidth: '600px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ color: '#e5e5e5', fontSize: '22px', fontWeight: 700, letterSpacing: '-0.5px' }}>
          Coach
        </h1>
        <p style={{ color: '#555', fontSize: '13px', marginTop: '2px' }}>Your personal accountability corner.</p>
      </div>

      {/* Daily Quote */}
      <div style={{ background: '#141414', border: `1px solid ${GOLD}44`, borderRadius: '12px', padding: '28px', marginBottom: '24px' }}>
        <div style={{ fontSize: '11px', color: GOLD, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '14px' }}>
          Today's Mindset
        </div>
        <p style={{ fontSize: '18px', color: '#e5e5e5', lineHeight: '1.6', fontStyle: 'italic', letterSpacing: '-0.3px' }}>
          "{todayQuote}"
        </p>
      </div>

      {/* Focus Areas */}
      <div style={{ background: '#141414', border: '1px solid #222', borderRadius: '12px', padding: '24px', marginBottom: '24px' }}>
        <div style={{ fontSize: '11px', color: '#555', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '16px' }}>
          Current Focus
        </div>
        {[
          { icon: '💼', label: 'Job Hunt', detail: 'OLJ · Upwork · LinkedIn · Indeed — apply daily' },
          { icon: '📚', label: 'GHL Mastery', detail: 'Trial plan exploration + YouTube deep dives' },
          { icon: '⚡', label: 'Claude Code', detail: '1 YouTube video per day — build your toolkit' },
          { icon: '🌅', label: 'Morning Routine', detail: 'Wake early + walk = the foundation of everything' },
        ].map(item => (
          <div key={item.label} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', padding: '12px 0', borderBottom: '1px solid #1e1e1e' }}>
            <span style={{ fontSize: '20px', marginTop: '1px' }}>{item.icon}</span>
            <div>
              <div style={{ color: '#e5e5e5', fontSize: '14px', fontWeight: 600, marginBottom: '3px' }}>{item.label}</div>
              <div style={{ color: '#555', fontSize: '13px' }}>{item.detail}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Coming Soon */}
      <div style={{ background: '#111', border: '1px dashed #2a2a2a', borderRadius: '12px', padding: '28px', textAlign: 'center' }}>
        <div style={{ fontSize: '24px', marginBottom: '10px' }}>🚧</div>
        <div style={{ color: '#444', fontSize: '14px' }}>
          AI coaching, habit recommendations, and weekly reviews — coming soon.
        </div>
      </div>
    </div>
  )
}
