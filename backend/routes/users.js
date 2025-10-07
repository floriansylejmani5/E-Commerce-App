const express = require('express')
const User = require('../models/User')
const Order = require('../models/Order')
const { auth, admin } = require('../middleware/auth')
const { validateObjectId, validatePagination } = require('../middleware/validation')

const router = express.Router()

// @route   GET /api/users
// @desc    Get all users (admin)
// @access  Private/Admin
router.get('/', auth, admin, validatePagination, async (req, res) => {
  try {
    const { page = 1, limit = 20, search, role } = req.query

    const filter = {}
    if (role) filter.role = role
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ]
    }

    const skip = (parseInt(page) - 1) * parseInt(limit)

    const users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))

    const total = await User.countDocuments(filter)

    res.json({
      users,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalUsers: total,
        hasNext: skip + users.length < total,
        hasPrev: parseInt(page) > 1
      }
    })
  } catch (error) {
    console.error('Get users error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private/Admin
router.get('/:id', auth, admin, validateObjectId('id'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password')
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    res.json({ user })
  } catch (error) {
    console.error('Get user error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   PUT /api/users/:id
// @desc    Update user
// @access  Private/Admin
router.put('/:id', auth, admin, validateObjectId('id'), async (req, res) => {
  try {
    const { name, email, role, isEmailVerified } = req.body

    const updateData = {}
    if (name) updateData.name = name
    if (email) updateData.email = email
    if (role) updateData.role = role
    if (isEmailVerified !== undefined) updateData.isEmailVerified = isEmailVerified

    const user = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password')

    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    res.json({
      message: 'User updated successfully',
      user
    })
  } catch (error) {
    console.error('Update user error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   DELETE /api/users/:id
// @desc    Delete user
// @access  Private/Admin
router.delete('/:id', auth, admin, validateObjectId('id'), async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    // Check if user has orders
    const ordersCount = await Order.countDocuments({ user: req.params.id })
    if (ordersCount > 0) {
      return res.status(400).json({ 
        message: 'Cannot delete user with existing orders' 
      })
    }

    await User.findByIdAndDelete(req.params.id)

    res.json({ message: 'User deleted successfully' })
  } catch (error) {
    console.error('Delete user error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   GET /api/users/:id/orders
// @desc    Get user orders
// @access  Private/Admin
router.get('/:id/orders', auth, admin, validateObjectId('id'), validatePagination, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query
    const skip = (parseInt(page) - 1) * parseInt(limit)

    const orders = await Order.find({ user: req.params.id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .populate('items.product', 'name images')

    const total = await Order.countDocuments({ user: req.params.id })

    res.json({
      orders,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalOrders: total,
        hasNext: skip + orders.length < total,
        hasPrev: parseInt(page) > 1
      }
    })
  } catch (error) {
    console.error('Get user orders error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   GET /api/users/stats/overview
// @desc    Get user statistics
// @access  Private/Admin
router.get('/stats/overview', auth, admin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments()
    const newUsersThisMonth = await User.countDocuments({
      createdAt: { $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) }
    })
    const adminUsers = await User.countDocuments({ role: 'admin' })
    const verifiedUsers = await User.countDocuments({ isEmailVerified: true })

    res.json({
      totalUsers,
      newUsersThisMonth,
      adminUsers,
      verifiedUsers
    })
  } catch (error) {
    console.error('Get user stats error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router

