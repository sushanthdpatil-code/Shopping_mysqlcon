const connection = require("./connection");

connection.connect((err) => {
    if (err) {
        console.log("Connection Failed!");
        throw err;
    }

    console.log("Connected to MySQL!");

    const productTable = `
        CREATE TABLE IF NOT EXISTS product (
            pid INT AUTO_INCREMENT PRIMARY KEY,
            pname VARCHAR(50) NOT NULL,
            category VARCHAR(50),
            price DECIMAL(10,2)
        )
    `;

    connection.query(productTable, (err, result) => {
        if (err) throw err;
        console.log("Product table created successfully!");
    });

    const customerTable = `
        CREATE TABLE IF NOT EXISTS customer (
            cid INT AUTO_INCREMENT PRIMARY KEY,
            cname VARCHAR(50) NOT NULL,
            address VARCHAR(100)
        )
    `;

    connection.query(customerTable, (err, result) => {
        if (err) throw err;
        console.log("Customer table created successfully!");

        connection.end();
    });
});