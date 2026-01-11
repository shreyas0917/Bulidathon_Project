import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { existsSync } from 'node:fs'
import authRoutes from './routes/auth.js'
import scanRoutes from './routes/scan.js'
import chatRoutes from './routes/chat.js'

// Get current directory for ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Load environment variables
const envPath = join(__dirname, '.env')
if (!existsSync(envPath)) {
  console.error('❌ ERROR: .env file not found!')
  console.error(`   Expected location: ${envPath}`)
  console.error('   Please create a .env file in the backend/ directory.')
  console.error('   See CREATE_ENV_FILE.md or ENV_FINAL.txt for the template.')
  process.exit(1)
}

dotenv.config({ path: envPath })

// Validate required environment variables
if (!process.env.MONGODB_URI) {
  console.error('❌ ERROR: MONGODB_URI is not set in .env file!')
  console.error('   Please add MONGODB_URI to your .env file.')
  process.exit(1)
}

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/scan', scanRoutes)
app.use('/api/chat', chatRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' })
})

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB')
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`)
    })
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error)
    process.exit(1)
  })

export default app

