const connection = require("./connection");

connection.connect((err) => {
    if (err) {
        console.log("Connection Failed!");
        throw err;
    }

    console.log("Connected to MySQL!");

    // Delete a product
    const deleteProduct = "DELETE FROM product WHERE pid = 2";

    connection.query(deleteProduct, (err, result) => {
        if (err) throw err;

        console.log("Product deleted successfully!");
        console.log("Rows affected:", result.affectedRows);

        // Delete a customer
        const deleteCustomer = "DELETE FROM customer WHERE cid = 3";

        connection.query(deleteCustomer, (err, result) => {
            if (err) throw err;

            console.log("Customer deleted successfully!");
            console.log("Rows affected:", result.affectedRows);

            connection.end();
        });
    });
});