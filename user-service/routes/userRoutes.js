const express = require("express");

const router = express.Router();
const { createUser, getUsers, updateUser, deleteUser } = require("../controllers/userController");
// Create User API
router.post("/", createUser);

// Get All Users API
router.get("/", getUsers);

// Update User API
router.put("/:id", updateUser);

// Delete User API
router.delete("/:id", deleteUser);


module.exports = router;