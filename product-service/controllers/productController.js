const Product = require("../models/Product");

// Create Product
const createProduct = async (req, res) => {

    try {

        const { name, description, price, stock, category } = req.body;

        const newProduct = new Product({
            name,
            description,
            price,
            stock,
            category
        });

        await newProduct.save();

        res.status(201).json({
            message: "Product created successfully",
            product: newProduct
        });

    } catch (error) {

        res.status(500).json({
            message: "Error creating product",
            error: error.message
        });

    }

};

// Get All Products
const getProducts = async (req, res) => {

    try {

        const products = await Product.find();

        res.status(200).json({
            message: "Products fetched successfully",
            products: products
        });

    } catch (error) {

        res.status(500).json({
            message: "Error fetching products",
            error: error.message
        });

    }

};

// Get Single Product
const getProductById = async (req, res) => {

    try {

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product fetched successfully",
            product: product
        });

    } catch (error) {

        res.status(500).json({
            message: "Error fetching product",
            error: error.message
        });

    }

};

// Update Product
const updateProduct = async (req, res) => {

    try {

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            product: updatedProduct
        });

    } catch (error) {

        res.status(500).json({
            message: "Error updating product",
            error: error.message
        });

    }

};

// Delete Product
const deleteProduct = async (req, res) => {

    try {

        const deletedProduct = await Product.findByIdAndDelete(req.params.id);

        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully",
            product: deletedProduct
        });

    } catch (error) {

        res.status(500).json({
            message: "Error deleting product",
            error: error.message
        });

    }

};
module.exports = { createProduct, getProducts, getProductById, updateProduct, deleteProduct };