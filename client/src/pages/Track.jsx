import { useState, useEffect, useCallback } from 'react'
import { HABITS, getLogs, upsertLog, getMondayOf, getWeekDates } from '../lib/db'

const GOLD = '#D4AF37'
const BLUE = '#3B82F6'
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function Track() {
  const today = new Date().toISOString().split('T')[0]
  const [weekStart, setWeekStart] = useState(() => getMondayOf(today))
  const [logs, setLogs] = useState([])
  const [editingCell, setEditingCell] = useState(null)
  const [inputValue, setInputValue] = useState('')

  const weekDates = getWeekDates(weekStart)

  const refresh = useCallback(() => {
    setLogs(getLogs(weekStart))
  }, [weekStart])

  useEffect(() => { refresh() }, [refresh])

  function getLog(habitId, date) {
    return logs.find(l => l.habit_id === habitId && l.date === date)
  }

  function toggleCheckbox(habitId, date) {
    const log = getLog(habitId, date)
    const completed = !(log?.completed)
    upsertLog(habitId, date, completed, 0)
    refresh()
  }

  function saveValue(habitId, date, value) {
    const numVal = parseInt(value) || 0
    upsertLog(habitId, date, numVal > 0, numVal)
    setEditingCell(null)
    refresh()
  }

  function dayCompletion(date) {
    const done = HABITS.filter(h => {
      const log = getLog(h.id, date)
      if (!log) return false
      return h.type === 'checkbox' ? log.completed : (log.value || 0) > 0
    }).length
    return Math.round((done / HABITS.length) * 100)
  }

  function categoryScore(category) {
    const catHabits = HABITS.filter(h => h.category === category)
    if (!catHabits.length) return { pct: 0, done: 0, total: 0 }
    const total = catHabits.length * 7
    const done = weekDates.reduce((acc, date) =>
      acc + catHabits.filter(h => {
        const log = getLog(h.id, date)
        if (!log) return false
        return h.type === 'checkbox' ? log.completed : (log.value || 0) > 0
      }).length, 0)
    return { pct: Math.round((done / total) * 100), done, total }
  }

  const nonNeg = HABITS.filter(h => h.category === 'non-negotiable')
  const growth = HABITS.filter(h => h.category === 'growth')
  const nnScore = categoryScore('non-negotiable')
  const grScore = categoryScore('growth')

  function prevWeek() {
    const d = new Date(weekStart); d.setDate(d.getDate() - 7)
    setWeekStart(d.toISOString().split('T')[0])
  }
  function nextWeek() {
    const d = new Date(weekStart); d.setDate(d.getDate() + 7)
    setWeekStart(d.toISOString().split('T')[0])
  }
  function formatWeekLabel() {
    const s = new Date(weekStart), e = new Date(weekDates[6])
    return `${s.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${e.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`
  }

  function cellStyle(habit, date) {
    const log = getLog(habit.id, date)
    const done = habit.type === 'checkbox' ? log?.completed : (log?.value || 0) > 0
    const color = habit.category === 'non-negotiable' ? GOLD : BLUE
    return {
      background: done ? `${color}22` : '#1a1a1a',
      border: done ? `1px solid ${color}55` : '1px solid #2a2a2a',
      borderRadius: '6px', cursor: 'pointer', transition: 'all 0.15s',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      minHeight: '40px',
    }
  }

  function renderCell(habit, date) {
    const log = getLog(habit.id, date)
    const isEditing = editingCell?.habitId === habit.id && editingCell?.date === date
    const accent = habit.category === 'non-negotiable' ? GOLD : BLUE

    return (
      <td key={date} style={{ padding: '3px 4px' }}>
        <div
          style={cellStyle(habit, date)}
          onClick={() => {
            if (habit.type === 'checkbox') { toggleCheckbox(habit.id, date) }
            else { setEditingCell({ habitId: habit.id, date }); setInputValue(String(log?.value || '')) }
          }}
        >
          {isEditing ? (
            <input
              autoFocus type="number" value={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onBlur={() => saveValue(habit.id, date, inputValue)}
              onKeyDown={e => { if (e.key === 'Enter') saveValue(habit.id, date, inputValue); if (e.key === 'Escape') setEditingCell(null) }}
              style={{ width: '50px', background: 'transparent', border: 'none', color: accent, textAlign: 'center', fontSize: '13px', outline: 'none' }}
              onClick={e => e.stopPropagation()}
            />
          ) : habit.type === 'checkbox' ? (
            log?.completed ? (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7L5.5 10.5L12 3.5" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            ) : null
          ) : (
            <span style={{ fontSize: '12px', color: (log?.value || 0) > 0 ? accent : '#444' }}>
              {(log?.value || 0) > 0 ? (habit.type === 'time' ? `${log.value}m` : log.value) : '+'}
            </span>
          )}
        </div>
      </td>
    )
  }

  function renderGroup(habits, label, accent) {
    return (
      <>
        <tr>
          <td colSpan={8} style={{ padding: '12px 12px 6px', fontSize: '11px', fontWeight: 700, color: accent, letterSpacing: '1px', textTransform: 'uppercase' }}>
            {label}
          </td>
        </tr>
        {habits.map(habit => (
          <tr key={habit.id}>
            <td style={{ padding: '3px 12px', fontSize: '12px', color: '#aaa', whiteSpace: 'nowrap', maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis' }}>{habit.name}</td>
            {weekDates.map(date => renderCell(habit, date))}
          </tr>
        ))}
      </>
    )
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-2 mb-6">
        <div>
          <h1 style={{ color: '#e5e5e5', fontSize: '22px', fontWeight: 700, letterSpacing: '-0.5px' }}>Weekly Tracker</h1>
          <p style={{ color: '#555', fontSize: '13px', marginTop: '2px' }}>{formatWeekLabel()}</p>
        </div>
        <div className="flex gap-2">
          {[['← Prev', prevWeek], ['Today', () => setWeekStart(getMondayOf(today))], ['Next →', nextWeek]].map(([label, fn]) => (
            <button key={label} onClick={fn} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', color: '#888', borderRadius: '6px', padding: '6px 14px', cursor: 'pointer', fontSize: '13px' }}>
              {label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '8px 12px', color: '#555', fontSize: '12px', fontWeight: 500, width: '150px', minWidth: '120px' }}>Habit</th>
              {weekDates.map((date, i) => {
                const pct = dayCompletion(date)
                const isToday = date === today
                return (
                  <th key={date} style={{ padding: '8px 4px', textAlign: 'center', minWidth: '58px' }}>
                    <div style={{ color: isToday ? '#e5e5e5' : '#555', fontSize: '12px', fontWeight: isToday ? 700 : 500 }}>{DAYS[i]}</div>
                    <div style={{ fontSize: '11px', color: pct === 100 ? GOLD : pct > 0 ? BLUE : '#333', marginTop: '2px' }}>{pct}%</div>
                    {isToday && <div style={{ width: '4px', height: '4px', background: GOLD, borderRadius: '50%', margin: '3px auto 0' }} />}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {renderGroup(nonNeg, 'Non-Negotiables', GOLD)}
            {renderGroup(growth, 'Growth & Development', BLUE)}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-8" style={{ maxWidth: '600px' }}>
        {[
          { label: 'Non-Negotiables', score: nnScore, accent: GOLD },
          { label: 'Growth & Dev', score: grScore, accent: BLUE },
        ].map(({ label, score, accent }) => (
          <div key={label} style={{ background: '#141414', border: `1px solid ${accent}33`, borderRadius: '10px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: accent, fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>{label}</div>
            <div style={{ fontSize: '28px', fontWeight: 700, color: accent }}>{score.pct}%</div>
            <div style={{ fontSize: '12px', color: '#555', marginTop: '4px' }}>{score.done} / {score.total} this week</div>
            <div style={{ marginTop: '10px', height: '4px', background: '#222', borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{ width: `${score.pct}%`, height: '100%', background: accent, borderRadius: '2px', transition: 'width 0.4s' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
