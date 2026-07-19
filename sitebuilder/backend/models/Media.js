const mongoose = require('mongoose');

const mediaSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  url: { type: String, required: true },
  publicId: { type: String, default: '' },
  type: { type: String, enum: ['image', 'video', 'file'], default: 'image' },
  size: { type: Number, default: 0 },
  width: { type: Number },
  height: { type: Number },
  format: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Media', mediaSchema);
