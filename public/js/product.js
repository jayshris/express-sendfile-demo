const form = document.getElementById('productForm');

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const productName = document.getElementById('product').value;

    try {
        const response = await axios.post('/api/products', {
            productName: productName
        });

        document.getElementById('response').innerText =
            response.data.message + ': ' + response.data.product.productName;

        form.reset();

    } catch (error) {
        console.error('Error adding product:', error);

        document.getElementById('response').innerText =
            'Failed to add product';
    }
});