const connection = require("./connection");

connection.connect((err) => {
    if (err) {
        console.log("Connection Failed!");
        throw err;
    }

    console.log("Connected to MySQL!");

    // Insert into Product table
    const productQuery = `
        INSERT INTO product (pname, category, price)
        VALUES
        ('Laptop', 'Electronics', 55000),
        ('Mobile', 'Electronics', 25000),
        ('Shoes', 'Fashion', 3000),
        ('Watch', 'Accessories', 4500)
    `;

    connection.query(productQuery, (err, result) => {
        if (err) throw err;
        console.log("Product data inserted successfully!");
    });

    // Insert into Customer table
    const customerQuery = `
        INSERT INTO customer (cname, address)
        VALUES
        ('Rahul', 'Bangalore'),
        ('Sneha', 'Mysore'),
        ('Amit', 'Hubli'),
        ('Priya', 'Belagavi')
    `;

    connection.query(customerQuery, (err, result) => {
        if (err) throw err;
        console.log("Customer data inserted successfully!");

        connection.end();
    });
});