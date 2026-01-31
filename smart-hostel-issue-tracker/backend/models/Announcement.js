const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  image: String,
  type: {
    type: String,
    enum: ['cleaning', 'pest_control', 'maintenance', 'downtime', 'general'],
    default: 'general'
  },
  targetHostels: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hostel'
  }],
  targetBlocks: [String],
  targetRoles: {
    type: [String],
    enum: ['student', 'management', 'caretaker', 'admin'],
    default: ['student', 'management']
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  startDate: Date,
  endDate: Date,
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Announcement', announcementSchema);
