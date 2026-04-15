// Database wrapper for sql.js
const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'water_management.db');
let db = null;

// Initialize database
async function initDatabase() {
    try {
        const SQL = await initSqlJs();
        
        // Load existing database or create new one
        if (fs.existsSync(dbPath)) {
            const buffer = fs.readFileSync(dbPath);
            db = new SQL.Database(buffer);
            console.log('✅ Loaded existing database');
        } else {
            db = new SQL.Database();
            console.log('✅ Created new database');
        }
        
        return db;
    } catch (error) {
        console.error('Failed to initialize database:', error);
        throw error;
    }
}

// Save database to disk
function saveDatabase() {
    if (db) {
        const data = db.export();
        const buffer = Buffer.from(data);
        fs.writeFileSync(dbPath, buffer);
    }
}

// Execute query (for INSERT, UPDATE, DELETE)
function exec(sql, params = []) {
    if (!db) throw new Error('Database not initialized');
    db.run(sql, params);
    saveDatabase();
}

// Get single row
function get(sql, params = []) {
    if (!db) throw new Error('Database not initialized');
    const stmt = db.prepare(sql);
    if (params.length > 0) {
        stmt.bind(params);
    }
    const result = stmt.step() ? stmt.getAsObject() : null;
    stmt.free();
    return result;
}

// Get all rows
function all(sql, params = []) {
    if (!db) throw new Error('Database not initialized');
    const stmt = db.prepare(sql);
    if (params.length > 0) {
        stmt.bind(params);
    }
    const results = [];
    while (stmt.step()) {
        results.push(stmt.getAsObject());
    }
    stmt.free();
    return results;
}

// Run query and get last insert ID
function run(sql, params = []) {
    if (!db) throw new Error('Database not initialized');
    db.run(sql, params);
    saveDatabase();
    
    // Get last insert rowid
    const result = db.exec("SELECT last_insert_rowid() as id");
    return {
        lastInsertRowid: result[0]?.values[0]?.[0] || null,
        changes: 1 // sql.js doesn't provide changes count easily
    };
}

// Execute multiple SQL statements
function execBatch(sql) {
    if (!db) throw new Error('Database not initialized');
    db.exec(sql);
    saveDatabase();
}

// Close database
function close() {
    if (db) {
        saveDatabase();
        db.close();
        db = null;
    }
}

module.exports = {
    initDatabase,
    saveDatabase,
    exec,
    get,
    all,
    run,
    execBatch,
    close,
    getDb: () => db
};
