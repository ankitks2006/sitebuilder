const router = require('express').Router();

const TEMPLATES = [
  { id: 'portfolio', name: 'Portfolio', desc: 'Showcase your creative work', tag: 'Creative', color: '#6c63ff', emoji: '🎨' },
  { id: 'business', name: 'Business', desc: 'Professional company website', tag: 'Corporate', color: '#ff6584', emoji: '💼' },
  { id: 'blog', name: 'Blog', desc: 'Share your stories & ideas', tag: 'Editorial', color: '#e8734a', emoji: '✍️' },
  { id: 'landing', name: 'Landing Page', desc: 'High-converting product page', tag: 'Marketing', color: '#ff4444', emoji: '🚀' },
  { id: 'blank', name: 'Blank', desc: 'Start from scratch', tag: 'Custom', color: '#43e97b', emoji: '⬜' }
];

router.get('/', (req, res) => res.json(TEMPLATES));

module.exports = router;
