require('dotenv').config()
const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')
const path = require('path')
const fs = require('fs')
const http = require('http')
const { Server } = require('socket.io')
const errorMiddleware = require('./middleware/error.middleware')
const authMiddleware = require('./middleware/auth.middleware')

const app = express()


const server = http.createServer(app)
const io = new Server(server, {
  cors: { origin: 'http://localhost:5173', credentials: true }
})
app.set('io', io)
require('./socket/chat.socket')(io)

app.use(helmet())
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }))
app.use(express.json({ limit: '1mb' }))
app.use(cookieParser())

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { message: 'יותר מדי ניסיונות, נסה שוב בעוד 15 דקות' }
})

const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: { message: 'יותר מדי בקשות, נסה שוב בעוד 15 דקות' }
})

app.use('/api/', generalLimiter)
app.use('/api/auth', authLimiter)
app.get('/uploads/:folder/:filename', authMiddleware, (req, res) => {
  const uploadsDir = path.resolve(__dirname, 'uploads')
  const filePath = path.resolve(uploadsDir, req.params.folder, req.params.filename)
  if (!filePath.startsWith(uploadsDir + path.sep)) return res.status(403).json({ message: 'גישה אסורה' })
  if (!fs.existsSync(filePath)) return res.status(404).json({ message: 'קובץ לא נמצא' })
  res.sendFile(filePath)
})
app.use('/api/auth',      require('./routes/auth.routes'))
app.use('/api/wards',     require('./routes/wards/usingAFewTables.routes'))
app.use('/api/visits',    require('./routes/visit.routes'))
app.use('/api/users',     require('./routes/user.routes'))
app.use('/api/dashboard', require('./routes/dashboard.routes'))
app.use('/api/chat',      require('./routes/chat.routes'))
app.use('/api/roles',     require('./routes/role.routes'))

require('./services/visit.service').setIo(io)

app.use(errorMiddleware)

const PORT = process.env.PORT || 5000
server.listen(PORT, () => console.log(`Server running on port ${PORT}`))
