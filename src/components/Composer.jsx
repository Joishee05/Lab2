// src/components/Composer.jsx
import { useState } from 'react';

export default function Composer({ setPosts, me = "you" }) {
  const [imageUrl, setImageUrl] = useState('');
  const [caption, setCaption] = useState('');

  // Check if URL looks valid (basic validation)
  const urlLooksOk = imageUrl.trim().length > 0;

  function onSubmit(e) {
    e.preventDefault();
    const url = imageUrl.trim();
    if (!url) return;
    
    const post = {
      id: crypto.randomUUID(),
      author: me,
      avatar: 'https://i.pravatar.cc/100?u=' + me,
      imageUrl: url,
      caption: caption.trim(),
      likedByMe: false,
      likeCount: 0,
      comments: []
    };
    
    setPosts(prev => [post, ...prev]);
    setImageUrl('');
    setCaption('');
  }

  return (
    <form onSubmit={onSubmit} style={{ 
      border: '1px solid #dbdbdb', 
      borderRadius: 8, 
      padding: 16,
      margin: '12px 0',
      backgroundColor: 'white',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ 
        margin: '0 0 12px 0', 
        color: '#262626', 
        fontSize: '18px',
        fontWeight: '600'
      }}>
        Create Post
      </h3>
      <input 
        aria-label="Image URL"
        placeholder="Image URL" 
        value={imageUrl} 
        onChange={(e) => setImageUrl(e.target.value)} 
        style={{ 
          width: '100%', 
          marginBottom: 8,
          padding: '12px',
          border: '1px solid #dbdbdb',
          borderRadius: '4px',
          fontSize: '14px',
          outline: 'none',
          boxSizing: 'border-box'
        }}
      />
      <input 
        aria-label="Caption (optional)"
        placeholder="Caption (optional)" 
        value={caption} 
        onChange={(e) => setCaption(e.target.value)} 
        style={{ 
          width: '100%',
          padding: '12px',
          border: '1px solid #dbdbdb',
          borderRadius: '4px',
          fontSize: '14px',
          outline: 'none',
          boxSizing: 'border-box'
        }}
      />
      <div style={{ marginTop: 12 }}>
        <button 
          type="submit"
          disabled={!urlLooksOk}
          style={{
            backgroundColor: urlLooksOk ? '#0095f6' : '#ccc',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            padding: '8px 16px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: urlLooksOk ? 'pointer' : 'not-allowed'
          }}
        >
          Share
        </button>
      </div>
    </form>
  );
}