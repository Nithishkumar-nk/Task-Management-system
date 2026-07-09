const express = require('express');
const router = express.Router();
const {
  updateProfile,
  changePassword,
  getUsers,
  updateUser,
  deleteUser,
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');
const { updateProfileValidation } = require('../middleware/validate');

router.use(protect);

router.put('/profile', updateProfileValidation, updateProfile);
router.put('/change-password', changePassword);

// Admin only routes
router.get('/', authorize('admin'), getUsers);
router.put('/:id', authorize('admin'), updateUser);
router.delete('/:id', authorize('admin'), deleteUser);

module.exports = router;
