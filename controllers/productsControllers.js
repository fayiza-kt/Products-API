const pool = require("../config/db");
const productsQuery = require("../queries/product");

// @desc Get all products
// @route GET /api/v1/products
// @access Public

const getAllProducts = (req, res, next) => {
  pool.query(productsQuery.getAllProducts, (error, results) => {
    if (error) throw error;
    res.status(200).json(results.rows);
  });
  //res.json(products);
};

// @desc Get product by ID
// @route GET /api/v1/products/:id
// @access Public

const getProductById = (req, res, next) => {
  const id = req.params.id;
  pool.query(productsQuery.getProductById, [id], (error, results) => {
    if (error) throw error;
    if (results.rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(results.rows[0]);
  });
};

// @desc Create a new product
// @route POST /api/v1/products
// @access Public

const createProduct = (req, res, next) => {
  const { title, price, image } = req.body;
  pool.query(productsQuery.createProduct, [title, price, image], (error, results) => {
    if (error) throw error;
    res.status(201).json(results.rows[0]);
  });

};

// @desc Update a product
// @route PUT /api/v1/products/:id
// @access Public

const updateProduct = (req, res, next) => {
  const id = req.params.id;
  const { title, price, image } = req.body;
  pool.query(productsQuery.updateProduct, [title, price, image, id], (error, results) => {
    if (error) throw error;
    if (results.rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(results.rows[0]);
  });
};

// @desc Delete a product
// @route DELETE /api/v1/products/:id
// @access Public

const deleteProduct = (req, res, next) => {
  const id = req.params.id;
  pool.query(productsQuery.deleteProduct, [id], (error, results) => {
    if (error) throw error;
    if (results.rowCount === 0) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted successfully" });
  });
};

// Exporting all controller functions
module.exports = { 
  getAllProducts, 
  getProductById, 
  createProduct, 
  updateProduct, 
  deleteProduct
};
