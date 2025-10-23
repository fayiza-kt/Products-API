const express = require("express");
const router = express.Router();
const {
    getAllProducts, 
    getProductById, 
    createProduct, 
    updateProduct, 
    deleteProduct
} = require("../controllers/productsControllers");

// Routes
router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post("/", createProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);   

// Exporting the router
module.exports = router;
