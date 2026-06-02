require('dotenv').config()
const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const path = require('path')
const errorMiddleware = require('./middleware/error.middleware')

const app = express()
app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(express.json())
app.use(cookieParser())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.use('/api/auth',   require('./routes/auth.routes'))
app.use('/api/wards',  require('./routes/ward.routes'))
app.use('/api/visits', require('./routes/visit.routes'))
app.use('/api/users',  require('./routes/user.routes'))
app.use('/api/admin',  require('./routes/admin.routes'))

app.use(errorMiddleware)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
