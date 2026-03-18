import React, { useState } from 'react';
import ComingSoonModal from '../components/ComingSoonModal';
import { ArrowRight } from 'lucide-react';
import droneArm from '../assets/advanced_drone_arm_1773752369637.png';
import { motion } from 'framer-motion';

const Technology = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="page-container">
      <div className="section-padding" style={{ paddingBottom: '60px' }}>
        <h1 className="page-title">Our Painting Technology</h1>
        <p className="page-subtitle">
          The synthesis of heavy-lift drone robotics and fluid dynamics. Explore the engineering behind our flawless exterior finishes.
        </p>
      </div>

      <div className="section-padding" style={{ paddingTop: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 1fr', gap: '80px', alignItems: 'center' }}>
          
          <div style={{ position: 'relative', height: '100%', minHeight: '600px', borderRadius: '4px', overflow: 'hidden' }}>
             <motion.img 
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5 }}
              src={droneArm} 
              alt="Advanced robotic drone painting nozzle" 
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-display)', color: 'var(--accent-color)' }}>Proprietary Flight Systems</h2>
            <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: 300 }}>
              Our custom-built multi-rotor drones employ LiDAR and high-definition optical sensors to map skyscraper facades in real-time. This allows them to maintain a perfect, consistent distance from the wall—even in gusty high-altitude conditions.
            </p>
            <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem', fontWeight: 300 }}>
              The high-volume payload system and custom spraying wand guarantees that paint is applied forcefully and precisely where intended, with zero overspray, ensuring the highest echelon of quality finish for commercial buildings.
            </p>
            
            <div style={{ display: 'flex', gap: '20px', marginBottom: '40px' }}>
               <div style={{ flex: 1, padding: '20px', background: 'var(--bg-surface)', borderTop: '2px solid var(--accent-color)' }}>
                  <h4 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', color: 'var(--accent-color)' }}>12x</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Faster execution</p>
               </div>
               <div style={{ flex: 1, padding: '20px', background: 'var(--bg-surface)', borderTop: '2px solid var(--gold)' }}>
                  <h4 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', color: 'var(--gold)' }}>99%</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Overspray reduction</p>
               </div>
            </div>

            <button className="button-primary group" onClick={() => setIsModalOpen(true)}>
              Read the Whitepaper
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </div>

      <ComingSoonModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Technology;
