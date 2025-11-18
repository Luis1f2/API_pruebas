const db = require("../db");


exports.register = async (Name_User, Email, Password_Users) => {
    if (!Name_User || !Email || !Password_Users) {
        throw new Error("Todos los campos son obligatorios");
    }

    const sql = `
        INSERT INTO users (Name_User, Email, Password_Users)
        VALUES (?, ?, ?)
    `;

    const [result] = await db.query(sql, [Name_User, Email, Password_Users]);
    return result;
};


exports.login = async (Email, Password_Users) => {
    const sql = `
        SELECT * FROM users
        WHERE Email = ? AND Password_Users = ?
    `;

    const [rows] = await db.query(sql, [Email, Password_Users]);

    if (rows.length === 0) {
        throw new Error("Credenciales incorrectas");
    }

    return rows[0];
};


exports.getById = async (id) => {
    const sql = `SELECT * FROM users WHERE id = ?`;
    const [rows] = await db.query(sql, [id]);

    if (rows.length === 0) throw new Error("Usuario no encontrado");

    return rows[0];
};


exports.search = async (q) => {
    const sql = `
        SELECT * FROM users
        WHERE Name_User LIKE ? OR Email LIKE ?
    `;

    const [rows] = await db.query(sql, [`%${q}%`, `%${q}%`]);
    return rows;
};
