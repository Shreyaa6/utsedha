import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const ComingSoonModal = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              background: 'rgba(26, 32, 44, 0.4)',
              backdropFilter: 'blur(8px)',
              zIndex: 99998,
            }}
          />
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95, x: '-50%', y: '-50%' }}
            animate={{ opacity: 1, y: '-50%', scale: 1, x: '-50%' }}
            exit={{ opacity: 0, y: 20, scale: 0.95, x: '-50%', y: '-50%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              width: '90%',
              maxWidth: '400px',
              background: '#fff',
              padding: '40px',
              borderRadius: '16px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
              zIndex: 99999,
              textAlign: 'center',
            }}
            className="glass-panel"
          >
            <button 
              onClick={onClose}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-secondary)'
              }}
            >
              <X size={24} />
            </button>
            <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--accent-color)', marginBottom: '16px', fontSize: '2rem' }}>
              Coming Soon
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', lineHeight: 1.6 }}>
              We are currently finalizing this feature for a seamless experience. It will be launching soon.
            </p>
            <button className="button-primary" onClick={onClose} style={{ width: '100%' }}>
              Got it
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ComingSoonModal;
