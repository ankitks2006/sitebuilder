# 🚀 BuildFlow — Website Builder

A full-stack website builder with drag-and-drop editor, Cloudinary media uploads, and subdomain deployment.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, @hello-pangea/dnd (drag-drop), react-router-dom, axios |
| Backend | Node.js, Express.js |
| Database | MongoDB (local) + Mongoose |
| Media | Cloudinary (images + videos) |
| Auth | JWT (jsonwebtoken + bcryptjs) |

---

## 📁 Project Structure

```
sitebuilder/
├── backend/
│   ├── models/         # User, Site, Media (Mongoose)
│   ├── routes/         # auth, sites, media, templates
│   ├── middleware/     # JWT auth middleware
│   ├── server.js       # Express app + site renderer
│   └── .env            # Config (edit this!)
└── frontend/
    └── src/
        ├── pages/          # Landing, Login, Register, Dashboard, Editor
        ├── components/
        │   └── editor/     # BlockPalette, BlockSettings, MediaLibrary,
        │                     SiteSettings, DeployModal
        ├── context/        # AuthContext
        └── utils/          # api.js, blockRenderer.js
```

---

## ⚙️ Setup

### 1. Prerequisites

- **Node.js** v16+ — https://nodejs.org
- **MongoDB** — https://www.mongodb.com/try/download/community
- **Cloudinary account** (free) — https://cloudinary.com

### 2. Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 3. Configure environment

Edit `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sitebuilder
JWT_SECRET=change_this_to_a_long_random_string

# Get these from https://cloudinary.com > Dashboard
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

FRONTEND_URL=http://localhost:3000
```

> **Note:** If Cloudinary isn't configured, uploads still work using base64 data URLs stored in MongoDB (fine for development, not for production).

### 4. Start MongoDB

```bash
# macOS (Homebrew)
brew services start mongodb-community

# Ubuntu/Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

### 5. Run the app

**Option A — One command (recommended):**
```bash
bash start.sh
```

**Option B — Separately:**
```bash
# Terminal 1
cd backend && npm start

# Terminal 2
cd frontend && npm start
```

Open **http://localhost:3000** in your browser.

---

## 🎯 Features

### Editor
- **11 block types**: Navbar, Hero, Text, Image, Video, Gallery, Features, Contact, Divider, Spacer, Footer
- **Drag & drop** reorder blocks (left panel block list)
- **Click to select** any block → edit content in right panel
- **Move up/down** with arrow buttons
- **Duplicate** blocks
- **Delete** blocks
- **Live preview** updates in real-time as you edit
- **Desktop / Tablet / Mobile** preview modes

### Block Settings (right panel)
- Edit all content fields for each block type
- Pick colors with color picker
- Select images/videos from your media library
- Style tab: custom background, padding, text align, border radius

### Site Settings (left panel)
- Primary accent color
- Page background & text color
- Font family

### Media Library (left panel)
- Drag-and-drop or click to upload images/videos
- Cloudinary CDN storage (or base64 fallback)
- Copy URL, delete

### Deployment
- Check subdomain availability in real-time
- Animated deploy steps
- Published site served at: `http://localhost:5000/site/<subdomain>`

---

## 🌐 Block Types

| Block | Description |
|-------|-------------|
| **Navbar** | Sticky top nav with logo + links |
| **Hero** | Full-width headline section with image, subtitle, CTA button |
| **Text** | Heading + paragraph body |
| **Image** | Single image with caption |
| **Video** | Video player (upload or URL) |
| **Gallery** | Photo grid (2/3/4 columns) |
| **Features** | Icon + title + desc cards grid |
| **Contact** | Contact form section |
| **Divider** | Horizontal rule |
| **Spacer** | Empty vertical space |
| **Footer** | Footer with text + links |

---

## 🔑 API Endpoints

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me

GET    /api/sites              # list user's sites
POST   /api/sites              # create site
GET    /api/sites/:id          # get single site
PUT    /api/sites/:id          # update/save site
DELETE /api/sites/:id          # delete site
POST   /api/sites/:id/publish  # deploy with subdomain
GET    /api/sites/check/:sub   # check subdomain availability

GET    /api/media              # list media
POST   /api/media/upload       # upload files (multipart)
DELETE /api/media/:id          # delete media

GET    /api/templates          # list templates

GET    /site/:subdomain        # serve published site (HTML)
```

---

## 🔧 Production Deployment

For real subdomain routing (`*.yourdomain.com`):

1. Point a wildcard DNS record to your server IP:
   ```
   *.yourdomain.com  →  A  →  YOUR_SERVER_IP
   ```

2. Use nginx to route subdomains to your Express server:
   ```nginx
   server {
     server_name ~^(?<sub>.+)\.yourdomain\.com$;
     location / {
       proxy_pass http://localhost:5000;
     }
   }
   ```

3. Get a wildcard SSL cert from Let's Encrypt:
   ```bash
   certbot certonly --dns-cloudflare -d "*.yourdomain.com"
   ```

4. Update `FRONTEND_URL` and your domain references in `.env`.
