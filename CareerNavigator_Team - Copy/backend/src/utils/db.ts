// Load environment variables first
import dotenv from 'dotenv'
dotenv.config()

// Database connection - switches between SQLite and Supabase based on environment
import { query as sqliteQuery } from './db-sqlite'
import { query as supabaseQuery } from './db-supabase'

const USE_SUPABASE = process.env.USE_SUPABASE === 'true'

if (USE_SUPABASE) {
  console.log('🚀 Using Supabase PostgreSQL database')
} else {
  console.log('💾 Using SQLite database')
}

// Export the appropriate query function
export const query = USE_SUPABASE ? supabaseQuery : sqliteQuery
