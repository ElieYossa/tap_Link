import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

export async function initDB() {
    const db = await open({
        filename: './taplink.db',
        driver: sqlite3.Database
    });

    await db.exec(`
        CREATE TABLE IF NOT EXISTS local_transactions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            rfidId TEXT,
            tapId INTEGER,
            liters REAL,
            txHash TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
    return db;
}