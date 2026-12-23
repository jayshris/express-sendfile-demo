
const express = require('express');
const path = require('path');

const app = express();

const PORT = 3000;

// Store products temporarily
const products = [];

// Middleware to read JSON request body
app.use(express.json());

app.use(express.static('public'));

// GET route - Serve the HTML form
app.get('/api/products', (req, res) => {
    res.sendFile(path.join(__dirname, 'VIEW', 'products.html'));
});

// POST route - Add a new product
app.post('/api/products', (req, res) => {

    const product = req.body;

    console.log('Product received:', product);

    products.push(product);

    res.status(201).json({
        message: "Product added successfully",
        product: product
    });

});

// Start server

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
