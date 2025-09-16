const User = require('../models/userModel');

const userController = {
  // Get all users
  getAllUsers: (req, res) => {
    try {
      const users = User.getAll();
      res.json({
        success: true,
        count: users.length,
        data: users
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to fetch users'
      });
    }
  },

  // Get user by ID
  getUserById: (req, res) => {
    try {
      const user = User.getById(req.params.id);
      
      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'User not found'
        });
      }
      
      res.json({
        success: true,
        data: user
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to fetch user'
      });
    }
  },

  // Create new user
  createUser: (req, res) => {
    try {
      const { name, email } = req.body;
      
      // Check if email already exists
      const existingUser = User.findByEmail(email);
      if (existingUser) {
        return res.status(409).json({
          success: false,
          error: 'Email already exists'
        });
      }
      
      const newUser = User.create({ name, email });
      
      res.status(201).json({
        success: true,
        message: 'User created successfully',
        data: newUser
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to create user'
      });
    }
  },

  // Update user
  updateUser: (req, res) => {
    try {
      const { name, email } = req.body;
      const userId = req.params.id;
      
      // Check if user exists
      const existingUser = User.getById(userId);
      if (!existingUser) {
        return res.status(404).json({
          success: false,
          error: 'User not found'
        });
      }
      
      // Check if email is being changed to an existing email
      if (email && email !== existingUser.email) {
        const emailExists = User.findByEmail(email);
        if (emailExists) {
          return res.status(409).json({
            success: false,
            error: 'Email already exists'
          });
        }
      }
      
      const updatedUser = User.update(userId, { name, email });
      
      res.json({
        success: true,
        message: 'User updated successfully',
        data: updatedUser
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to update user'
      });
    }
  },

  // Delete user
  deleteUser: (req, res) => {
    try {
      const userId = req.params.id;
      
      // Check if user exists
      const existingUser = User.getById(userId);
      if (!existingUser) {
        return res.status(404).json({
          success: false,
          error: 'User not found'
        });
      }
      
      const deleted = User.delete(userId);
      
      if (deleted) {
        res.json({
          success: true,
          message: 'User deleted successfully',
          data: existingUser
        });
      } else {
        res.status(500).json({
          success: false,
          error: 'Failed to delete user'
        });
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to delete user'
      });
    }
  }
};

module.exports = userController;