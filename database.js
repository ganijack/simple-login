const sqlite3 = require("sqlite3").verbose();

// bikin / buka database file
const db = new sqlite3.Database("./users.db", (err) => {
  if (err) {
    console.error("Gagal buka database", err);
  } else {
    console.log("Database SQLite tersambung");
  }
});

// bikin tabel users kalau belum ada
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT
  )
`);

module.exports = db;
