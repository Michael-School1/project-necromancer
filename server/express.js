import express from 'express'
import cookieParser from 'cookie-parser'
import compress from 'compression'
import cors from 'cors'
import helmet from 'helmet'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

import authRoutes from './routes/auth.routes.js'
import userRoutes from './routes/user.routes.js'
import projectRoutes from './routes/project.routes.js'

const app = express()

// The built React site (client/dist) is served by Express when it exists ("npm run build").
const serverFolder = path.dirname(fileURLToPath(import.meta.url))
const clientDist = path.join(serverFolder, '..', 'client', 'dist')
const hasClientBuild = fs.existsSync(path.join(clientDist, 'index.html'))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(compress())
app.use(helmet())
app.use(cors())

const welcome = (req, res) => {
  res.json({ message: 'Welcome to Project Necromancer – by Team Undefined.' })
}
app.get('/api', welcome)

if (hasClientBuild) {
  app.use(express.static(clientDist, {
    setHeaders: (res, filePath) => {
      if (filePath.includes(`${path.sep}assets${path.sep}`)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
      } else if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache')
      }
    },
  }))
} else {
  app.get('/', welcome)
}

app.use('/', authRoutes)
app.use('/', userRoutes)
app.use('/', projectRoutes)

// React pages (e.g. /graveyard, /profile) get the built site so React Router can show them
if (hasClientBuild) {
  app.get(/^\/(?!api(\/|$)|auth(\/|$)).*/, (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'))
  })
}

app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` })
})

app.use((err, req, res, next) => {
  if (err.name === 'UnauthorizedError') {
    return res.status(401).json({ error: `${err.name}: ${err.message}` })
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON in request body' })
  }
  console.error(err)
  return res.status(500).json({ error: err.message || 'Internal server error' })
})

export default app
