const fs = require('fs')
const path = require('path')

const DB_PATH = path.join(__dirname, 'data.json')

const HABITS = [
  // Non-Negotiables
  { id: 1, name: 'Wake Up Early', category: 'non-negotiable', type: 'checkbox', sort_order: 1 },
  { id: 2, name: 'Morning Walk', category: 'non-negotiable', type: 'checkbox', sort_order: 2 },
  { id: 3, name: 'No Gaming / No Distractions', category: 'non-negotiable', type: 'checkbox', sort_order: 3 },
  { id: 4, name: 'Evening Reflection', category: 'non-negotiable', type: 'checkbox', sort_order: 4 },
  // Growth & Development - Job Hunt
  { id: 5, name: 'OLJ Applications', category: 'growth', type: 'number', sort_order: 5 },
  { id: 6, name: 'Upwork Applications', category: 'growth', type: 'number', sort_order: 6 },
  { id: 7, name: 'LinkedIn Activity', category: 'growth', type: 'checkbox', sort_order: 7 },
  { id: 8, name: 'Indeed Check', category: 'growth', type: 'checkbox', sort_order: 8 },
  // Growth & Development - Upskilling
  { id: 9, name: 'GHL Study', category: 'growth', type: 'time', sort_order: 9 },
  { id: 10, name: 'Claude Code YouTube', category: 'growth', type: 'checkbox', sort_order: 10 },
  { id: 11, name: 'GHL Trial Exploration', category: 'growth', type: 'checkbox', sort_order: 11 },
]

function loadDB() {
  if (!fs.existsSync(DB_PATH)) {
    const initial = { habits: HABITS, logs: [], wins: [] }
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2))
    return initial
  }
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'))
  } catch {
    const initial = { habits: HABITS, logs: [], wins: [] }
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2))
    return initial
  }
}

function saveDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2))
}

module.exports = { loadDB, saveDB, HABITS }
