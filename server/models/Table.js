const mongoose = require('mongoose');

const tableSchema = new mongoose.Schema({
  tableNumber: {
    type: Number,
    required: true,
    unique: true
  },
  capacity: {
    type: Number,
    required: true,
    min: 1,
    max: 12
  },
  location: {
    type: String,
    required: true,
    enum: ['indoor', 'outdoor', 'private', 'bar']
  },
  status: {
    type: String,
    required: true,
    enum: ['available', 'occupied', 'reserved', 'maintenance'],
    default: 'available'
  },
  features: [{
    type: String,
    enum: ['window', 'corner', 'near-entrance', 'quiet-area', 'accessible']
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Table', tableSchema);
