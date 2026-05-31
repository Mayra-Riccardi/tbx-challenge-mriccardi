const express = require('express')
const cors = require('cors')
const app = express()

const filesRoutes = require('./routes/files.routes')
const errorHandler = require('./middlewares/errorHandler')

app.use(express.json())
app.use(cors())

app.get('/', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/files', filesRoutes)
app.use(errorHandler)

module.exports = app
