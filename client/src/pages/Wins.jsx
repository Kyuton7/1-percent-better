import { useState, useEffect } from 'react'
import { getWins, upsertWins } from '../lib/db'

const GOLD = '#D4AF37'

export default function Wins() {
  const today = new Date().toISOString().split('T')[0]
  const [date, setDate] = useState(today)
  const [form, setForm] = useState({ today_win1: '', today_win2: '', today_win3: '', tomorrow_win1: '', tomorrow_win2: '', tomorrow_win3: '' })
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const data = getWins(date)
    setForm({
      today_win1: data.today_win1 || '',
      today_win2: data.today_win2 || '',
      today_win3: data.today_win3 || '',
      tomorrow_win1: data.tomorrow_win1 || '',
      tomorrow_win2: data.tomorrow_win2 || '',
      tomorrow_win3: data.tomorrow_win3 || '',
    })
  }, [date])

  function handleSave() {
    upsertWins({ date, ...form })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const baseInput = {
    width: '100%', background: '#1a1a1a', border: '1px solid #2a2a2a',
    borderRadius: '8px', padding: '12px 14px', color: '#e5e5e5',
    fontSize: '14px', outline: 'none', transition: 'border-color 0.15s',
    fontFamily: 'inherit', resize: 'vertical',
  }

  function WinInput({ label, field, accent }) {
    return (
      <div style={{ marginBottom: '12px' }}>
        <label style={{ fontSize: '12px', color: '#555', display: 'block', marginBottom: '6px' }}>{label}</label>
        <textarea
          rows={2} value={form[field]}
          onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
          placeholder="Write your win here..."
          style={baseInput}
          onFocus={e => e.target.style.borderColor = accent}
          onBlur={e => e.target.style.borderColor = '#2a2a2a'}
        />
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '680px' }}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h1 style={{ color: '#e5e5e5', fontSize: '22px', fontWeight: 700, letterSpacing: '-0.5px' }}>Daily Wins</h1>
          <p style={{ color: '#555', fontSize: '13px', marginTop: '2px' }}>Reflect on your day. Build momentum.</p>
        </div>
        <input
          type="date" value={date} onChange={e => setDate(e.target.value)}
          style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '6px', color: '#888', padding: '6px 10px', fontSize: '13px', outline: 'none' }}
        />
      </div>

      <div style={{ background: '#141414', border: `1px solid ${GOLD}33`, borderRadius: '12px', padding: '24px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
          <div style={{ width: '3px', height: '20px', background: GOLD, borderRadius: '2px' }} />
          <h2 style={{ color: GOLD, fontSize: '15px', fontWeight: 700 }}>3 Wins of Today</h2>
        </div>
        <WinInput label="Win #1" field="today_win1" accent={GOLD} />
        <WinInput label="Win #2" field="today_win2" accent={GOLD} />
        <WinInput label="Win #3" field="today_win3" accent={GOLD} />
      </div>

      <div style={{ background: '#141414', border: '1px solid #3B82F633', borderRadius: '12px', padding: '24px', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <div style={{ width: '3px', height: '20px', background: '#3B82F6', borderRadius: '2px' }} />
          <h2 style={{ color: '#3B82F6', fontSize: '15px', fontWeight: 700 }}>3 Wins for Tomorrow</h2>
        </div>
        <p style={{ fontSize: '12px', color: '#444', marginBottom: '16px' }}>Tomorrow's wins will appear on your dashboard as a reminder.</p>
        <WinInput label="Win #1" field="tomorrow_win1" accent="#3B82F6" />
        <WinInput label="Win #2" field="tomorrow_win2" accent="#3B82F6" />
        <WinInput label="Win #3" field="tomorrow_win3" accent="#3B82F6" />
      </div>

      <button
        onClick={handleSave}
        style={{
          background: saved ? '#1a2e1a' : '#1a1a1a',
          border: saved ? '1px solid #22c55e55' : `1px solid ${GOLD}55`,
          borderRadius: '8px', padding: '12px 28px',
          color: saved ? '#22c55e' : GOLD, fontSize: '14px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
        }}
      >
        {saved ? '✓ Saved' : 'Save Wins'}
      </button>
    </div>
  )
}
