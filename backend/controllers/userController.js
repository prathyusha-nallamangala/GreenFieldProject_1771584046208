const User = require('../models/User');

// @desc    Get all users
// @route   GET /api/users
// @access  Private (Admin)
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find({ isDeleted: false });
    res.status(200).json({ success: true, count: users.length, data: users });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Get single user
// @route   GET /api/users/:id
// @access  Private (Admin)
exports.getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user || user.isDeleted) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Create new user
// @route   POST /api/users
// @access  Private (Admin)
exports.createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json({ success: true, data: user });
  } catch (error) {
    // Handle unique constraint errors for employeeId and email
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      return res.status(400).json({ success: false, error: `${field} already exists` });
    }
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Update user information
// @route   PUT /api/users/:id
// @access  Private (Admin)
exports.updateUser = async (req, res) => {
  try {
    let user = await User.findById(req.params.id);
    if (!user || user.isDeleted) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    if (error.code === 11000) {
      const field = Object.keys(error.keyValue)[0];
      return res.status(400).json({ success: false, error: `${field} already exists` });
    }
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Deactivate user account
// @route   PUT /api/users/:id/deactivate
// @access  Private (Admin)
exports.deactivateUser = async (req, res) => {
  try {
    let user = await User.findById(req.params.id);
    if (!user || user.isDeleted) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    user.isActive = false;
    await user.save();
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Soft-delete user account
// @route   DELETE /api/users/:id
// @access  Private (Admin)
exports.deleteUser = async (req, res) => {
  try {
    let user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    // Check if already soft-deleted
    if (user.isDeleted) {
        return res.status(400).json({ success: false, error: 'User already deleted' });
    }

    user.isDeleted = true;
    user.deletedAt = new Date();
    user.isActive = false; // Deactivate upon soft-delete
    await user.save();

    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Assign roles to user
// @route   PUT /api/users/:id/roles
// @access  Private (Admin)
exports.assignRoles = async (req, res) => {
    try {
        let user = await User.findById(req.params.id);
        if (!user || user.isDeleted) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }

        const { roles } = req.body;
        if (!roles || !Array.isArray(roles)) {
            return res.status(400).json({ success: false, error: 'Roles must be an array' });
        }

        user.roles = roles;
        await user.save();
        res.status(200).json({ success: true, data: user });

    } catch (error) {
        res.status(400).json({ success: false, error: error.message });
    }
};
