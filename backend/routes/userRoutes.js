const express = require('express');
const {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deactivateUser,
  deleteUser,
  assignRoles
} = require('../controllers/userController');

const router = express.Router();

// Placeholder for authentication/authorization middleware
// const { protect, authorize } = require('../middleware/auth');

router.route('/')
  .get(getUsers) // For now, no auth. Will add `protect, authorize('Administrator')` later
  .post(createUser);

router.route('/:id')
  .get(getUser)
  .put(updateUser)
  .delete(deleteUser); // This is a soft delete

router.route('/:id/deactivate')
  .put(deactivateUser);

router.route('/:id/roles')
  .put(assignRoles);

module.exports = router;
