import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Share2 } from 'lucide-react';

export default function PublicProfile() {
  const { username } = useParams();
  
  // Simulated data for public profile since API is not ready
  const [profileData, setProfileData] = useState({
    username: username,
    bio: 'Digital Creator | Building cool web apps | Let\'s connect! 🚀',
    avatarLetter: username ? username.charAt(0).toUpperCase() : 'U',
    links: [
      { id: 1, name: 'Check out my Portfolio', url: 'https://portfolio.com' },
      { id: 2, name: 'Follow me on Twitter', url: 'https://twitter.com' },
      { id: 3, name: 'Connect on LinkedIn', url: 'https://linkedin.com' },
      { id: 4, name: 'Read my Tech Blog', url: 'https://hashnode.com' }
    ]
  });

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'var(--bg-primary)', 
      backgroundImage: 'radial-gradient(circle at 50% 0%, var(--bg-tertiary), var(--bg-primary) 70%)',
      display: 'flex', 
      justifyContent: 'center',
      padding: '4rem 1.5rem'
    }}>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{ width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        {/* Profile Header */}
        <motion.div
           initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}
           style={{ 
             width: '120px', height: '120px', borderRadius: '50%', 
             background: 'var(--gradient-glow)', 
             display: 'flex', alignItems: 'center', justifyContent: 'center',
             marginBottom: '1.5rem', border: '4px solid var(--bg-primary)',
             boxShadow: '0 8px 32px rgba(99, 102, 241, 0.4)'
           }}
        >
           <span style={{ fontSize: '3.5rem', fontWeight: 'bold' }}>{profileData.avatarLetter}</span>
        </motion.div>
        
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>@{profileData.username}</h1>
        <p style={{ color: 'var(--text-secondary)', textAlign: 'center', maxWidth: '400px', marginBottom: '2.5rem', lineHeight: 1.6 }}>
          {profileData.bio}
        </p>

        {/* Links Container */}
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {profileData.links.map((link, i) => (
             <motion.a
               href={link.url}
               target="_blank"
               rel="noopener noreferrer"
               key={link.id}
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.3 + (i * 0.1) }}
               whileHover={{ scale: 1.02, backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--accent-primary)' }}
               whileTap={{ scale: 0.98 }}
               style={{
                 display: 'block', width: '100%', padding: '1.25rem',
                 background: 'var(--glass-bg)', backdropFilter: 'blur(16px)',
                 border: '1px solid var(--glass-border)', borderRadius: '16px',
                 color: 'var(--text-primary)', textDecoration: 'none',
                 textAlign: 'center', fontWeight: 500, fontSize: '1.05rem',
                 position: 'relative', overflow: 'hidden',
                 transition: 'all 0.2s ease'
               }}
             >
               {link.name}
             </motion.a>
          ))}
        </div>

        {/* Branding Footer */}
        <div style={{ marginTop: '4rem', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', background: 'var(--bg-secondary)', borderRadius: '999px', border: '1px solid var(--glass-border)' }}>
          <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Linked</span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Create your own</span>
        </div>
      </motion.div>

      {/* Share Button absolute */}
      <motion.button 
        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
        style={{
          position: 'fixed', top: '2rem', right: '2rem',
          width: '48px', height: '48px', borderRadius: '50%',
          background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--text-primary)', cursor: 'pointer', zIndex: 100
        }}
        onClick={() => {
           if (navigator.share) {
             navigator.share({ title: `@${profileData.username}`, url: window.location.href });
           }
        }}
      >
        <Share2 size={20} />
      </motion.button>
    </div>
  );
}
