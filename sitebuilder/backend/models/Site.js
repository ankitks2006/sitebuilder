const mongoose = require('mongoose');

const blockSchema = new mongoose.Schema({
  id: { type: String, required: true },
  type: { type: String, required: true },
  content: { type: mongoose.Schema.Types.Mixed, default: {} },
  styles: { type: mongoose.Schema.Types.Mixed, default: {} }
}, { _id: false });

const pageSchema = new mongoose.Schema({
  id: String,
  name: String,
  slug: String,
  blocks: [blockSchema]
}, { _id: false });

const siteSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, trim: true },
  subdomain: { type: String, unique: true, sparse: true, lowercase: true, trim: true },
  description: { type: String, default: '' },
  published: { type: Boolean, default: false },
  template: { type: String, default: 'blank' },
  pages: [pageSchema],
  settings: {
    primaryColor: { type: String, default: '#6c63ff' },
    bgColor: { type: String, default: '#ffffff' },
    textColor: { type: String, default: '#111111' },
    fontFamily: { type: String, default: 'Syne, sans-serif' },
    favicon: { type: String, default: '' },
    logo: { type: String, default: '' },
  },
  thumbnail: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// siteSchema.pre('save', function(next) {
//   this.updatedAt = new Date();
//   next();
// });

module.exports = mongoose.model('Site', siteSchema);
