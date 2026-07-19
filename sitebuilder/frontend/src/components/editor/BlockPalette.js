import React from 'react';

export const BLOCK_TYPES = [
  { type: 'navbar',   label: 'Navbar',    icon: '☰', desc: 'Top navigation bar' },
  { type: 'hero',     label: 'Hero',      icon: '⭐', desc: 'Big headline section' },
  { type: 'text',     label: 'Text',      icon: '📝', desc: 'Heading + paragraph' },
  { type: 'image',    label: 'Image',     icon: '🖼', desc: 'Single image block' },
  { type: 'video',    label: 'Video',     icon: '🎥', desc: 'Video embed/upload' },
  { type: 'gallery',  label: 'Gallery',   icon: '🎞', desc: 'Photo grid gallery' },
  { type: 'features', label: 'Features',  icon: '✨', desc: 'Feature cards grid' },
  { type: 'card3d',   label: '3D Cards',  icon: '🧊', desc: 'Floating 3D hover effects' },
  { type: 'pricing',  label: 'Pricing',   icon: '💰', desc: 'Glassmorphic price tiers' },
  { type: 'faq',      label: 'FAQ',       icon: '❓', desc: 'Interactive accordion' },
  { type: 'properties', label: 'Properties', icon: '🏠', desc: 'Real estate listings grid' },
  { type: 'stats',     label: 'Business Stats', icon: '📊', desc: 'Experience/Impact numbers' },
  { type: 'prop_cats', label: 'Categories', icon: '🔘', desc: 'Circular property types' },
  { type: 'contact',  label: 'Contact',   icon: '📬', desc: 'Contact form section' },
  { type: 'divider',  label: 'Divider',   icon: '─',  desc: 'Horizontal line' },
  { type: 'spacer',   label: 'Spacer',    icon: '⬜', desc: 'Empty space block' },
  { type: 'footer',   label: 'Footer',    icon: '🔻', desc: 'Page footer' },
];

export const DEFAULT_CONTENT = {
  navbar:   { logo: 'BuildFlow', links: [{ label: 'Home', url: '#' }, { label: 'Features', url: '#features' }, { label: 'Pricing', url: '#pricing' }], bgColor: '#ffffff' },
  hero:     { 
    title: 'The Future of Web Creation', 
    subtitle: 'Launch a stunning, high-performance website in minutes with our intuitive no-code engine.', 
    btnText: 'Start Building Free', 
    btnLink: '#', 
    bgColor: '#f8f8ff',
    layout: 'center',
    overlayOpacity: 0.4
  },
  text:     { heading: 'Our Story', text: 'We believe that great design should be accessible to everyone. Our platform empowers creators to build digital experiences that inspire.' },
  image:    { src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085', alt: 'Workspace', caption: 'The creative process in action.' },
  video:    { src: '', heading: '' },
  gallery:  { heading: 'Project Gallery', images: [], cols: 3 },
  features: { heading: 'Power & Simplicity', subtext: 'Everything you need to succeed online.', bgColor: '#f9f9f9', items: [
    { icon: '⚡', title: 'Turbo Fast', desc: 'Optimized for speed and SEO out of the box.' },
    { icon: '🎨', title: 'Elite Design', desc: 'Curated templates by award-winning artists.' },
    { icon: '🛡️', title: 'Enterprise Security', desc: 'Your data is always safe and decentralized.' },
  ]},
  card3d: { heading: 'Premium Services', items: [
    { title: 'Interactive Design', desc: 'Experience depth and immersion with our 3D engine.', icon: '🎨', color: '#6c63ff' },
    { title: 'Smart Analytics', desc: 'Real-time data visualized in a beautiful floating interface.', icon: '📊', color: '#00d2ff' },
    { title: 'Global Scale', desc: 'Deploy to 100+ edges worldwide with zero latency.', icon: '🌐', color: '#3a1c71' },
  ]},
  pricing: { heading: 'Transparent Pricing', tiers: [
    { name: 'Starter', price: '0', desc: 'Best for personal projects', features: ['3 Pages', 'Basic SEO', 'Community Support'], btnText: 'Get Started' },
    { name: 'Pro', price: '29', desc: 'Perfect for growing startups', features: ['Unlimited Pages', 'Advanced Analytics', 'Priority Support', 'Custom Domain'], btnText: 'Go Pro', featured: true },
    { name: 'Enterprise', price: '99', desc: 'For large scale operations', features: ['Dedicated Account Manager', 'SLA Guarantee', 'Custom Integration', 'White-labeling'], btnText: 'Contact Sales' },
  ]},
  faq: { heading: 'Frequently Asked Questions', items: [
    { q: 'How easy is it to use?', a: 'Our drag-and-drop engine is designed for everyone. No coding required.' },
    { q: 'Can I export my site?', a: 'Yes, you can export your site as a high-performance static bundle at any time.' },
    { q: 'Is there a free trial?', a: 'We offer a forever-free tier for small projects and a 14-day trial for Pro features.' },
  ]},
  properties: { heading: 'Our Premium Projects', items: [
    { title: 'Neelkanth Royal City', location: 'Gorakhpur, UP', price: '₹ 25 Lac onwards', status: 'Ready to Move', image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914' },
    { title: 'Shankar Nagar Colony', location: 'Indore, MP', price: '₹ 45 Lac onwards', status: 'Under Construction', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750' },
    { title: 'Gokul Dham Colony', location: 'Varanasi, UP', price: '₹ 30 Lac onwards', status: 'Plot Only', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6' },
  ]},
  stats: { bgColor: '#6c63ff', textColor: '#ffffff', items: [
    { label: 'Years of Experience', value: '15' },
    { label: 'Project Completed', value: '3500' },
    { label: 'Happy Families', value: '2500' },
    { label: 'Upcoming Projects', value: '12' },
  ]},
  prop_cats: { heading: 'Browse by Category', items: [
    { label: 'Plots', icon: '🏔️' },
    { label: 'Flats', icon: '🏢' },
    { label: 'Houses', icon: '🏡' },
    { label: 'Duplex', icon: '🏠' },
  ]},
  contact:  { 
    heading: 'Get In Touch', 
    subtext: "Have a question or a custom project? We'd love to collaborate.", 
    btnText: 'Send Message', 
    bgColor: '#fcfcfc',
    layout: 'split',
    address: '123 Innovation Drive, Silicon Valley, CA',
    phone: '+1 (555) 000-1111',
    hours: 'Mon - Fri: 9am - 6pm'
  },
  divider:  { color: '#e0e0e0', thickness: '1px', padding: '20px' },
  spacer:   { height: '60px' },
  footer:   { 
    logo: 'BuildFlow',
    description: 'Empowering the next generation of digital creators.',
    text: '© 2025 BuildFlow. All rights reserved.', 
    bgColor: '#0a0a0f',
    columns: [
      { title: 'Platform', links: [{ label: 'Features', url: '#' }, { label: 'Templates', url: '#' }, { label: 'Pricing', url: '#' }] },
      { title: 'Company', links: [{ label: 'About', url: '#' }, { label: 'Blog', url: '#' }, { label: 'Careers', url: '#' }] },
    ],
    socials: [
      { platform: 'Twitter', url: '#', icon: '🐦' },
      { platform: 'LinkedIn', url: '#', icon: '💼' },
    ]
  },
};

export default function BlockPalette({ onAdd }) {
  return (
    <div style={{ padding: '0 0 20px' }}>
      <div style={{ padding: '20px 20px 12px', fontSize: 10, fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.15em', display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ width: 12, height: 2, background: 'var(--accent)' }} />
        Block Library
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, padding: '0 12px' }}>
        {BLOCK_TYPES.map(bt => (
          <button key={bt.type} onClick={() => onAdd(bt.type)}
            className="hover-scale"
            style={{ 
              display: 'flex', 
              flexDirection: 'column',
              alignItems: 'center', 
              justifyContent: 'center',
              gap: 8, 
              padding: '16px 8px', 
              background: 'var(--surface)', 
              border: '1px solid var(--border)', 
              borderRadius: 16, 
              cursor: 'pointer', 
              transition: 'all .25s ease', 
              color: 'var(--text)',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={e => { 
              e.currentTarget.style.background = 'hsla(245, 100%, 70%, 0.1)'; 
              e.currentTarget.style.borderColor = 'var(--accent)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={e => { 
              e.currentTarget.style.background = 'var(--surface)'; 
              e.currentTarget.style.borderColor = 'var(--border)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}>
            <span style={{ fontSize: 28, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))' }}>{bt.icon}</span>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.02em' }}>{bt.label}</div>
            </div>
            
            {/* Subtle glow effect on hover can be added here if needed */}
          </button>
        ))}
      </div>
      
      <div style={{ margin: '24px 16px 0', padding: '16px', borderRadius: 12, background: 'hsla(245, 100%, 70%, 0.05)', border: '1px dashed hsla(245, 100%, 70%, 0.2)' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent)', marginBottom: 4 }}>💡 Pro Tip</div>
        <div style={{ fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.5 }}>
          Drag and drop blocks in the structure panel to the right to reorder your page.
        </div>
      </div>
    </div>
  );
}
