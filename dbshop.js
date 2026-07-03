const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "301105",
});

connection.connect(function(err){
    if(err) throw err;

    connection.query("CREATE DATABASE shopping", function(err, result){
        if(err) throw err;
        console.log("Database Created");
        console.log(result);
    });
}); 

module.exports = connection;