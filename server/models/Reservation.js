const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  table: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Table',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  duration: {
    type: Number,
    default: 120, // minutes
    min: 30,
    max: 240
  },
  partySize: {
    type: Number,
    required: true,
    min: 1,
    max: 12
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending'
  },
  specialRequests: {
    type: String,
    trim: true
  },
  contactPhone: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

// Index for efficient queries
reservationSchema.index({ table: 1, date: 1, time: 1 });
reservationSchema.index({ customer: 1 });

module.exports = mongoose.model('Reservation', reservationSchema);
