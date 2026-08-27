require('dotenv').config()

const express = require('express')
const confessionRoutes = require('./routes/confessionRoutes')

const app = express()

app.use(express.json())

app.use('/api/v1', confessionRoutes)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  // The port is configurable so the application can run in different environments.
  console.log(`running on ${PORT}`)
})

module.exports = app
