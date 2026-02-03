const express = require('express');
const { body, validationResult } = require('express-validator');
const Reservation = require('../models/Reservation');
const Table = require('../models/Table');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all reservations (admin/staff only)
router.get('/', auth, async (req, res) => {
  try {
    const { date, status } = req.query;
    
    // Build filter
    const filter = {};
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      filter.date = { $gte: startDate, $lt: endDate };
    }
    if (status) filter.status = status;

    const reservations = await Reservation.find(filter)
      .populate('customer', 'name email phone')
      .populate('table', 'tableNumber location capacity')
      .sort({ date: 1, time: 1 });

    res.json(reservations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's reservations
router.get('/my', auth, async (req, res) => {
  try {
    const reservations = await Reservation.find({ customer: req.userId })
      .populate('table', 'tableNumber location capacity')
      .sort({ date: 1, time: 1 });

    res.json(reservations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get reservation by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id)
      .populate('customer', 'name email phone')
      .populate('table', 'tableNumber location capacity');

    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    // Check if user owns the reservation or is staff/admin
    if (reservation.customer._id.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(reservation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new reservation
router.post('/', [
  auth,
  body('table').isMongoId().withMessage('Valid table ID is required'),
  body('date').isISO8601().withMessage('Valid date is required'),
  body('time').matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Valid time is required (HH:MM)'),
  body('partySize').isInt({ min: 1, max: 12 }).withMessage('Party size must be between 1 and 12'),
  body('contactPhone').notEmpty().withMessage('Contact phone is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { table, date, time, partySize, duration, specialRequests, contactPhone } = req.body;

    // Check if table exists and is available
    const tableDoc = await Table.findById(table);
    if (!tableDoc) {
      return res.status(404).json({ message: 'Table not found' });
    }

    if (tableDoc.capacity < partySize) {
      return res.status(400).json({ message: 'Table capacity insufficient' });
    }

    // Check for conflicting reservations
    const conflictingReservation = await Reservation.findOne({
      table,
      date: new Date(date),
      status: { $in: ['pending', 'confirmed'] },
      $or: [
        { time: time },
        { 
          time: { $lt: time },
          $expr: { $gt: [{ $add: ["$time", { $divide: ["$duration", 60] }] }, time] }
        }
      ]
    });

    if (conflictingReservation) {
      return res.status(400).json({ message: 'Table already reserved for this time' });
    }

    const reservation = new Reservation({
      customer: req.userId,
      table,
      date: new Date(date),
      time,
      partySize,
      duration: duration || 120,
      specialRequests,
      contactPhone
    });

    await reservation.save();
    await reservation.populate('table', 'tableNumber location capacity');

    res.status(201).json(reservation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update reservation
router.put('/:id', [
  auth,
  body('status').optional().isIn(['pending', 'confirmed', 'cancelled', 'completed']).withMessage('Invalid status')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    // Check if user owns the reservation
    if (reservation.customer.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const updatedReservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('table', 'tableNumber location capacity');

    res.json(updatedReservation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Cancel reservation
router.delete('/:id', auth, async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    // Check if user owns the reservation
    if (reservation.customer.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    reservation.status = 'cancelled';
    await reservation.save();

    res.json({ message: 'Reservation cancelled successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
