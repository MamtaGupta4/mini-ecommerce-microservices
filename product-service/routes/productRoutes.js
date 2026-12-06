const express = require("express");

const router = express.Router();

const {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");

// Create Product API
router.post("/", createProduct);

// Get All Products API
router.get("/", getProducts);

// Get Single Product API
router.get("/:id", getProductById);

// Update Product API
router.put("/:id", updateProduct);

// Delete Product API
router.delete("/:id", deleteProduct);

module.exports = router;