const getAllProducts = 'SELECT * FROM products';
const getProductById = 'SELECT * FROM products WHERE id = $1';
const createProduct = 'INSERT INTO products (title, price, image) VALUES ($1, $2, $3) RETURNING *';
const updateProduct = 'UPDATE products SET title = $1, price = $2, image = $3 WHERE id = $4 RETURNING *';
const deleteProduct = 'DELETE FROM products WHERE id = $1';

module.exports = { 
    getAllProducts, 
    getProductById, 
    createProduct, 
    updateProduct, 
    deleteProduct  
};