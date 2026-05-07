const express = require('express')
const router = express.Router()
const { loadDB } = require('../db')

// GET /api/stats?date=2026-05-07
router.get('/', (req, res) => {
  const db = loadDB()
  const { date } = req.query
  const today = date || new Date().toISOString().split('T')[0]

  const habits = db.habits
  const logs = db.logs

  function scoreForDate(d) {
    const dayLogs = logs.filter(l => l.date === d)
    const completed = habits.filter(h => {
      const log = dayLogs.find(l => l.habit_id === h.id)
      if (!log) return false
      if (h.type === 'checkbox') return log.completed === true || log.completed === 1
      return (log.value || 0) > 0
    })
    return habits.length > 0 ? (completed.length / habits.length) * 100 : 0
  }

  function getWeekDates(d) {
    const date = new Date(d)
    const day = date.getDay()
    const diff = day === 0 ? -6 : 1 - day
    const monday = new Date(date)
    monday.setDate(date.getDate() + diff)
    return Array.from({ length: 7 }, (_, i) => {
      const dd = new Date(monday)
      dd.setDate(monday.getDate() + i)
      return dd.toISOString().split('T')[0]
    })
  }

  function getMonthDates(d) {
    const dt = new Date(d)
    const year = dt.getFullYear()
    const month = dt.getMonth()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    return Array.from({ length: daysInMonth }, (_, i) => {
      const dd = new Date(year, month, i + 1)
      return dd.toISOString().split('T')[0]
    })
  }

  const dailyScore = scoreForDate(today)

  const weekDates = getWeekDates(today)
  const weekScores = weekDates.map(d => scoreForDate(d))
  const weeklyScore = weekScores.reduce((a, b) => a + b, 0) / 7

  const monthDates = getMonthDates(today)
  const monthScores = monthDates.map(d => scoreForDate(d))
  const monthlyScore = monthScores.reduce((a, b) => a + b, 0) / monthDates.length

  // Streak: consecutive days with score > 0 going back from today
  let streak = 0
  const allDates = [...new Set(logs.map(l => l.date))].sort().reverse()
  for (const d of allDates) {
    if (new Date(d) > new Date(today)) continue
    if (scoreForDate(d) > 0) {
      streak++
    } else {
      break
    }
  }

  // Category scores
  const nonNegHabits = habits.filter(h => h.category === 'non-negotiable')
  const growthHabits = habits.filter(h => h.category === 'growth')

  function categoryScore(habitList, dates) {
    const total = habitList.length * dates.length
    if (total === 0) return 0
    const done = dates.reduce((acc, d) => {
      const dayLogs = logs.filter(l => l.date === d)
      return acc + habitList.filter(h => {
        const log = dayLogs.find(l => l.habit_id === h.id)
        if (!log) return false
        if (h.type === 'checkbox') return log.completed === true || log.completed === 1
        return (log.value || 0) > 0
      }).length
    }, 0)
    return (done / total) * 100
  }

  const nonNegScore = categoryScore(nonNegHabits, weekDates)
  const growthScore = categoryScore(growthHabits, weekDates)

  // Trend: daily scores for the current month
  const trend = monthDates.map(d => ({
    date: d,
    day: parseInt(d.split('-')[2]),
    score: Math.round(scoreForDate(d))
  }))

  // Tomorrow's wins reminder
  const yesterdayDate = new Date(today)
  yesterdayDate.setDate(yesterdayDate.getDate() - 1)
  const yesterday = yesterdayDate.toISOString().split('T')[0]
  const tomorrowWins = db.wins.find(w => w.date === yesterday)

  res.json({
    dailyScore: Math.round(dailyScore),
    weeklyScore: Math.round(weeklyScore),
    monthlyScore: Math.round(monthlyScore),
    streak,
    nonNegScore: Math.round(nonNegScore),
    growthScore: Math.round(growthScore),
    trend,
    tomorrowWins: tomorrowWins ? {
      win1: tomorrowWins.tomorrow_win1,
      win2: tomorrowWins.tomorrow_win2,
      win3: tomorrowWins.tomorrow_win3,
    } : null
  })
})

module.exports = router
