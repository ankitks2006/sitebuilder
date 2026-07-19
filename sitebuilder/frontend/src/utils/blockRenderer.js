// Generates the full preview HTML for a site
export function buildPreviewHTML(site) {
  if (!site) return '';
  const settings = site.settings || {};
  const color = settings.primaryColor || '#6c63ff';
  const bg = settings.bgColor || '#ffffff';
  const text = settings.textColor || '#111111';
  const font = settings.fontFamily || 'Syne, sans-serif';
  const page = (site.pages || [])[0] || { blocks: [] };

  const blocksHTML = (page.blocks || []).map(b => renderBlock(b, color)).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escH(site.name || 'My Site')}</title>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:${font};background:${bg};color:${text};line-height:1.5;overflow-x:hidden}
img{max-width:100%;height:auto;display:block}
a{color:${color};text-decoration:none;transition:opacity .2s}
a:hover{opacity:0.8}
input,textarea{width:100%;padding:12px 16px;border:1px solid #ddd;border-radius:8px;font-size:14px;margin-bottom:12px;font-family:inherit;outline:none;background:#fff}
input:focus,textarea:focus{border-color:${color};box-shadow:0 0 0 2px ${color}22}
button{cursor:pointer;font-family:inherit}

/* Desktop Defaults */
.nav-menu { display:flex; gap:32px; align-items:center; }
.nav-link { 
  color:#444; 
  font-weight:600; 
  font-size:15px; 
  transition:all .3s ease; 
  position: relative;
  padding: 4px 0;
}
.nav-link::after {
  content: '';
  position: absolute;
  width: 0;
  height: 2px;
  bottom: 0;
  left: 0;
  background-color: ${color};
  transition: width 0.3s ease;
}
.nav-link:hover { color: ${color}; }
.nav-link:hover::after { width: 100%; }
.menu-toggle, .hamburger { display: none; }
.nav-content {
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Next-Level Animations & Effects */
.perspective-container { perspective: 1000px; }
.card-3d {
  transition: transform 0.5s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.5s ease;
  transform-style: preserve-3d;
}
.card-3d:hover {
  transform: rotateX(8deg) rotateY(12deg) translateZ(20px);
  box-shadow: 0 40px 80px rgba(0,0,0,0.3);
}
.glass-panel {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.2);
}
.featured-border {
  border: 2px solid ${color} !important;
  box-shadow: 0 0 30px ${color}44 !important;
}

/* FAQ Accordion */
.faq-item { border-bottom: 1px solid rgba(0,0,0,0.06); padding: 10px 0; }
.faq-q { cursor: pointer; font-weight: 700; padding: 15px 0; display: flex; justify-content: space-between; align-items: center; }
.faq-a { max-height: 0; overflow: hidden; transition: max-height 0.3s ease-out; color: #666; font-size: 15px; }
.faq-toggle:checked ~ .faq-a { max-height: 200px; padding-bottom: 20px; }
.faq-toggle { display: none; }
.faq-icon { transition: transform 0.3s; }
.faq-toggle:checked ~ .faq-q .faq-icon { transform: rotate(45deg); color: ${color}; }

/* Interaction Overlays */
[data-block-id] {
  position: relative;
  cursor: pointer;
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}
[data-block-id]:hover {
  box-shadow: inset 0 0 0 2px ${color}, 0 0 15px ${color}33 !important;
  z-index: 50;
}
[data-block-id]::after {
  content: 'Click to Edit';
  position: absolute;
  top: 10px;
  right: 10px;
  background: ${color};
  color: white;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  opacity: 0;
  transition: opacity 0.2s;
  pointer-events: none;
  z-index: 60;
}
[data-block-id]:hover::after {
  opacity: 1;
}

/* Responsiveness */
@media (max-width: 768px) {
  .section-padding { padding: 60px 24px !important; }
  .grid-split { grid-template-columns: 1fr !important; gap: 40px !important; text-align: center !important; }
  .grid-split div { text-align: center !important; }
  
  /* Mobile Menu Sidebar */
  .hamburger { 
    display: block; 
    font-size: 26px; 
    cursor: pointer; 
    z-index: 1001; 
    padding: 10px;
    user-select: none;
    transition: transform 0.3s ease;
  }
  .nav-menu {
    position: fixed;
    top: 0;
    right: -100%;
    width: 320px;
    height: 100vh;
    background: white;
    flex-direction: column;
    padding: 120px 40px;
    gap: 32px;
    box-shadow: -15px 0 40px rgba(0,0,0,0.15);
    transition: right 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    z-index: 1000;
    align-items: flex-start !important;
  }
  .menu-toggle:checked ~ .nav-menu { right: 0; }
  .menu-toggle:checked ~ .hamburger { color: ${color}; transform: rotate(90deg); }
  .nav-link { font-size: 20px; width: 100%; border-bottom: 1px solid #f0f0f0; padding-bottom: 12px; }
  .nav-link::after { display: none; }

  .hero-title { font-size: 42px !important; }
  .hero-subtitle { font-size: 18px !important; }
  .footer-grid { grid-template-columns: 1fr !important; gap: 40px !important; text-align: center !important; }
  .footer-socials { justify-content: center !important; }
  .nav-container { padding: 14px 24px !important; }
}
</style>
</head>
<body>${blocksHTML}
<script>
  // Block Interaction Script
  document.body.addEventListener('click', (e) => {
    const block = e.target.closest('[data-block-id]');
    if (block) {
      window.parent.postMessage({
        type: 'SELECT_BLOCK',
        id: block.getAttribute('data-block-id')
      }, '*');
    }
  }, true);

  // Prevent link navigation during editing
  document.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', e => e.preventDefault());
  });
</script>
</body>
</html>`;
}

function escH(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function getElStyle(settings = {}) {
  let s = '';
  if (settings.align) s += `text-align:${settings.align};width:100%;`;
  if (settings.marginTop) s += `margin-top:${settings.marginTop};`;
  if (settings.marginBottom) s += `margin-bottom:${settings.marginBottom};`;
  return s;
}

export function renderBlock(block, color = '#6c63ff') {
  const c = block.content || {};
  const s = block.styles || {};
  const styleStr = styleObjToStr(s);

  switch (block.type) {
    case 'navbar': {
      const links = (c.links || []).map(l =>
        `<a href="${escH(l.url||'#')}" class="nav-link">${escH(l.label||'')}</a>`
      ).join('');
      const navId = `nav_${block.id.slice(0,8)}`;
      return `<nav data-block-id="${block.id}" class="nav-container" style="padding:18px 48px;display:flex;background:${c.bgColor||'#fff'};box-shadow:0 1px 12px rgba(0,0,0,.06);position:sticky;top:0;z-index:100;${styleStr}">
        <div class="nav-content">
          <strong style="font-size:22px;color:${color};font-weight:900">${escH(c.logo||'My Site')}</strong>
          <input type="checkbox" id="${navId}" class="menu-toggle">
          <label for="${navId}" class="hamburger">☰</label>
          <div class="nav-menu">${links}</div>
        </div>
      </nav>`;
    }

    case 'hero': {
      const isSplit = c.layout === 'split';
      const bgStyle = c.bgImage 
        ? `background: linear-gradient(rgba(0,0,0,${c.overlayOpacity || 0.4}), rgba(0,0,0,${c.overlayOpacity || 0.4})), url(${c.bgImage}); background-size: cover; background-position: center; color: white;` 
        : `background: ${c.bgColor || color + '12'};`;
      
      const contentHTML = `
        <div style="${getElStyle(c.secondarySettings)}">
          ${c.secondaryImage ? `<img src="${escH(c.secondaryImage)}" style="width:100px;margin-bottom:20px;border-radius:12px;${c.layout === 'center' ? 'margin-inline:auto' : ''}">` : ''}
        </div>
        <h1 class="hero-title" style="font-size:clamp(36px,6vw,72px);font-weight:900;margin-bottom:20px;line-height:1;letter-spacing:-0.03em;${getElStyle(c.titleSettings)}">${escH(c.title || 'Welcome')}</h1>
        <p class="hero-subtitle" style="font-size:clamp(18px,2vw,22px);opacity:0.9;margin-bottom:40px;max-width:600px;line-height:1.6;${isSplit ? '' : 'margin-inline:auto'};${getElStyle(c.subtitleSettings)}">${escH(c.subtitle || '')}</p>
        
        ${c.showSearch ? `
          <div style="background:white;padding:8px;border-radius:100px;display:flex;gap:10px;box-shadow:0 10px 40px rgba(0,0,0,0.1);max-width:600px;${isSplit ? '' : 'margin-inline:auto'};margin-bottom:40px;border:1px solid #eee">
            <input placeholder="Location, Property Type..." style="border:none;margin-bottom:0;padding:12px 24px;flex:1;background:transparent">
            <button style="background:${color};color:white;padding:12px 30px;border-radius:100px;border:none;font-weight:800">Search</button>
          </div>
        ` : ''}

        <div style="display:flex;gap:16px;${isSplit ? '' : 'justify-content:center'};${getElStyle(c.buttonSettings)}">
          ${c.btnText ? `<a href="${escH(c.btnLink || '#')}" style="background:${color};color:white;padding:18px 44px;border-radius:100px;font-weight:800;font-size:16px;display:inline-block;box-shadow:0 10px 20px ${color}44">${escH(c.btnText)}</a>` : ''}
        </div>
      `;

      if (isSplit) {
        return `<section data-block-id="${block.id}" class="section-padding" style="padding:120px 60px;${bgStyle};${styleStr}">
          <div class="grid-split" style="max-width:1200px;margin:0 auto;display:grid;grid-template-columns:1.2fr 1fr;gap:60px;align-items:center">
            <div style="text-align:left">${contentHTML}</div>
            <div style="position:relative">
               <img src="${escH(c.sideImage || c.image || '')}" style="width:100%;border-radius:32px;box-shadow:0 40px 80px rgba(0,0,0,0.3)">
            </div>
          </div>
        </section>`;
      }

      return `<section data-block-id="${block.id}" class="section-padding" style="padding:160px 24px;text-align:center;${bgStyle};${styleStr}">
        <div style="max-width:900px;margin:0 auto">${contentHTML}</div>
      </section>`;
    }

    case 'text': {
      return `<section data-block-id="${block.id}" class="section-padding" style="padding:80px 48px;max-width:860px;margin:0 auto;${styleStr}">
        ${c.heading ? `<h2 style="font-size:clamp(24px,4vw,38px);font-weight:800;margin-bottom:20px;line-height:1.2;${getElStyle(c.headingSettings)}">${escH(c.heading)}</h2>` : ''}
        <p style="line-height:1.85;color:#555;font-size:17px;white-space:pre-wrap;${getElStyle(c.textSettings)}">${escH(c.text||'')}</p>
      </section>`;
    }

    case 'image': {
      return `<section data-block-id="${block.id}" style="padding:60px 48px;text-align:center;${styleStr}">
        <div style="${getElStyle(c.imageSettings)}">
          <img src="${escH(c.src||'')}" alt="${escH(c.alt||'')}" style="max-width:900px;width:100%;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.12);${c.imageSettings?.align === 'center' ? 'margin-inline:auto' : ''}">
        </div>
        ${c.caption ? `<p style="margin-top:14px;color:#888;font-size:14px;${getElStyle(c.imageSettings)}">${escH(c.caption)}</p>` : ''}
      </section>`;
    }

    case 'video': {
      return `<section data-block-id="${block.id}" style="padding:60px 48px;text-align:center;${styleStr}">
        ${c.heading ? `<h2 style="font-size:28px;font-weight:800;margin-bottom:28px">${escH(c.heading)}</h2>` : ''}
        <video src="${escH(c.src||'')}" controls style="max-width:900px;width:100%;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.12)"></video>
      </section>`;
    }

    case 'gallery': {
      const imgs = c.images || [];
      const cols = c.cols || 3;
      const imgHTML = imgs.length
        ? imgs.map(img => `<img src="${escH(img)}" style="width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;transition:transform .2s" onmouseover="this.style.transform='scale(1.03)'" onmouseout="this.style.transform='scale(1)'">`).join('')
        : '<p style="color:#aaa;text-align:center;padding:40px">No images added yet</p>';
      return `<section data-block-id="${block.id}" style="padding:80px 48px;${styleStr}">
        ${c.heading ? `<h2 style="font-size:clamp(22px,4vw,36px);font-weight:800;text-align:center;margin-bottom:40px">${escH(c.heading)}</h2>` : ''}
        <div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:16px;max-width:1100px;margin:0 auto">${imgHTML}</div>
      </section>`;
    }

    case 'features': {
      const items = c.items || [];
      return `<section data-block-id="${block.id}" class="section-padding" style="padding:80px 48px;background:${c.bgColor||'#f9f9f9'};${styleStr}">
        ${c.heading ? `<h2 style="font-size:clamp(22px,4vw,36px);font-weight:800;text-align:center;margin-bottom:12px">${escH(c.heading)}</h2>` : ''}
        <p style="text-align:center;color:#666;margin-bottom:48px;font-size:16px">${escH(c.subtext || '')}</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px;max-width:1100px;margin:0 auto">
          ${items.map(it => `<div style="background:white;border-radius:16px;padding:28px;box-shadow:0 4px 16px rgba(0,0,0,.06)">
            <div style="font-size:36px;margin-bottom:14px">${escH(it.icon||'⭐')}</div>
            <h3 style="font-weight:700;font-size:18px;margin-bottom:10px">${escH(it.title||'')}</h3>
            <p style="color:#666;line-height:1.7;font-size:14px">${escH(it.desc||'')}</p>
          </div>`).join('')}
        </div>
      </section>`;
    }

    case 'contact': {
      const isSplit = c.layout === 'split';
      const infoHTML = `
        <div style="text-align:left">
          <h2 style="font-size:32px;font-weight:800;margin-bottom:16px">${escH(c.heading || 'Get In Touch')}</h2>
          <p style="color:#666;margin-bottom:32px;line-height:1.6">${escH(c.subtext || '')}</p>
          <div style="display:grid;gap:20px;margin-bottom:40px">
            ${c.address ? `<div style="display:flex;gap:12px;font-size:15px"><span style="font-size:20px">📍</span> <div><strong>Address</strong><br>${escH(c.address)}</div></div>` : ''}
            ${c.phone ? `<div style="display:flex;gap:12px;font-size:15px"><span style="font-size:20px">📞</span> <div><strong>Phone</strong><br>${escH(c.phone)}</div></div>` : ''}
            ${c.hours ? `<div style="display:flex;gap:12px;font-size:15px"><span style="font-size:20px">🕒</span> <div><strong>Hours</strong><br>${escH(c.hours)}</div></div>` : ''}
          </div>
          ${c.mapEmbed ? `<div style="border-radius:16px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,0.1)">
            <iframe src="${escH(c.mapEmbed)}" width="100%" height="250" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
          </div>` : ''}
        </div>
      `;

      const formHTML = `
        <div style="background:white;border-radius:24px;padding:40px;box-shadow:0 20px 50px rgba(0,0,0,0.1);${getElStyle(c.formSettings)}">
          <input placeholder="Your Name">
          <input placeholder="Email Address" type="email">
          <textarea placeholder="Your Message" rows="4" style="resize:vertical"></textarea>
          <button style="background:${color};color:white;border:none;padding:18px;border-radius:12px;font-weight:800;cursor:pointer;font-size:16px;width:100%">${escH(c.btnText || 'Send Message')}</button>
        </div>
      `;

      return `<section data-block-id="${block.id}" class="section-padding" style="padding:100px 48px;background:${c.bgColor || '#fcfcfc'};${styleStr}">
        <div style="max-width:1100px;margin:0 auto">
          ${isSplit 
            ? `<div class="grid-split" style="display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:start">
                <div style="${getElStyle(c.headingSettings)}">${infoHTML}</div> 
                ${formHTML}
              </div>`
            : `<div style="max-width:640px;margin:0 auto;text-align:center">
                <div style="${getElStyle(c.headingSettings)}">${infoHTML}</div> 
                <div style="margin-top:40px">${formHTML}</div>
              </div>`
          }
        </div>
      </section>`;
    }

    case 'divider': {
      return `<div style="padding:${c.padding||'20px'} 48px;${styleStr}">
        <hr style="border:none;height:${c.thickness||'1px'};background:${c.color||'#e0e0e0'}">
      </div>`;
    }

    case 'spacer': {
      return `<div style="height:${c.height||'60px'};${styleStr}"></div>`;
    }

    case 'footer': {
      const columns = c.columns || [];
      const socials = c.socials || [];
      return `<footer data-block-id="${block.id}" class="section-padding" style="padding:80px 60px;background:${c.bgColor || '#0a0a0f'};color:#eee;${styleStr}">
        <div class="footer-grid" style="max-width:1200px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:60px">
          <div>
            <strong style="font-size:24px;color:${color};font-weight:900;display:block;margin-bottom:20px">${escH(c.logo || 'My Site')}</strong>
            <p style="color:#888;line-height:1.6;font-size:15px;margin-bottom:24px">${escH(c.description || 'Building the future of the web.')}</p>
            <div class="footer-socials" style="display:flex;gap:16px">
              ${socials.map(s => `<a href="${s.url}" style="font-size:20px;opacity:0.7"><span>${s.icon || '🔗'}</span></a>`).join('')}
            </div>
          </div>
          ${columns.map(col => `
            <div>
              <h4 style="font-size:16px;font-weight:800;margin-bottom:24px;text-transform:uppercase;letter-spacing:0.1em">${escH(col.title)}</h4>
              <ul style="list-style:none;display:grid;gap:12px">
                ${(col.links || []).map(l => `<li><a href="${l.url}" style="color:#888;font-size:15px;text-decoration:none">${escH(l.label)}</a></li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
        <div style="max-width:1200px;margin:60px auto 0;padding-top:40px;border-top:1px solid rgba(255,255,255,0.05);display:flex;justify-content:space-between;align-items:center;color:#666;font-size:14px">
           <div>${escH(c.text || '© 2025 All rights reserved')}</div>
           <div style="display:flex;gap:24px">
             <span>Privacy Policy</span>
             <span>Terms of Service</span>
           </div>
        </div>
      </footer>`;
    }

    case 'card3d': {
      const items = c.items || [];
      return `<section data-block-id="${block.id}" class="section-padding perspective-container" style="padding:100px 48px;background:${c.bgColor || '#fcfcfc'};${styleStr}">
        <div style="max-width:1200px;margin:0 auto">
          ${c.heading ? `<h2 style="font-size:clamp(28px,5vw,48px);font-weight:900;text-align:center;margin-bottom:60px;letter-spacing:-0.03em;${getElStyle(c.headingSettings)}">${escH(c.heading)}</h2>` : ''}
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(300px, 1fr));gap:40px">
            ${items.map(it => `
              <div class="card-3d" style="background:#fff;border-radius:24px;padding:48px;border:1px solid #f0f0f0;display:flex;flex-direction:column;gap:20px;height:100%">
                <div style="font-size:48px;background: ${it.color || color}15;width:80px;height:80px;border-radius:20px;display:flex;align-items:center;justify-content:center;color:${it.color || color}">${escH(it.icon || '⭐')}</div>
                <h3 style="font-size:24px;font-weight:800;color:#111">${escH(it.title)}</h3>
                <p style="color:#666;line-height:1.7;font-size:16px">${escH(it.desc)}</p>
                <div style="margin-top:auto">
                   <a href="#" style="color:${it.color || color};font-weight:800;font-size:14px;text-transform:uppercase;letter-spacing:0.05em">Learn More →</a>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>`;
    }

    case 'pricing': {
      const tiers = c.tiers || [];
      const isDark = c.theme === 'dark';
      return `<section data-block-id="${block.id}" class="section-padding" style="padding:100px 24px;background:${isDark ? '#0a0a0f' : '#f8f8fb'};color:${isDark ? '#fff' : '#111'};${styleStr}">
        <div style="max-width:1100px;margin:0 auto">
          ${c.heading ? `<h2 style="font-size:clamp(28px,5vw,48px);font-weight:900;text-align:center;margin-bottom:60px;${getElStyle(c.headingSettings)}">${escH(c.heading)}</h2>` : ''}
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:32px;align-items:center">
            ${tiers.map(t => `
              <div class="${isDark ? 'glass-panel' : ''} ${t.featured ? 'featured-border' : ''}" style="background:${isDark ? 'rgba(255,255,255,0.03)' : '#fff'};border-radius:24px;padding:40px;position:relative;${t.featured ? 'transform:scale(1.05);z-index:2' : ''}">
                ${t.featured ? `<div style="position:absolute;top:-15px;left:50%;transform:translateX(-50%);background:${color};color:white;padding:4px 16px;border-radius:100px;font-size:12px;font-weight:800;text-transform:uppercase">Best Value</div>` : ''}
                <div style="font-size:16px;font-weight:800;text-transform:uppercase;letter-spacing:0.1em;opacity:0.7;margin-bottom:12px">${escH(t.name)}</div>
                <div style="font-size:48px;font-weight:900;margin-bottom:8px">$${escH(t.price)}<span style="font-size:18px;opacity:0.6;font-weight:400">/mo</span></div>
                <p style="font-size:14px;opacity:0.8;margin-bottom:32px;min-height:40px">${escH(t.desc)}</p>
                <div style="border-top:1px solid rgba(0,0,0,0.06);padding:32px 0;display:grid;gap:12px">
                  ${(t.features || []).map(f => `<div style="display:flex;gap:10px;font-size:14px;align-items:center"><span style="color:${color}">✓</span> ${escH(f)}</div>`).join('')}
                </div>
                <a href="#" style="display:block;text-align:center;background:${t.featured ? color : (isDark ? '#fff' : '#111')};color:${t.featured ? '#fff' : (isDark ? '#000' : '#fff')};padding:14px;border-radius:12px;font-weight:800;text-decoration:none;transition:transform .2s">
                  ${escH(t.btnText || 'Choose Plan')}
                </a>
              </div>
            `).join('')}
          </div>
        </div>
      </section>`;
    }

    case 'faq': {
      const items = c.items || [];
      return `<section data-block-id="${block.id}" class="section-padding" style="padding:100px 48px;background:${c.bgColor || '#fff'};${styleStr}">
        <div style="max-width:800px;margin:0 auto">
          ${c.heading ? `<h2 style="font-size:clamp(22px,4vw,36px);font-weight:800;text-align:center;margin-bottom:50px;${getElStyle(c.headingSettings)}">${escH(c.heading)}</h2>` : ''}
          <div>
            ${items.map((it, i) => {
              const fid = `faq_${block.id}_${i}`;
              return `
              <div class="faq-item">
                <input type="checkbox" id="${fid}" class="faq-toggle">
                <label for="${fid}" class="faq-q">
                  ${escH(it.q)}
                  <span class="faq-icon" style="font-size:24px;font-weight:300">+</span>
                </label>
                <div class="faq-a">${escH(it.a)}</div>
              </div>
              `;
            }).join('')}
          </div>
        </div>
      </section>`;
    }

    case 'properties': {
      const items = c.items || [];
      return `<section data-block-id="${block.id}" class="section-padding" style="padding:100px 24px;background:${c.bgColor || '#f8f8fb'};${styleStr}">
        <div style="max-width:1200px;margin:0 auto">
          ${c.heading ? `<h2 style="font-size:clamp(28px,5vw,48px);font-weight:900;text-align:center;margin-bottom:60px;${getElStyle(c.headingSettings)}">${escH(c.heading)}</h2>` : ''}
          <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(320px, 1fr));gap:32px">
            ${items.map(it => `
              <div style="background:white;border-radius:24px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,0.05);transition:transform 0.3s" onmouseover="this.style.transform='translateY(-10px)'" onmouseout="this.style.transform='translateY(0)'">
                <div style="position:relative;height:240px">
                  <img src="${escH(it.image)}" style="width:100%;height:100%;object-fit:cover">
                  <div style="position:absolute;top:15px;left:15px;background:${color};color:white;padding:4px 12px;border-radius:100px;font-size:11px;font-weight:800;text-transform:uppercase">${escH(it.status)}</div>
                </div>
                <div style="padding:24px">
                  <div style="font-size:20px;font-weight:800;margin-bottom:8px;color:#111">${escH(it.title)}</div>
                  <div style="display:flex;align-items:center;gap:6px;color:#666;font-size:14px;margin-bottom:20px">
                    <span>📍</span> ${escH(it.location)}
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;padding-top:20px;border-top:1px solid #f0f0f0">
                    <div style="font-size:18px;font-weight:900;color:${color}">${escH(it.price)}</div>
                    <a href="#" style="font-weight:700;font-size:14px;color:#111">View Details →</a>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>`;
    }

    case 'stats': {
      const items = c.items || [];
      return `<section data-block-id="${block.id}" class="section-padding" style="padding:100px 48px;background:${c.bgColor || color};color:${c.textColor || '#fff'};${styleStr}">
        <div style="max-width:1100px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:40px;text-align:center">
          ${items.map(it => `
            <div>
              <div style="font-size:clamp(36px,6vw,56px);font-weight:900;margin-bottom:8px">${escH(it.value)}<span style="font-size:0.6em;opacity:0.8">+</span></div>
              <div style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;opacity:0.8">${escH(it.label)}</div>
            </div>
          `).join('')}
        </div>
      </section>`;
    }

    case 'prop_cats': {
      const items = c.items || [];
      return `<section data-block-id="${block.id}" class="section-padding" style="padding:100px 48px;background:${c.bgColor || '#fff'};${styleStr}">
        <div style="max-width:1100px;margin:0 auto">
          ${c.heading ? `<h2 style="font-size:clamp(22px,4vw,36px);font-weight:800;text-align:center;margin-bottom:60px;${getElStyle(c.headingSettings)}">${escH(c.heading)}</h2>` : ''}
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:40px">
            ${items.map(it => `
              <div style="text-align:center;width:140px">
                <div style="width:120px;height:120px;background:#f8f9fa;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:48px;margin:0 auto 16px;border:1px solid #eee;cursor:pointer;transition:all 0.3s" onmouseover="this.style.borderColor='${color}';this.style.background='${color}10'" onmouseout="this.style.borderColor='#eee';this.style.background='#f8f9fa'">
                  ${escH(it.icon)}
                </div>
                <div style="font-weight:800;font-size:16px">${escH(it.label)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>`;
    }

    default:
      return `<div style="padding:20px;background:#ff000010;color:#f00;font-size:12px">Unknown block: ${block.type}</div>`;
  }
}

function styleObjToStr(obj) {
  return Object.entries(obj || {})
    .map(([k, v]) => `${k.replace(/([A-Z])/g, c => '-' + c.toLowerCase())}:${v}`)
    .join(';');
}
