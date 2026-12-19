import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';
const configured=process.env.DATABASE_PATH||'./data/medimate.sqlite';
const dbPath=path.isAbsolute(configured)?configured:path.resolve(process.cwd(),configured);
fs.mkdirSync(path.dirname(dbPath),{recursive:true});
export const db=new Database(dbPath);
db.pragma('journal_mode = WAL');db.pragma('foreign_keys = ON');
db.exec(`
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT NOT NULL,email TEXT NOT NULL UNIQUE COLLATE NOCASE,password_hash TEXT NOT NULL,created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS medicines(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id),name TEXT NOT NULL,dosage TEXT NOT NULL,form TEXT DEFAULT 'Tablet',instructions TEXT DEFAULT '',stock INTEGER DEFAULT 0,refill_threshold INTEGER DEFAULT 5,units_per_dose INTEGER DEFAULT 1,active INTEGER DEFAULT 1,created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS schedules(id INTEGER PRIMARY KEY AUTOINCREMENT,medicine_id INTEGER NOT NULL REFERENCES medicines(id),user_id INTEGER NOT NULL REFERENCES users(id),scheduled_time TEXT NOT NULL,days_of_week TEXT NOT NULL,start_date TEXT NOT NULL,end_date TEXT,active INTEGER DEFAULT 1);
CREATE TABLE IF NOT EXISTS dose_logs(id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER NOT NULL REFERENCES users(id),medicine_id INTEGER NOT NULL REFERENCES medicines(id),schedule_id INTEGER NOT NULL REFERENCES schedules(id),dose_date TEXT NOT NULL,scheduled_time TEXT NOT NULL,status TEXT DEFAULT 'pending' CHECK(status IN ('pending','taken','missed','skipped')),note TEXT DEFAULT '',acted_at TEXT,UNIQUE(schedule_id,dose_date,scheduled_time));
CREATE INDEX IF NOT EXISTS idx_medicines_user ON medicines(user_id,active);
CREATE INDEX IF NOT EXISTS idx_doses_date ON dose_logs(user_id,dose_date);
`);
