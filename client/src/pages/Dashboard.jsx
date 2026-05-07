import { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { getStats } from '../lib/db'

const GOLD = '#D4AF37'
const BLUE = '#3B82F6'

function ScoreCard({ label, value, accent }) {
  return (
    <div style={{ background: '#141414', border: `1px solid ${accent}33`, borderRadius: '12px', padding: '20px', flex: 1 }}>
      <div style={{ fontSize: '11px', color: accent, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>{label}</div>
      <div style={{ fontSize: '36px', fontWeight: 700, color: accent, letterSpacing: '-1px' }}>
        {value}<span style={{ fontSize: '18px' }}>%</span>
      </div>
    </div>
  )
}

function ProgressBar({ label, value, accent }) {
  return (
    <div style={{ marginBottom: '14px' }}>
      <div className="flex justify-between" style={{ marginBottom: '6px' }}>
        <span style={{ fontSize: '13px', color: '#aaa' }}>{label}</span>
        <span style={{ fontSize: '13px', color: accent, fontWeight: 600 }}>{value}%</span>
      </div>
      <div style={{ height: '6px', background: '#222', borderRadius: '3px', overflow: 'hidden' }}>
        <div style={{ width: `${value}%`, height: '100%', background: accent, borderRadius: '3px', transition: 'width 0.5s ease' }} />
      </div>
    </div>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '8px', padding: '10px 14px' }}>
      <p style={{ color: '#666', fontSize: '12px', marginBottom: '4px' }}>Day {label}</p>
      <p style={{ color: GOLD, fontSize: '14px', fontWeight: 700 }}>{payload[0].value}%</p>
    </div>
  )
}

export default function Dashboard() {
  const today = new Date().toISOString().split('T')[0]
  const [stats, setStats] = useState(null)

  useEffect(() => { setStats(getStats(today)) }, [today])

  const monthName = new Date().toLocaleString('en-US', { month: 'long' })

  if (!stats) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px', color: '#444' }}>Loading...</div>

  return (
    <div>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ color: '#e5e5e5', fontSize: '22px', fontWeight: 700, letterSpacing: '-0.5px' }}>Performance Dashboard</h1>
        <p style={{ color: '#555', fontSize: '13px', marginTop: '2px' }}>
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
        </p>
      </div>

      {stats.tomorrowWins && (stats.tomorrowWins.win1 || stats.tomorrowWins.win2 || stats.tomorrowWins.win3) && (
        <div style={{ background: '#1a1a2e', border: `1px solid ${BLUE}44`, borderRadius: '10px', padding: '16px 20px', marginBottom: '24px' }}>
          <div style={{ fontSize: '11px', color: BLUE, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>Your Wins for Today (set yesterday)</div>
          {[stats.tomorrowWins.win1, stats.tomorrowWins.win2, stats.tomorrowWins.win3].filter(Boolean).map((w, i) => (
            <div key={i} style={{ fontSize: '14px', color: '#aaa', display: 'flex', gap: '8px', marginBottom: '4px' }}>
              <span style={{ color: BLUE }}>→</span> {w}
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-4 mb-6" style={{ flexWrap: 'wrap' }}>
        <ScoreCard label="Today" value={stats.dailyScore} accent={GOLD} />
        <ScoreCard label="This Week" value={stats.weeklyScore} accent="#e5e5e5" />
        <ScoreCard label="This Month" value={stats.monthlyScore} accent={BLUE} />
      </div>

      <div className="flex gap-4 mb-6" style={{ flexWrap: 'wrap' }}>
        <div style={{ background: '#141414', border: '1px solid #2a2a2a', borderRadius: '12px', padding: '20px', flex: 1, minWidth: '180px' }}>
          <div style={{ fontSize: '11px', color: '#555', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>Streak</div>
          <div style={{ fontSize: '36px', fontWeight: 700, color: '#e5e5e5', letterSpacing: '-1px' }}>
            {stats.streak}<span style={{ fontSize: '14px', color: '#555', marginLeft: '6px' }}>days</span>
          </div>
          <div style={{ fontSize: '12px', color: '#444', marginTop: '4px' }}>consecutive active days</div>
        </div>
        <div style={{ background: '#141414', border: `1px solid ${GOLD}33`, borderRadius: '12px', padding: '20px', flex: 1, minWidth: '180px' }}>
          <div style={{ fontSize: '11px', color: GOLD, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>% Better Score</div>
          <div style={{ fontSize: '36px', fontWeight: 700, color: GOLD, letterSpacing: '-1px' }}>
            {stats.monthlyScore}<span style={{ fontSize: '18px' }}>%</span>
          </div>
          <div style={{ fontSize: '12px', color: '#444', marginTop: '4px' }}>monthly consistency</div>
        </div>
      </div>

      <div style={{ background: '#141414', border: '1px solid #222', borderRadius: '12px', padding: '24px', marginBottom: '20px' }}>
        <h3 style={{ color: '#888', fontSize: '13px', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '20px' }}>Category Breakdown (This Week)</h3>
        <ProgressBar label="Non-Negotiables" value={stats.nonNegScore} accent={GOLD} />
        <ProgressBar label="Growth & Development" value={stats.growthScore} accent={BLUE} />
      </div>

      <div style={{ background: '#141414', border: '1px solid #222', borderRadius: '12px', padding: '24px', marginBottom: '20px' }}>
        <h3 style={{ color: '#888', fontSize: '13px', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '20px' }}>{monthName} Trend</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={stats.trend} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e1e1e" />
            <XAxis dataKey="day" tick={{ fill: '#444', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fill: '#444', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="score" stroke={GOLD} strokeWidth={2} dot={false} activeDot={{ r: 4, fill: GOLD, stroke: '#0f0f0f', strokeWidth: 2 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div style={{ background: '#141414', border: '1px solid #222', borderRadius: '12px', padding: '24px' }}>
        <h3 style={{ color: '#888', fontSize: '13px', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '20px' }}>Habit Goals</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
          {[
            { name: 'Wake Up Early', weekTarget: 7, monthTarget: 30, category: 'non-negotiable' },
            { name: 'Morning Walk', weekTarget: 6, monthTarget: 26, category: 'non-negotiable' },
            { name: 'No Gaming', weekTarget: 7, monthTarget: 30, category: 'non-negotiable' },
            { name: 'Evening Reflection', weekTarget: 7, monthTarget: 30, category: 'non-negotiable' },
            { name: 'OLJ Applications', weekTarget: 5, monthTarget: 22, category: 'growth' },
            { name: 'Upwork Applications', weekTarget: 3, monthTarget: 13, category: 'growth' },
            { name: 'GHL Study', weekTarget: 5, monthTarget: 22, category: 'growth' },
          ].map(goal => {
            const accent = goal.category === 'non-negotiable' ? GOLD : BLUE
            return (
              <div key={goal.name} style={{ padding: '14px', background: '#1a1a1a', borderRadius: '8px', border: '1px solid #222' }}>
                <div style={{ fontSize: '13px', color: '#aaa', marginBottom: '10px' }}>{goal.name}</div>
                <div className="flex gap-3">
                  {[['Weekly', goal.weekTarget, stats.weeklyScore], ['Monthly', goal.monthTarget, stats.monthlyScore]].map(([period, target, score]) => (
                    <div key={period} style={{ flex: 1 }}>
                      <div style={{ fontSize: '11px', color: '#444', marginBottom: '4px' }}>{period} / {target}</div>
                      <div style={{ height: '3px', background: '#2a2a2a', borderRadius: '2px' }}>
                        <div style={{ width: `${Math.min(100, score)}%`, height: '100%', background: accent, borderRadius: '2px' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
