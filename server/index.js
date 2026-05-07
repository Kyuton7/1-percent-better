const express = require('express')
const cors = require('cors')
const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/habits', require('./routes/habits'))
app.use('/api/wins', require('./routes/wins'))
app.use('/api/stats', require('./routes/stats'))

const PORT = 3001
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
