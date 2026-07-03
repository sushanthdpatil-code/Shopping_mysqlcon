const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "301105",
    database: "shopping"
});

module.exports = connection;