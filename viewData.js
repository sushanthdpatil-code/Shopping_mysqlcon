const connection = require("./connection");

connection.connect((err) => {
    if (err) {
        console.log("Connection Failed!");
        throw err;
    }

    console.log("Connected to MySQL!");

    // Display Product Table
    connection.query("SELECT * FROM product", (err, results) => {
        if (err) throw err;

        console.log("\n===== PRODUCT TABLE =====");
        console.table(results);

        // Display Customer Table
        connection.query("SELECT * FROM customer", (err, results) => {
            if (err) throw err;

            console.log("\n===== CUSTOMER TABLE =====");
            console.table(results);

            connection.end();
        });
    });
});