const router = require('express').Router();
const auth = require('../middleware/auth');
const Site = require('../models/Site');
const { v4: uuidv4 } = require('uuid');

// Get all sites for user
router.get('/', auth, async (req, res) => {
  try {
    const sites = await Site.find({ user: req.user._id }).sort('-updatedAt');
    res.json(sites);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Get single site
router.get('/:id', auth, async (req, res) => {
  try {
    const site = await Site.findOne({ _id: req.params.id, user: req.user._id });
    if (!site) return res.status(404).json({ error: 'Site not found' });
    res.json(site);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Create site
router.post('/', auth, async (req, res) => {
  try {
    const { name, template, description } = req.body;
    const defaultBlocks = getTemplateBlocks(template || 'blank');
    const site = await Site.create({
      user: req.user._id,
      name: name || 'My Website',
      description: description || '',
      template: template || 'blank',
      pages: [{
        id: uuidv4(),
        name: 'Home',
        slug: '/',
        blocks: defaultBlocks
      }]
    });
    res.status(201).json(site);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Update site (save)
router.put('/:id', auth, async (req, res) => {
  try {
    const site = await Site.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { ...req.body, updatedAt: new Date() },
      { new: true }
    );
    if (!site) return res.status(404).json({ error: 'Site not found' });
    res.json(site);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Publish/deploy site
router.post('/:id/publish', auth, async (req, res) => {
  try {
    const { subdomain } = req.body;
    if (!subdomain) return res.status(400).json({ error: 'Subdomain required' });
    if (!/^[a-z0-9-]{3,30}$/.test(subdomain))
      return res.status(400).json({ error: 'Invalid subdomain. Use 3-30 lowercase letters, numbers, hyphens.' });

    const taken = await Site.findOne({ subdomain, _id: { $ne: req.params.id } });
    if (taken) return res.status(400).json({ error: 'Subdomain already taken' });

    const site = await Site.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { subdomain, published: true, updatedAt: new Date() },
      { new: true }
    );
    if (!site) return res.status(404).json({ error: 'Site not found' });
    res.json({ site, url: `http://localhost:5000/site/${subdomain}` });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Check subdomain availability
router.get('/check/:subdomain', async (req, res) => {
  try {
    const reserved = ['www', 'admin', 'api', 'app', 'mail', 'test', 'demo', 'help', 'support'];
    if (reserved.includes(req.params.subdomain))
      return res.json({ available: false });
    const existing = await Site.findOne({ subdomain: req.params.subdomain });
    res.json({ available: !existing });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Delete site
router.delete('/:id', auth, async (req, res) => {
  try {
    await Site.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

function getTemplateBlocks(template) {
  const { v4: uuid } = require('uuid');
  const templates = {
    portfolio: [
      { id: uuid(), type: 'navbar', content: { logo: 'Portfolio', links: [{ label: 'Work', url: '#work' }, { label: 'About', url: '#about' }, { label: 'Contact', url: '#contact' }] }, styles: {} },
      { id: uuid(), type: 'hero', content: { title: 'Creative Designer', subtitle: 'I build beautiful digital experiences that people love.', btnText: 'View My Work', btnLink: '#work', bgColor: '#f0f0ff' }, styles: {} },
      { id: uuid(), type: 'gallery', content: { heading: 'My Work', images: [] }, styles: {} },
      { id: uuid(), type: 'contact', content: { heading: 'Get In Touch', subtext: "Have a project in mind? Let's talk.", btnText: 'Send Message' }, styles: {} },
      { id: uuid(), type: 'footer', content: { text: '© 2025 My Portfolio. All rights reserved.' }, styles: {} }
    ],
    business: [
      { id: uuid(), type: 'navbar', content: { logo: 'MyBiz', links: [{ label: 'Services', url: '#' }, { label: 'About', url: '#' }, { label: 'Contact', url: '#' }] }, styles: {} },
      { id: uuid(), type: 'hero', content: { title: 'Grow Your Business', subtitle: 'Professional solutions for modern companies.', btnText: 'Get Started', bgColor: '#fff8f0' }, styles: {} },
      { id: uuid(), type: 'text', content: { heading: 'About Us', text: 'We are a passionate team dedicated to helping businesses thrive in the digital world.' }, styles: {} },
      { id: uuid(), type: 'contact', content: { heading: 'Contact Us', subtext: 'Ready to work together?', btnText: 'Send Message' }, styles: {} },
      { id: uuid(), type: 'footer', content: { text: '© 2025 MyBiz. All rights reserved.' }, styles: {} }
    ],
    blog: [
      { id: uuid(), type: 'navbar', content: { logo: 'My Blog', links: [{ label: 'Posts', url: '#' }, { label: 'About', url: '#' }] }, styles: {} },
      { id: uuid(), type: 'hero', content: { title: 'My Blog', subtitle: 'Thoughts, ideas, and stories.', bgColor: '#fff9f0' }, styles: {} },
      { id: uuid(), type: 'text', content: { heading: 'Latest Post', text: 'Welcome to my blog! This is where I share my thoughts and ideas on topics I care about.' }, styles: {} },
      { id: uuid(), type: 'footer', content: { text: '© 2025 My Blog. All rights reserved.' }, styles: {} }
    ],
    landing: [
      { id: uuid(), type: 'navbar', content: { logo: 'Product', links: [{ label: 'Features', url: '#' }, { label: 'Pricing', url: '#' }] }, styles: {} },
      { id: uuid(), type: 'hero', content: { title: 'The Product You Need', subtitle: 'Solve your biggest problems with our amazing solution.', btnText: 'Try Free', bgColor: '#f8f0ff' }, styles: {} },
      { id: uuid(), type: 'text', content: { heading: 'Why Choose Us', text: 'We provide the best service in the industry with unmatched quality and customer support.' }, styles: {} },
      { id: uuid(), type: 'contact', content: { heading: 'Get Early Access', subtext: 'Join thousands of happy customers.', btnText: 'Sign Up Free' }, styles: {} },
      { id: uuid(), type: 'footer', content: { text: '© 2025 Product. All rights reserved.' }, styles: {} }
    ],
    blank: [
      { id: uuid(), type: 'navbar', content: { logo: 'My Site', links: [] }, styles: {} },
      { id: uuid(), type: 'hero', content: { title: 'Welcome to My Site', subtitle: 'Edit this to get started.', btnText: 'Learn More' }, styles: {} },
      { id: uuid(), type: 'footer', content: { text: '© 2025 My Site. All rights reserved.' }, styles: {} }
    ]
  };
  return templates[template] || templates.blank;
}

module.exports = router;
