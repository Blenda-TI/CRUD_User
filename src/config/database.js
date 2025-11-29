import sqlite3 from "sqlite3";

const db = new sqlite3.Database("./src/database.db", (error) => {
    if (error) {
        console.error("Erro ao conectar no banco:", error.message);
    } else {
        console.log("Conectado ao banco SQLite.");
    }
});

export default db;
