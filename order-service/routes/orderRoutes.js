const express = require("express");
const router = express.Router();

const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
} = require("../controllers/orderController");

// Create Order API
router.post("/", createOrder);

// Get All Orders API
router.get("/", getOrders);

// Get Single Order API
router.get("/:id", getOrderById);

// Update Order API
router.put("/:id", updateOrder);

// Delete Order API
router.delete("/:id", deleteOrder);

module.exports = router;