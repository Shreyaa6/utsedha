import React, { useState } from 'react';
import ComingSoonModal from '../components/ComingSoonModal';
import { ArrowRight, Hexagon, Shield, Database, Cpu } from 'lucide-react';
import modernSkyscraper from '../assets/modern_skyscrapers_1773752431519.png';
import { motion } from 'framer-motion';
import './Home.css';

const About = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="page-container" style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }}>
      {/* Intro Header */}
      <div className="section-padding" style={{ paddingBottom: '60px', paddingTop: '100px', textAlign: 'center' }}>
        <h1 className="page-title" style={{ fontFamily: 'var(--font-display)', textTransform: 'uppercase', letterSpacing: '4px', fontSize: '3rem', color: 'var(--accent-color)' }}>// PROJECT UTSEDHA</h1>
        <p className="page-subtitle" style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.2rem', fontFamily: 'var(--font-primary)' }}>
          A specialized heavy-lift hexacopter initiative engineered to eradicate the need for scaffolding. We merge high-pressure industrial painting with autonomous robotics to redefine exterior altitude maintenance.
        </p>
      </div>

      {/* Main Image Banner */}
      <div style={{ width: '100%', height: '50vh', position: 'relative', overflow: 'hidden', borderTop: '2px solid var(--accent-color)', borderBottom: '2px solid var(--accent-color)' }}>
        <motion.img 
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          src={modernSkyscraper} 
          alt="Modern Architecture" 
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }}
        />
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 50%, rgba(0,0,0,1) 100%)' }}></div>
      </div>
      
      <div className="section-padding" style={{ paddingTop: '80px', display: 'flex', flexDirection: 'column', gap: '80px' }}>
        
        {/* The Origin Section */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '60px', alignItems: 'start' }}>
          <div>
            <h2 style={{ fontSize: 'clamp(2rem, 6vw, 2.5rem)', marginBottom: '1.5rem', fontFamily: 'var(--font-display)', color: 'var(--accent-color)', textTransform: 'uppercase' }}>ENGINEERED FOR ALTITUDE</h2>
            <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: 300, fontFamily: 'var(--font-primary)' }}>
              Commercial structural painting is an antiquated industry relying on dangerous, slow, and highly expensive rigging. Hanging crews from ropes or dropping millions of dollars on rigid metal scaffolding to paint a 40-story surface is inherently flawed.
            </p>
            <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: 300, fontFamily: 'var(--font-primary)' }}>
               Founded by Om Krishan, UTSEDHA UNMANNED PVT LTD was born to eliminate altitude risk via high-thrust, tether-assisted drone vehicles. By combining a Tarot 650 folding frame with 6 massive TOBITEK 5008-340KV BLDC motors, we established that a drone could safely lift a high-pressure 4500 PSI spray nozzle directly to any commercial facade.
            </p>
            <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem', fontWeight: 300, fontFamily: 'var(--font-primary)' }}>
               By pushing the computational limits of the NVIDIA Jetson Orin Nano, our hexacopter calculates wind-shear compensation, wall distancing, and trajectory simultaneously, fully replacing the human requirement at dangerous heights.
            </p>
          </div>
          
          <div className="glass-panel" style={{ padding: '40px', background: 'var(--bg-surface)', borderTop: '4px solid var(--accent-color)' }}>
             <h3 style={{ fontSize: '1.2rem', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '30px', color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>CORE PROTOCOLS</h3>
             <ul style={{ listStyle: 'none', padding: 0, fontFamily: 'var(--font-primary)' }}>
                <li style={{ padding: '20px 0', borderBottom: '1px solid rgba(251,249,228,0.1)', display: 'flex', gap: '15px' }}>
                    <Shield color="var(--accent-color)" size={24} />
                    <div>
                        <strong style={{ display: 'block', fontSize: '1.2rem', marginBottom: '5px', color: 'var(--text-primary)', textTransform: 'uppercase' }}>Zero Fall Risk</strong> 
                        <span style={{ color: 'var(--text-secondary)' }}>Replacing human scaffolding climbs with automated aerospace robotics.</span>
                    </div>
                </li>
                <li style={{ padding: '20px 0', borderBottom: '1px solid rgba(251,249,228,0.1)', display: 'flex', gap: '15px' }}>
                    <Cpu color="var(--accent-color)" size={24} />
                    <div>
                        <strong style={{ display: 'block', fontSize: '1.2rem', marginBottom: '5px', color: 'var(--text-primary)', textTransform: 'uppercase' }}>Autonomous Spray Paths</strong> 
                        <span style={{ color: 'var(--text-secondary)' }}>5x Distance sensor arrays ensure paint micron consistency at exactly 2.5m offset.</span>
                    </div>
                </li>
                <li style={{ padding: '20px 0', display: 'flex', gap: '15px' }}>
                    <Hexagon color="var(--accent-color)" size={24} />
                    <div>
                        <strong style={{ display: 'block', fontSize: '1.2rem', marginBottom: '5px', color: 'var(--text-primary)', textTransform: 'uppercase' }}>Zero Ground Footprint</strong> 
                        <span style={{ color: 'var(--text-secondary)' }}>Logistical ground operations are isolated to a single base station (HP Victus control center), rather than wrapping the entire city block in scaffolding.</span>
                    </div>
                </li>
             </ul>
          </div>
        </div>

        {/* Fabrication & Structure */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '60px', alignItems: 'center', marginTop: '40px' }}>
          <div className="glass-panel" style={{ padding: '40px', borderLeft: '4px solid var(--accent-color)' }}>
             <Database color="var(--accent-color)" size={40} style={{ marginBottom: '20px' }} />
             <h3 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-display)', marginBottom: '20px', textTransform: 'uppercase' }}>Tethered Fabrication</h3>
             <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', fontSize: '1.1rem', fontFamily: 'var(--font-primary)' }}>
                Every element of the UTSEDHA hexacopter is custom-fitted. We utilize ELEGOO PETG PRO filament in both grey and black for rapid, high-strength structural prototyping of our battery trays and nozzle mounts. 
                <br/><br/>
                Power is distributed via heavy gauge 16 AWG silicone wiring to handle the immense amp draw of our 6x TOBITEK D-Pro 40A ESCs, ensuring we never face a voltage drop during sudden vertical ascents while carrying a thick, paint-loaded hose. We secure our power banks (including the Xiaomi 10k mAh for auxiliary compute) using non-slip structural straps to prevent center-of-gravity shifts mid-flight.
             </p>
          </div>
          <div>
            <h2 style={{ fontSize: 'clamp(2rem, 6vw, 2.5rem)', marginBottom: '1.5rem', fontFamily: 'var(--font-display)', color: 'var(--accent-color)', textTransform: 'uppercase' }}>THE ARCHITECTURE IN MOTION</h2>
            <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: 300, fontFamily: 'var(--font-primary)' }}>
              Operating an industrial drone requires more than just motors. The heart of the system is the HP Victus Ryzen 7 ground control station hooked up to an LG 24-inch monitor, where the operator interfaces with the Pixhawk 6X Autopilot via the Skydroid T12 remote. 
            </p>
            <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem', fontWeight: 300, fontFamily: 'var(--font-primary)' }}>
              Once airborne, the drone's position is locked into the sky grid using the CUAV NEO 3 Pro GPS module. Meanwhile, the Arduino Nano acts as a sub-controller, routing distance data from all five SHARP sensors to correct the drone's pitch and roll in real-time, completely stabilizing the spray pattern against glass and concrete.
            </p>
            <button className="button-primary group" onClick={() => setIsModalOpen(true)}>
              VIEW GROUND STATION LOGS
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      <ComingSoonModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default About;
