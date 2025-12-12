// User routes
const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserProfile,
  updateProfile,
  deleteUser,
  updateUserRole,
  getDashboard,
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

// Protected routes
router.get('/:id', protect, getUserProfile);
router.put('/:id', protect, updateProfile);
router.get('/:id/dashboard', protect, getDashboard);

// Admin routes
router.get('/', protect, authorize('admin'), getAllUsers);
router.delete('/:id', protect, authorize('admin'), deleteUser);
router.put('/:id/role', protect, authorize('admin'), updateUserRole);

module.exports = router;
