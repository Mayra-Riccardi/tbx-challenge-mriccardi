const express = require('express')
const app = express()

const filesRoutes = require('./routes/files.routes')

app.use(express.json())

app.get('/', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/files', filesRoutes)

module.exports = app
