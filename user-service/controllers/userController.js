const User = require("../models/User");

// Create User
const createUser = async (req, res) => {

    try {

        const { name, email, phone } = req.body;

        const newUser = new User({
            name,
            email,
            phone
        });

        await newUser.save();

        res.status(201).json({
            message: "User created successfully",
            user: newUser
        });

    } catch (error) {

        res.status(500).json({
            message: "Error creating user",
            error: error.message
        });

    }

};

// Get All Users
const getUsers = async (req, res) => {

    try {

        const users = await User.find();

        res.status(200).json({
            message: "Users fetched successfully",
            users: users
        });

    } catch (error) {

        res.status(500).json({
            message: "Error fetching users",
            error: error.message
        });

    }

};

// Update User
const updateUser = async (req, res) => {

    try {

        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User updated successfully",
            user: updatedUser
        });

    } catch (error) {

        res.status(500).json({
            message: "Error updating user",
            error: error.message
        });

    }

};

// Delete User
const deleteUser = async (req, res) => {

    try {

        const deletedUser = await User.findByIdAndDelete(req.params.id);

        if (!deletedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User deleted successfully",
            user: deletedUser
        });

    } catch (error) {

        res.status(500).json({
            message: "Error deleting user",
            error: error.message
        });

    }

};

module.exports = { createUser, getUsers, updateUser, deleteUser};