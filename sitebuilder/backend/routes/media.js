const router = require('express').Router();
const auth = require('../middleware/auth');
const Media = require('../models/Media');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const path = require('path');

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// Use memory storage for multer
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|webp|mp4|mov|avi|pdf|svg/;
    const ext = path.extname(file.originalname).toLowerCase().slice(1);
    if (allowed.test(ext)) cb(null, true);
    else cb(new Error('File type not supported'));
  }
});

// Helper to upload buffer to cloudinary
const uploadToCloudinary = (buffer, options) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(options, (error, result) => {
      if (error) reject(error);
      else resolve(result);
    });
    stream.end(buffer);
  });
};

// Get all media for user
router.get('/', auth, async (req, res) => {
  try {
    const media = await Media.find({ user: req.user._id }).sort('-createdAt');
    res.json(media);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Upload media
router.post('/upload', auth, upload.array('files', 10), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0)
      return res.status(400).json({ error: 'No files uploaded' });

    const results = [];

    for (const file of req.files) {
      const isVideo = file.mimetype.startsWith('video/');
      const type = isVideo ? 'video' : 'image';

      let url, publicId, width, height, format;

      // Try Cloudinary upload
      if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_CLOUD_NAME !== 'your_cloud_name') {
        try {
          const result = await uploadToCloudinary(file.buffer, {
            resource_type: isVideo ? 'video' : 'image',
            folder: `sitebuilder/${req.user._id}`,
            use_filename: true
          });
          url = result.secure_url;
          publicId = result.public_id;
          width = result.width;
          height = result.height;
          format = result.format;
        } catch (cloudErr) {
          console.log('Cloudinary upload failed, using base64 fallback:', cloudErr.message);
          // Fallback: store as base64 data URL
          const b64 = file.buffer.toString('base64');
          url = `data:${file.mimetype};base64,${b64}`;
          publicId = '';
        }
      } else {
        // No Cloudinary configured: store as base64 data URL
        const b64 = file.buffer.toString('base64');
        url = `data:${file.mimetype};base64,${b64}`;
        publicId = '';
      }

      const media = await Media.create({
        user: req.user._id,
        name: file.originalname,
        url,
        publicId: publicId || '',
        type,
        size: file.size,
        width,
        height,
        format
      });
      results.push(media);
    }

    res.status(201).json(results);
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ error: err.message });
  }
});

// Delete media
router.delete('/:id', auth, async (req, res) => {
  try {
    const media = await Media.findOne({ _id: req.params.id, user: req.user._id });
    if (!media) return res.status(404).json({ error: 'Not found' });
    if (media.publicId) {
      await cloudinary.uploader.destroy(media.publicId, {
        resource_type: media.type === 'video' ? 'video' : 'image'
      }).catch(() => {});
    }
    await media.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
