const express = require('express');
const path = require('path');

const app = express();

const PORT = 3000;

// GET API to fetch all products
app.get('/api/products', (req, res) => {
    res.sendFile(path.join(__dirname, 'view', 'products.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
