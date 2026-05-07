export const HABITS = [
  { id: 1, name: 'Wake Up Early', category: 'non-negotiable', type: 'checkbox', sort_order: 1 },
  { id: 2, name: 'Morning Walk', category: 'non-negotiable', type: 'checkbox', sort_order: 2 },
  { id: 3, name: 'No Gaming / No Distractions', category: 'non-negotiable', type: 'checkbox', sort_order: 3 },
  { id: 4, name: 'Evening Reflection', category: 'non-negotiable', type: 'checkbox', sort_order: 4 },
  { id: 5, name: 'OLJ Applications', category: 'growth', type: 'number', sort_order: 5 },
  { id: 6, name: 'Upwork Applications', category: 'growth', type: 'number', sort_order: 6 },
  { id: 7, name: 'LinkedIn Activity', category: 'growth', type: 'checkbox', sort_order: 7 },
  { id: 8, name: 'Indeed Check', category: 'growth', type: 'checkbox', sort_order: 8 },
  { id: 9, name: 'GHL Study', category: 'growth', type: 'time', sort_order: 9 },
  { id: 10, name: 'Claude Code YouTube', category: 'growth', type: 'checkbox', sort_order: 10 },
  { id: 11, name: 'GHL Trial Exploration', category: 'growth', type: 'checkbox', sort_order: 11 },
]

const KEY = '1percent_db'

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { logs: [], wins: [] }
    return JSON.parse(raw)
  } catch {
    return { logs: [], wins: [] }
  }
}

function save(data) {
  localStorage.setItem(KEY, JSON.stringify(data))
}

export function getLogs(weekStart) {
  const db = load()
  const dates = getWeekDates(weekStart)
  return db.logs.filter(l => dates.includes(l.date))
}

export function upsertLog(habit_id, date, completed, value) {
  const db = load()
  const idx = db.logs.findIndex(l => l.habit_id === habit_id && l.date === date)
  if (idx >= 0) {
    db.logs[idx] = { habit_id, date, completed, value: value ?? db.logs[idx].value }
  } else {
    db.logs.push({ habit_id, date, completed, value: value ?? 0 })
  }
  save(db)
}

export function getWins(date) {
  const db = load()
  return db.wins.find(w => w.date === date) || {
    date, today_win1: '', today_win2: '', today_win3: '',
    tomorrow_win1: '', tomorrow_win2: '', tomorrow_win3: '',
  }
}

export function upsertWins(entry) {
  const db = load()
  const idx = db.wins.findIndex(w => w.date === entry.date)
  if (idx >= 0) db.wins[idx] = entry
  else db.wins.push(entry)
  save(db)
}

export function getStats(today) {
  const db = load()
  const logs = db.logs

  function isDone(habit, log) {
    if (!log) return false
    if (habit.type === 'checkbox') return log.completed === true || log.completed === 1
    return (log.value || 0) > 0
  }

  function scoreForDate(d) {
    const dayLogs = logs.filter(l => l.date === d)
    const done = HABITS.filter(h => isDone(h, dayLogs.find(l => l.habit_id === h.id))).length
    return HABITS.length > 0 ? (done / HABITS.length) * 100 : 0
  }

  const weekDates = getWeekDates(getMondayOf(today))
  const monthDates = getMonthDates(today)

  const dailyScore = Math.round(scoreForDate(today))
  const weeklyScore = Math.round(weekDates.reduce((a, d) => a + scoreForDate(d), 0) / 7)
  const monthlyScore = Math.round(monthDates.reduce((a, d) => a + scoreForDate(d), 0) / monthDates.length)

  // Streak
  let streak = 0
  const d = new Date(today)
  while (true) {
    const dateStr = d.toISOString().split('T')[0]
    if (scoreForDate(dateStr) > 0) { streak++; d.setDate(d.getDate() - 1) }
    else break
    if (streak > 365) break
  }

  function categoryScore(category, dates) {
    const catHabits = HABITS.filter(h => h.category === category)
    const total = catHabits.length * dates.length
    if (total === 0) return 0
    const done = dates.reduce((acc, date) => {
      const dayLogs = logs.filter(l => l.date === date)
      return acc + catHabits.filter(h => isDone(h, dayLogs.find(l => l.habit_id === h.id))).length
    }, 0)
    return Math.round((done / total) * 100)
  }

  const trend = monthDates.map(d => ({
    date: d,
    day: parseInt(d.split('-')[2]),
    score: Math.round(scoreForDate(d))
  }))

  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)
  const yd = yesterday.toISOString().split('T')[0]
  const yw = db.wins.find(w => w.date === yd)

  return {
    dailyScore,
    weeklyScore,
    monthlyScore,
    streak,
    nonNegScore: categoryScore('non-negotiable', weekDates),
    growthScore: categoryScore('growth', weekDates),
    trend,
    tomorrowWins: yw ? { win1: yw.tomorrow_win1, win2: yw.tomorrow_win2, win3: yw.tomorrow_win3 } : null,
  }
}

export function getMondayOf(dateStr) {
  const d = new Date(dateStr)
  d.setHours(12)
  const day = d.getDay()
  const diff = day === 0 ? -6 : 1 - day
  d.setDate(d.getDate() + diff)
  return d.toISOString().split('T')[0]
}

export function getWeekDates(monday) {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday)
    d.setHours(12)
    d.setDate(d.getDate() + i)
    return d.toISOString().split('T')[0]
  })
}

function getMonthDates(dateStr) {
  const dt = new Date(dateStr)
  const year = dt.getFullYear()
  const month = dt.getMonth()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  return Array.from({ length: daysInMonth }, (_, i) => {
    const d = new Date(year, month, i + 1)
    return d.toISOString().split('T')[0]
  })
}
