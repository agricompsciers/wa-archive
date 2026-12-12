import Database from 'better-sqlite3';

const db = new Database('data/archive.db');
db.exec(
    
);

// TODO: insertItem(row): db.prepare('INSERT OR IGNORE INTO items (...) VALUES (@id, ...)').run(row)
// TODO: searchItems(q, limit): LIKE on caption, file_name, contact_vcard, sender_name, ORDER BY created_at DESC LIMIT ?
// TODO: latestItems(limit)