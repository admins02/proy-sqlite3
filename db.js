const DataBase = require("better-sqlite3")
const db = new DataBase("./usuarios.db") 

db.exec(`
CREATE TABLE IF NOT EXISTS usuarios(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEX NOT NULL
);


`)

module.exports = db;