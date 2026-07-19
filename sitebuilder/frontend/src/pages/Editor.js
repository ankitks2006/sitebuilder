import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import toast from 'react-hot-toast';
import api from '../utils/api';
import { buildPreviewHTML } from '../utils/blockRenderer';
import BlockPalette, { DEFAULT_CONTENT } from '../components/editor/BlockPalette';
import BlockSettings from '../components/editor/BlockSettings';
import MediaLibrary from '../components/editor/MediaLibrary';
import SiteSettings from '../components/editor/SiteSettings';
import DeployModal from '../components/editor/DeployModal';
import { v4 as uuid } from 'uuid';

const LEFT_TABS = ['blocks', 'settings', 'media'];
const LEFT_ICONS = { blocks: '⬛', settings: '⚙️', media: '🖼' };

export default function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [site, setSite] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [media, setMedia] = useState([]);
  const [selectedBlockId, setSelectedBlockId] = useState(null);
  const [leftTab, setLeftTab] = useState('blocks');
  const [device, setDevice] = useState('desktop');
  const [showDeploy, setShowDeploy] = useState(false);
  const [previewKey, setPreviewKey] = useState(0);
  const iframeRef = useRef();
  const saveTimer = useRef();

  // ── Load site + media ──
  useEffect(() => {
    (async () => {
      try {
        const [siteRes, mediaRes] = await Promise.all([
          api.get(`/sites/${id}`),
          api.get('/media')
        ]);
        setSite(siteRes.data);
        setMedia(mediaRes.data);
      } catch { toast.error('Failed to load site'); navigate('/dashboard'); }
      finally { setLoading(false); }
    })();
  }, [id]);

  // ── Auto-save (debounced 2s) ──
  const scheduleSave = useCallback((updatedSite) => {
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(async () => {
      setSaving(true);
      try {
        await api.put(`/sites/${updatedSite._id}`, {
          pages: updatedSite.pages,
          settings: updatedSite.settings,
          name: updatedSite.name,
        });
      } catch { toast.error('Auto-save failed'); }
      finally { setSaving(false); }
    }, 2000);
  }, []);

  // ── Update preview iframe ──
  useEffect(() => {
    if (!site || !iframeRef.current) return;
    const html = buildPreviewHTML(site);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    iframeRef.current.src = url;
    
    // Listen for block selection from iframe
    const handleMessage = (e) => {
      if (e.data.type === 'SELECT_BLOCK') {
        setSelectedBlockId(e.data.id);
      }
    };
    window.addEventListener('message', handleMessage);
    
    return () => {
      URL.revokeObjectURL(url);
      window.removeEventListener('message', handleMessage);
    };
  }, [site]);

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
      <div style={{ textAlign: 'center' }}>
        <div className="spinner" style={{ margin: '0 auto 16px', width: 32, height: 32 }} />
        <p style={{ color: 'var(--muted)' }}>Loading editor…</p>
      </div>
    </div>
  );

  if (!site) return null;

  const currentPage = site.pages?.[0] || { blocks: [] };
  const blocks = currentPage.blocks || [];
  const selectedBlock = blocks.find(b => b.id === selectedBlockId) || null;

  // ── Site state helpers ──
  const updateBlocks = (newBlocks) => {
    const updated = {
      ...site,
      pages: site.pages.map((p, i) => i === 0 ? { ...p, blocks: newBlocks } : p)
    };
    setSite(updated);
    scheduleSave(updated);
  };

  const addBlock = (type) => {
    const newBlock = { id: uuid(), type, content: { ...DEFAULT_CONTENT[type] }, styles: {} };
    const newBlocks = [...blocks, newBlock];
    updateBlocks(newBlocks);
    setSelectedBlockId(newBlock.id);
    toast.success(`${type} block added`);
  };

  const updateBlock = (updatedBlock) => {
    updateBlocks(blocks.map(b => b.id === updatedBlock.id ? updatedBlock : b));
  };

  const deleteBlock = (blockId) => {
    updateBlocks(blocks.filter(b => b.id !== blockId));
    setSelectedBlockId(null);
    toast.success('Block deleted');
  };

  const duplicateBlock = (blockId) => {
    const idx = blocks.findIndex(b => b.id === blockId);
    if (idx === -1) return;
    const copy = { ...JSON.parse(JSON.stringify(blocks[idx])), id: uuid() };
    const newBlocks = [...blocks.slice(0, idx + 1), copy, ...blocks.slice(idx + 1)];
    updateBlocks(newBlocks);
    setSelectedBlockId(copy.id);
    toast.success('Block duplicated');
  };

  const moveBlock = (blockId, dir) => {
    const idx = blocks.findIndex(b => b.id === blockId);
    if (idx === -1) return;
    const newIdx = idx + dir;
    if (newIdx < 0 || newIdx >= blocks.length) return;
    const newBlocks = [...blocks];
    [newBlocks[idx], newBlocks[newIdx]] = [newBlocks[newIdx], newBlocks[idx]];
    updateBlocks(newBlocks);
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const newBlocks = Array.from(blocks);
    const [moved] = newBlocks.splice(result.source.index, 1);
    newBlocks.splice(result.destination.index, 0, moved);
    updateBlocks(newBlocks);
  };

  const updateSettings = (newSettings) => {
    const updated = { ...site, settings: newSettings };
    setSite(updated);
    scheduleSave(updated);
  };

  const manualSave = async () => {
    clearTimeout(saveTimer.current);
    setSaving(true);
    try {
      await api.put(`/site/${site._id}`, { pages: site.pages, settings: site.settings, name: site.name });
      toast.success('Saved!');
    } catch {
      // try correct endpoint
      try {
        await api.put(`/sites/${site._id}`, { pages: site.pages, settings: site.settings, name: site.name });
        toast.success('Saved!');
      } catch { toast.error('Save failed'); }
    } finally { setSaving(false); }
  };

  const BLOCK_ICONS = { navbar:'☰', hero:'⭐', text:'📝', image:'🖼', video:'🎥', gallery:'🎞', features:'✨', contact:'📬', divider:'─', spacer:'⬜', footer:'🔻' };

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--bg)', color: 'var(--text)' }}>

      {/* ── TOP BAR ── */}
      <div className="glass" style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', borderBottom: '1px solid var(--border)', flexShrink: 0, zIndex: 100 }}>
        {/* Left */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Link to="/dashboard" style={{ color: 'var(--text-muted)', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6, fontWeight: 500 }} className="hover-accent">
            <span>←</span> Dashboard
          </Link>
          <div style={{ width: 1, height: 24, background: 'var(--border)' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <input value={site.name} onChange={e => { const u = { ...site, name: e.target.value }; setSite(u); scheduleSave(u); }}
              style={{ background: 'transparent', border: 'none', color: 'var(--text)', fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 18, outline: 'none', width: 'auto', padding: 0 }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, background: saving ? 'hsla(245, 100%, 70%, 0.1)' : 'hsla(145, 100%, 40%, 0.1)', padding: '4px 10px', borderRadius: 100, border: `1px solid ${saving ? 'var(--accent)' : 'var(--accent3)'}` }}>
               <span style={{ color: saving ? 'var(--accent)' : '#43e97b' }}>{saving ? '●' : '✓'}</span>
               <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>{saving ? 'Saving...' : 'Saved'}</span>
            </div>
          </div>
        </div>

        {/* Center — device toggle */}
        <div className="glass-card" style={{ display: 'flex', gap: 4, padding: 4, borderRadius: 12 }}>
          {[['desktop','🖥','Desktop'],['tablet','📱','Tablet'],['mobile','📲','Mobile']].map(([d,icon,label]) => (
            <button key={d} onClick={() => setDevice(d)}
              style={{ padding: '6px 14px', background: device === d ? 'var(--accent)' : 'transparent', border: 'none', borderRadius: 8, color: device === d ? 'white' : 'var(--text-muted)', cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8, transition: 'all .2s', fontWeight: 600 }}>
              <span style={{ fontSize: 16 }}>{icon}</span>
              <span style={{ fontSize: 12 }}>{label}</span>
            </button>
          ))}
        </div>

        {/* Right */}
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={manualSave} className="btn btn-outline btn-sm" disabled={saving}>
            {saving ? <div className="spinner" style={{width:14,height:14}}/> : '💾 Save'}
          </button>
          {site.published && (
            <a href={`http://localhost:5000/site/${site.subdomain}`} target="_blank" rel="noopener noreferrer"
              className="btn btn-outline btn-sm" style={{ borderStyle: 'dashed' }}>🔗 View Live</a>
          )}
          <button onClick={() => setShowDeploy(true)} className="btn btn-primary btn-sm">
            🚀 Go Live
          </button>
        </div>
      </div>

      {/* ── MAIN LAYOUT ── */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* ── LEFT SIDEBAR ── */}
        <div className="glass" style={{ width: 280, display: 'flex', flexDirection: 'column', borderRight: '1px solid var(--border)', flexShrink: 0 }}>
          {/* Tab icons */}
          <div style={{ display: 'flex', padding: 8, gap: 4 }}>
            {LEFT_TABS.map(t => (
              <button key={t} onClick={() => setLeftTab(t)}
                style={{ flex: 1, padding: '12px 4px', background: leftTab === t ? 'hsla(245, 100%, 70%, 0.1)' : 'transparent', border: 'none', borderRadius: 10, color: leftTab === t ? 'var(--accent)' : 'var(--text-muted)', cursor: 'pointer', transition: 'all .2s', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 20 }}>{LEFT_ICONS[t]}</span>
                <span style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{t}</span>
              </button>
            ))}
          </div>

          <div style={{ height: 1, background: 'var(--border)', margin: '0 16px' }} />

          {/* Tab content */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px 0' }}>
            {leftTab === 'blocks' && <BlockPalette onAdd={addBlock} />}
            {leftTab === 'settings' && <SiteSettings settings={site.settings} onChange={updateSettings} />}
            {leftTab === 'media' && <MediaLibrary media={media} onMediaChange={setMedia} />}
          </div>
        </div>

        {/* ── CANVAS (middle) ── */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'hsl(240, 20%, 6%)' }}>
          {/* Canvas top bar */}
          <div style={{ height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'hsla(240, 20%, 10%, 0.5)', borderBottom: '1px solid var(--border)', fontSize: 12, color: 'var(--text-muted)', fontWeight: 500, letterSpacing: '0.02em', flexShrink: 0 }}>
            <span style={{ opacity: 0.8 }}>📐 Canvas Editor</span>
            <span style={{ margin: '0 12px', opacity: 0.3 }}>|</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
               <span style={{ width: 6, height: 6, background: 'var(--accent)', borderRadius: '50%' }} />
               {blocks.length} {blocks.length === 1 ? 'Block' : 'Blocks'} Active
            </span>
          </div>

          <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
            {/* Block list (drag and drop) */}
            <div className="glass" style={{ width: 220, borderRight: '1px solid var(--border)', overflowY: 'auto', flexShrink: 0 }}>
               <div style={{ padding: '16px 16px 8px', fontSize: 10, fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Structure</div>
              <DragDropContext onDragEnd={onDragEnd}>
                <Droppable droppableId="blocks">
                  {(provided, snapshot) => (
                    <div ref={provided.innerRef} {...provided.droppableProps}
                      style={{ minHeight: '100%', padding: '8px 12px', background: snapshot.isDraggingOver ? 'hsla(245, 100%, 70%, 0.05)' : 'transparent', transition: 'background .2s' }}>
                      {blocks.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '60px 12px', color: 'var(--text-muted)', fontSize: 12 }}>
                          <div style={{ fontSize: 32, marginBottom: 12, opacity: 0.5 }}>⬛</div>
                          Add blocks from the left panel to start building
                        </div>
                      )}
                      {blocks.map((block, index) => (
                        <Draggable key={block.id} draggableId={block.id} index={index}>
                          {(prov, snap) => (
                            <div ref={prov.innerRef} {...prov.draggableProps}
                              className={selectedBlockId === block.id ? 'animate-fade-up' : ''}
                              style={{ ...prov.draggableProps.style, marginBottom: 8, borderRadius: 12, background: selectedBlockId === block.id ? 'hsla(245, 100%, 70%, 0.15)' : snap.isDragging ? 'var(--surface-top)' : 'transparent', border: `1px solid ${selectedBlockId === block.id ? 'var(--accent)' : 'transparent'}`, cursor: 'pointer', transition: snap.isDragging ? 'none' : 'all .25s', boxShadow: selectedBlockId === block.id ? '0 4px 15px hsla(245, 100%, 70%, 0.1)' : 'none' }}
                              onClick={() => setSelectedBlockId(block.id)}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px' }}>
                                 {/* Drag handle */}
                                 <div {...prov.dragHandleProps}
                                   className="drag-handle"
                                   style={{ 
                                     color: selectedBlockId === block.id ? 'var(--accent)' : 'var(--text-muted)', 
                                     fontSize: 18, 
                                     cursor: 'grab', 
                                     flexShrink: 0, 
                                     opacity: selectedBlockId === block.id ? 1 : 0.4,
                                     padding: '0 4px',
                                     marginLeft: -4
                                   }}
                                   onClick={e => e.stopPropagation()}>
                                   ⠿
                                 </div>
                                <span style={{ fontSize: 18, flexShrink: 0, filter: selectedBlockId === block.id ? 'none' : 'grayscale(1)' }}>{BLOCK_ICONS[block.type] || '⬜'}</span>
                                <span style={{ fontSize: 13, fontWeight: selectedBlockId === block.id ? 700 : 500, textTransform: 'capitalize', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: selectedBlockId === block.id ? 'var(--text)' : 'var(--text-muted)' }}>{block.type}</span>
                              </div>
                              {selectedBlockId === block.id && (
                                <div style={{ display: 'flex', padding: '0 8px 8px', gap: 4 }} onClick={e => e.stopPropagation()}>
                                  <button onClick={() => moveBlock(block.id, -1)} disabled={index === 0}
                                    style={{ flex: 1, background: 'var(--surface-top)', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', cursor: 'pointer', padding: '5px', fontSize: 11 }}>↑</button>
                                  <button onClick={() => moveBlock(block.id, 1)} disabled={index === blocks.length - 1}
                                    style={{ flex: 1, background: 'var(--surface-top)', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', cursor: 'pointer', padding: '5px', fontSize: 11 }}>↓</button>
                                  <button onClick={() => duplicateBlock(block.id)}
                                    style={{ flex: 1, background: 'var(--surface-top)', border: '1px solid var(--border)', borderRadius: 6, color: 'var(--text)', cursor: 'pointer', padding: '5px', fontSize: 11 }}>⧉</button>
                                  <button onClick={() => deleteBlock(block.id)}
                                    style={{ flex: 1, background: 'hsla(340, 100%, 70%, 0.1)', border: '1px solid hsla(340, 100%, 70%, 0.2)', borderRadius: 6, color: 'var(--accent-secondary)', cursor: 'pointer', padding: '5px', fontSize: 11 }}>✕</button>
                                </div>
                              )}
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </DragDropContext>
            </div>

            {/* Live preview */}
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 32, overflow: 'auto', background: 'radial-gradient(circle at center, hsla(245, 100%, 70%, 0.05), transparent)' }}>
              <div style={{
                width: device === 'desktop' ? '100%' : device === 'tablet' ? 768 : 375,
                maxWidth: device === 'desktop' ? 1200 : undefined,
                background: 'white',
                borderRadius: device !== 'desktop' ? 40 : 12,
                overflow: 'hidden',
                boxShadow: '0 30px 100px rgba(0,0,0,.6), 0 0 0 1px hsla(240, 10%, 100%, 0.05)',
                border: device !== 'desktop' ? '12px solid #1a1a1a' : 'none',
                transition: 'all .5s cubic-bezier(0.16, 1, 0.3, 1)',
                height: device === 'desktop' ? 'calc(100vh - 180px)' : 'calc(100vh - 220px)',
                position: 'relative'
              }}>
                {/* Device specific UI elements */}
                {device !== 'desktop' && (
                  <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 120, height: 25, background: '#1a1a1a', borderBottomLeftRadius: 15, borderBottomRightRadius: 15, zIndex: 10 }}></div>
                )}
                <iframe ref={iframeRef} key={previewKey} style={{ width: '100%', height: '100%', border: 'none', display: 'block' }} title="Preview" />
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT SIDEBAR — Block Settings ── */}
        <div className="glass" style={{ width: 300, borderLeft: '1px solid var(--border)', flexShrink: 0, overflowY: 'auto' }}>
          <div style={{ padding: '20px 24px 12px', fontSize: 10, fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.15em', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 12, height: 2, background: 'var(--accent)' }} />
            Block Inspector
          </div>
          <BlockSettings
            block={selectedBlock}
            onChange={updateBlock}
            onDelete={() => selectedBlock && deleteBlock(selectedBlock.id)}
            media={media}
          />
        </div>
      </div>

      {/* Deploy Modal */}
      {showDeploy && (
        <DeployModal
          site={site}
          onClose={() => setShowDeploy(false)}
          onDeployed={(updatedSite, url) => {
            setSite(prev => ({ ...prev, ...updatedSite }));
            setShowDeploy(false);
          }}
        />
      )}
    </div>
  );
}
