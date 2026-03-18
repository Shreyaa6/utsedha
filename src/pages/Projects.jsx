import React, { useState } from 'react';
import ComingSoonModal from '../components/ComingSoonModal';
import { ArrowRight } from 'lucide-react';
import modernSkyscraper from '../assets/modern_skyscrapers_1773752431519.png';
import { motion } from 'framer-motion';

const Projects = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="page-container">
      <div className="section-padding" style={{ paddingBottom: '60px' }}>
        <h1 className="page-title">Case Studies</h1>
        <p className="page-subtitle">
          Explore our portfolio of elevated achievements. Witness the transformative power of aerial precision across diverse architectural landscapes.
        </p>
      </div>

      <div className="section-padding" style={{ paddingTop: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '80px', alignItems: 'center' }}>
          
          <div style={{ position: 'relative', height: '100%', minHeight: '500px', borderRadius: '4px', overflow: 'hidden' }}>
             <motion.img 
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5 }}
              src={modernSkyscraper} 
              alt="Horizon Towers Case Study" 
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <div>
            <span style={{ color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', fontWeight: 600 }}>Commercial Skyscraper • Singapore</span>
            <h2 style={{ fontSize: '2.5rem', marginTop: '1rem', marginBottom: '1.5rem', fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>Horizon Heights Tower</h2>
            <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: 300 }}>
              A 40-story commercial complex in need of a full exterior paint job. Traditional scaffolding would have disrupted commerce for 8 months and cost millions just to install.
            </p>
            <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem', fontWeight: 300 }}>
              Utsedha's automated drone fleet completed the entire exterior painting project in just 3 weeks, operating entirely off-hours to preserve the building's aesthetic, completely seamlessly to its occupants and passing pedestrians.
            </p>
            
            <button className="button-primary group" onClick={() => setIsModalOpen(true)}>
              View Gallery
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </div>

      <ComingSoonModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Projects;
