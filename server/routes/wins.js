const express = require('express')
const router = express.Router()
const { loadDB, saveDB } = require('../db')

// GET /api/wins?date=2026-05-07
router.get('/', (req, res) => {
  const db = loadDB()
  const { date } = req.query
  if (!date) return res.status(400).json({ error: 'date param required' })
  const entry = db.wins.find(w => w.date === date) || { date, today_win1: '', today_win2: '', today_win3: '', tomorrow_win1: '', tomorrow_win2: '', tomorrow_win3: '' }
  res.json(entry)
})

// POST /api/wins
router.post('/', (req, res) => {
  const db = loadDB()
  const { date, today_win1, today_win2, today_win3, tomorrow_win1, tomorrow_win2, tomorrow_win3 } = req.body
  const idx = db.wins.findIndex(w => w.date === date)
  const entry = { date, today_win1, today_win2, today_win3, tomorrow_win1, tomorrow_win2, tomorrow_win3 }
  if (idx >= 0) {
    db.wins[idx] = entry
  } else {
    db.wins.push(entry)
  }
  saveDB(db)
  res.json({ ok: true })
})

module.exports = router
