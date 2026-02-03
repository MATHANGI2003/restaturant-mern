const express = require('express');
const { body, validationResult } = require('express-validator');
const Table = require('../models/Table');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all tables
router.get('/', async (req, res) => {
  try {
    const { location, status, capacity } = req.query;
    
    // Build filter
    const filter = {};
    if (location) filter.location = location;
    if (status) filter.status = status;
    if (capacity) filter.capacity = { $gte: parseInt(capacity) };

    const tables = await Table.find(filter).sort({ tableNumber: 1 });
    res.json(tables);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get table by ID
router.get('/:id', async (req, res) => {
  try {
    const table = await Table.findById(req.params.id);
    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }
    res.json(table);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new table (admin/staff only)
router.post('/', [
  auth,
  body('tableNumber').isInt({ min: 1 }).withMessage('Table number must be positive'),
  body('capacity').isInt({ min: 1, max: 12 }).withMessage('Capacity must be between 1 and 12'),
  body('location').isIn(['indoor', 'outdoor', 'private', 'bar']).withMessage('Invalid location'),
  body('status').optional().isIn(['available', 'occupied', 'reserved', 'maintenance']).withMessage('Invalid status')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { tableNumber, capacity, location, status, features } = req.body;

    // Check if table number already exists
    const existingTable = await Table.findOne({ tableNumber });
    if (existingTable) {
      return res.status(400).json({ message: 'Table number already exists' });
    }

    const table = new Table({
      tableNumber,
      capacity,
      location,
      status: status || 'available',
      features: features || []
    });

    await table.save();
    res.status(201).json(table);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update table (admin/staff only)
router.put('/:id', [
  auth,
  body('tableNumber').optional().isInt({ min: 1 }).withMessage('Table number must be positive'),
  body('capacity').optional().isInt({ min: 1, max: 12 }).withMessage('Capacity must be between 1 and 12'),
  body('location').optional().isIn(['indoor', 'outdoor', 'private', 'bar']).withMessage('Invalid location'),
  body('status').optional().isIn(['available', 'occupied', 'reserved', 'maintenance']).withMessage('Invalid status')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const table = await Table.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }

    res.json(table);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete table (admin only)
router.delete('/:id', auth, async (req, res) => {
  try {
    const table = await Table.findByIdAndDelete(req.params.id);
    
    if (!table) {
      return res.status(404).json({ message: 'Table not found' });
    }

    res.json({ message: 'Table deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
