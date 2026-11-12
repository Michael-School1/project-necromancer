import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const configFolder = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.join(configFolder, '..', '.env') })

const config = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || 'change_this_necromancer_secret',
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ProjectNecromancer',
}

export default config
