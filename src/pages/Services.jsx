import React, { useState } from 'react';
import ComingSoonModal from '../components/ComingSoonModal';
import { ArrowRight } from 'lucide-react';
import droneHQ from '../assets/drone_painting_architecture_1773752333825.png';
import { motion } from 'framer-motion';

const Services = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="page-container">
      <div className="section-padding" style={{ paddingBottom: '60px' }}>
        <h1 className="page-title">Drone Painting Services</h1>
        <p className="page-subtitle">
          Full exterior painting, waterproofing, and structural coating using our heavy-lift, precision-spraying drone fleet.
        </p>
      </div>

      <div style={{ width: '100%', height: '60vh', position: 'relative', overflow: 'hidden' }}>
        <motion.img 
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          src={droneHQ} 
          alt="Drone applying precisely metered paint to a skyscraper" 
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 30%' }}
        />
      </div>
      
      <div className="section-padding" style={{ paddingTop: '80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontFamily: 'var(--font-display)', color: 'var(--accent-color)' }}>High-Rise Building Painting</h2>
            <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: 300 }}>
              Whether it's a 40-story commercial skyscraper or a luxury residential high-rise, our tethered drones deliver a uniform, perfect coat of paint from top to bottom. We eliminate the need for scaffolding entirely, saving building owners millions of dollars and drastically reducing project timelines.
            </p>
            <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem', fontWeight: 300 }}>
              Our high-pressure payload systems are designed to handle thicker architectural paints, anti-corrosive coatings, and exterior weatherproofing sprays, ensuring deep penetration and absolute color consistency.
            </p>
            <button className="button-primary group" onClick={() => setIsModalOpen(true)}>
              Request a Quote
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <div className="glass-panel" style={{ padding: '40px', background: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderLeft: '4px solid var(--accent-color)' }}>
              <h3 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-display)', marginBottom: '10px' }}>Skyscraper Exterior Painting</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Complete end-to-end recoating for class-A commercial facades and multi-family residential towers without any disruptive scaffolding.</p>
            </div>
            <div className="glass-panel" style={{ padding: '40px', background: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderLeft: '4px solid var(--gold)' }}>
              <h3 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-display)', marginBottom: '10px' }}>Waterproofing & Sealing</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Application of clear, weather-resistant silicone sealants and anti-corrosive coatings for windows, concrete, and steel frameworks.</p>
            </div>
            <div className="glass-panel" style={{ padding: '40px', background: 'var(--bg-surface)', border: '1px solid var(--border-color)', borderLeft: '4px solid rgba(251, 249, 228, 0.5)' }}>
              <h3 style={{ fontSize: '1.4rem', fontFamily: 'var(--font-display)', marginBottom: '10px' }}>Hard-to-Reach Maintenance</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Spot-treatments and rapid-deployment touch ups for critical architectural elements like building crowns, spires, and sharp ledges.</p>
            </div>
          </div>
        </div>
      </div>

      <ComingSoonModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Services;
