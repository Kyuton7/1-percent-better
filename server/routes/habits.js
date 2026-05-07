const express = require('express')
const router = express.Router()
const { loadDB, saveDB } = require('../db')

// GET /api/habits
router.get('/', (req, res) => {
  const db = loadDB()
  res.json(db.habits)
})

// GET /api/logs?week=2026-05-04
router.get('/logs', (req, res) => {
  const db = loadDB()
  const { week } = req.query
  if (!week) return res.status(400).json({ error: 'week param required (YYYY-MM-DD)' })

  const start = getMondayOf(week)
  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start)
    d.setDate(d.getDate() + i)
    return d.toISOString().split('T')[0]
  })

  const logs = db.logs.filter(l => dates.includes(l.date))
  res.json(logs)
})

// POST /api/logs
router.post('/logs', (req, res) => {
  const db = loadDB()
  const { habit_id, date, completed, value } = req.body

  const idx = db.logs.findIndex(l => l.habit_id === habit_id && l.date === date)
  if (idx >= 0) {
    db.logs[idx] = { ...db.logs[idx], completed, value: value ?? db.logs[idx].value }
  } else {
    db.logs.push({ habit_id, date, completed, value: value ?? 0 })
  }

  saveDB(db)
  res.json({ ok: true })
})

function getMondayOf(dateStr) {
  const d = new Date(dateStr)
  const day = d.getDay()
  const diff = day === 0 ? -6 : 1 - day
  d.setDate(d.getDate() + diff)
  return d.toISOString().split('T')[0]
}

module.exports = router
