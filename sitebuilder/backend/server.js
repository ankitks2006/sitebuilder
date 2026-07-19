require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const siteRoutes = require('./routes/sites');
const mediaRoutes = require('./routes/media');
const templateRoutes = require('./routes/templates');

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/sites', siteRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/templates', templateRoutes);

// Serve published sites by subdomain
app.get('/site/:subdomain', async (req, res) => {
  try {
    const Site = require('./models/Site');
    const site = await Site.findOne({ subdomain: req.params.subdomain, published: true });
    if (!site) return res.status(404).send('<h1>Site not found</h1>');
    res.send(generateSiteHTML(site));
  } catch (err) {
    res.status(500).send('Server error');
  }
});

function generateSiteHTML(site) {
  const pages = site.pages || [];
  const settings = site.settings || {};
  const primaryColor = settings.primaryColor || '#6c63ff';
  const fontFamily = settings.fontFamily || 'Syne, sans-serif';
  const bgColor = settings.bgColor || '#ffffff';
  const textColor = settings.textColor || '#111111';

  let blocksHTML = '';
  const firstPage = pages[0] || { blocks: [] };

  for (const block of (firstPage.blocks || [])) {
    blocksHTML += renderBlock(block, primaryColor);
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${site.name}</title>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet">
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family: ${fontFamily}; background: ${bgColor}; color: ${textColor}; }
  img { max-width:100%; height:auto; }
  a { color: ${primaryColor}; }
</style>
</head>
<body>
${blocksHTML}
</body>
</html>`;
}

function renderBlock(block, color) {
  const s = block.styles || {};
  const styleStr = Object.entries(s).map(([k,v]) => `${k.replace(/([A-Z])/g, '-$1').toLowerCase()}:${v}`).join(';');

  switch (block.type) {
    case 'hero':
      return `<section style="padding:100px 40px;text-align:center;background:${block.content?.bgColor||color+'15'};${styleStr}">
        ${block.content?.image ? `<img src="${block.content.image}" style="width:120px;height:120px;border-radius:50%;object-fit:cover;margin-bottom:24px">` : ''}
        <h1 style="font-size:clamp(36px,6vw,64px);font-weight:900;margin-bottom:16px;color:${block.content?.titleColor||'inherit'}">${block.content?.title || 'Welcome'}</h1>
        <p style="font-size:18px;color:#666;margin-bottom:32px;max-width:600px;margin-left:auto;margin-right:auto">${block.content?.subtitle || ''}</p>
        ${block.content?.btnText ? `<a href="${block.content?.btnLink||'#'}" style="background:${color};color:white;padding:14px 32px;border-radius:8px;text-decoration:none;font-weight:700;font-size:16px">${block.content.btnText}</a>` : ''}
      </section>`;

    case 'text':
      return `<section style="padding:60px 40px;max-width:800px;margin:0 auto;${styleStr}">
        ${block.content?.heading ? `<h2 style="font-size:32px;font-weight:800;margin-bottom:16px">${block.content.heading}</h2>` : ''}
        <p style="line-height:1.8;color:#444;font-size:16px">${block.content?.text || ''}</p>
      </section>`;

    case 'image':
      return `<section style="padding:40px;text-align:center;${styleStr}">
        <img src="${block.content?.src || ''}" alt="${block.content?.alt || ''}" style="max-width:100%;border-radius:12px;box-shadow:0 8px 32px rgba(0,0,0,.1)">
        ${block.content?.caption ? `<p style="margin-top:12px;color:#888;font-size:14px">${block.content.caption}</p>` : ''}
      </section>`;

    case 'gallery':
      const imgs = block.content?.images || [];
      return `<section style="padding:60px 40px;${styleStr}">
        ${block.content?.heading ? `<h2 style="font-size:28px;font-weight:800;text-align:center;margin-bottom:32px">${block.content.heading}</h2>` : ''}
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px;max-width:1100px;margin:0 auto">
          ${imgs.map(img => `<img src="${img}" style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px">`).join('')}
        </div>
      </section>`;

    case 'contact':
      return `<section style="padding:80px 40px;background:#f8f8f8;${styleStr}">
        <div style="max-width:600px;margin:0 auto;text-align:center">
          <h2 style="font-size:32px;font-weight:800;margin-bottom:12px">${block.content?.heading || 'Contact'}</h2>
          <p style="color:#666;margin-bottom:32px">${block.content?.subtext || ''}</p>
          <div style="background:white;border-radius:16px;padding:32px;box-shadow:0 4px 20px rgba(0,0,0,.06)">
            <input placeholder="Your Name" style="width:100%;padding:12px 16px;border:1px solid #ddd;border-radius:8px;font-size:14px;margin-bottom:12px"><br>
            <input placeholder="Email" style="width:100%;padding:12px 16px;border:1px solid #ddd;border-radius:8px;font-size:14px;margin-bottom:12px"><br>
            <textarea placeholder="Message" rows="4" style="width:100%;padding:12px 16px;border:1px solid #ddd;border-radius:8px;font-size:14px;margin-bottom:16px;resize:vertical"></textarea><br>
            <button style="background:${color};color:white;border:none;padding:14px 32px;border-radius:8px;font-weight:700;cursor:pointer;font-size:16px;width:100%">${block.content?.btnText || 'Send Message'}</button>
          </div>
        </div>
      </section>`;

    case 'navbar':
      return `<nav style="padding:18px 40px;display:flex;justify-content:space-between;align-items:center;background:${block.content?.bgColor||'#fff'};box-shadow:0 1px 8px rgba(0,0,0,.06);${styleStr}">
        <strong style="font-size:20px;color:${color}">${block.content?.logo || 'My Site'}</strong>
        <div style="display:flex;gap:24px">
          ${(block.content?.links||[]).map(l => `<a href="${l.url||'#'}" style="color:#444;text-decoration:none;font-weight:500">${l.label}</a>`).join('')}
        </div>
      </nav>`;

    case 'footer':
      return `<footer style="padding:40px;background:#111;color:#aaa;text-align:center;${styleStr}">
        <p>${block.content?.text || '© 2025 All rights reserved'}</p>
      </footer>`;

    case 'video':
      return `<section style="padding:60px 40px;text-align:center;${styleStr}">
        ${block.content?.heading ? `<h2 style="font-size:28px;font-weight:800;margin-bottom:24px">${block.content.heading}</h2>` : ''}
        <video src="${block.content?.src||''}" controls style="max-width:100%;border-radius:12px;box-shadow:0 8px 32px rgba(0,0,0,.1)"></video>
      </section>`;

    default:
      return '';
  }
}

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sitebuilder')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.log('⚠️  MongoDB error (run without DB):', err.message));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));

module.exports = app;
