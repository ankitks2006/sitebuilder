import React, { useState, useRef } from 'react';
import toast from 'react-hot-toast';
import api from '../../utils/api';

export default function MediaLibrary({ media, onMediaChange }) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [filter, setFilter] = useState('all');
  const fileRef = useRef();

  const uploadFiles = async (files) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    const formData = new FormData();
    Array.from(files).forEach(f => formData.append('files', f));
    try {
      const res = await api.post('/media/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      onMediaChange(prev => [...res.data, ...prev]);
      toast.success(`${res.data.length} file(s) uploaded!`);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Upload failed');
    } finally { setUploading(false); }
  };

  const deleteMedia = async (id) => {
    try {
      await api.delete(`/media/${id}`);
      onMediaChange(prev => prev.filter(m => m._id !== id));
      toast.success('Deleted');
    } catch { toast.error('Delete failed'); }
  };

  const handleDrop = e => {
    e.preventDefault();
    setDragOver(false);
    uploadFiles(e.dataTransfer.files);
  };

  const filtered = filter === 'all' ? media : media.filter(m => m.type === filter);

  const formatSize = bytes => {
    if (bytes < 1024) return bytes + 'B';
    if (bytes < 1024*1024) return (bytes/1024).toFixed(1) + 'KB';
    return (bytes/(1024*1024)).toFixed(1) + 'MB';
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Upload zone */}
      <div
        onDrop={handleDrop}
        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onClick={() => fileRef.current?.click()}
        style={{ margin: 12, padding: '20px 16px', border: `2px dashed ${dragOver ? 'var(--accent)' : 'var(--border)'}`, borderRadius: 10, background: dragOver ? 'rgba(108,99,255,.08)' : 'var(--surface2)', cursor: 'pointer', textAlign: 'center', transition: 'all .2s' }}>
        {uploading ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <div className="spinner" />
            <span style={{ fontSize: 13, color: 'var(--muted)' }}>Uploading...</span>
          </div>
        ) : (
          <>
            <div style={{ fontSize: 24, marginBottom: 6 }}>☁️</div>
            <p style={{ fontSize: 12, fontWeight: 600, color: dragOver ? 'var(--accent)' : 'var(--text)', marginBottom: 3 }}>Drop files here or click to upload</p>
            <p style={{ fontSize: 11, color: 'var(--muted)' }}>Images, videos up to 50MB</p>
          </>
        )}
        <input ref={fileRef} type="file" multiple accept="image/*,video/*" style={{ display: 'none' }}
          onChange={e => uploadFiles(e.target.files)} />
      </div>

      {/* Filter */}
      <div style={{ display: 'flex', gap: 4, padding: '0 12px 10px' }}>
        {['all', 'image', 'video'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ flex: 1, padding: '5px', background: filter === f ? 'var(--accent)' : 'var(--surface2)', border: `1px solid ${filter === f ? 'var(--accent)' : 'var(--border)'}`, borderRadius: 6, color: filter === f ? 'white' : 'var(--muted)', fontSize: 11, fontWeight: 600, cursor: 'pointer', textTransform: 'capitalize' }}>
            {f}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 12px 12px' }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '30px 10px', color: 'var(--muted)', fontSize: 13 }}>
            No {filter !== 'all' ? filter + 's' : 'media'} yet
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
            {filtered.map(m => (
              <div key={m._id} style={{ position: 'relative', borderRadius: 8, overflow: 'hidden', background: 'var(--surface2)', border: '1px solid var(--border)', group: true }}
                onMouseEnter={e => e.currentTarget.querySelector('.media-overlay').style.opacity = '1'}
                onMouseLeave={e => e.currentTarget.querySelector('.media-overlay').style.opacity = '0'}>
                <div style={{ aspectRatio: '1', overflow: 'hidden' }}>
                  {m.type === 'video'
                    ? <video src={m.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    : <img src={m.url} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  }
                </div>
                <div className="media-overlay" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,.7)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, opacity: 0, transition: 'opacity .2s' }}>
                  <button onClick={() => navigator.clipboard.writeText(m.url).then(() => toast.success('URL copied!'))}
                    style={{ background: 'var(--accent)', border: 'none', borderRadius: 6, color: 'white', cursor: 'pointer', padding: '5px 12px', fontSize: 11, fontWeight: 600 }}>
                    Copy URL
                  </button>
                  <button onClick={() => deleteMedia(m._id)}
                    style={{ background: 'rgba(255,101,132,.2)', border: 'none', borderRadius: 6, color: 'var(--accent2)', cursor: 'pointer', padding: '5px 12px', fontSize: 11, fontWeight: 600 }}>
                    Delete
                  </button>
                </div>
                <div style={{ padding: '6px 8px' }}>
                  <p style={{ fontSize: 10, color: 'var(--muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.name}</p>
                  <p style={{ fontSize: 10, color: 'var(--muted)' }}>{formatSize(m.size || 0)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
