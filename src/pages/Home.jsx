import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight, Search, ShieldCheck, Zap, Droplet } from 'lucide-react';
import Drone3D from '../components/Drone3D';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Background massive text */}
      <div className="hero-bg-text">UTSEDHA UNMANNED</div>

      <section className="hero-section">
        {/* 360 Drone Viewer - Full screen absolute positioned */}
        <div className="hero-drone-container">
           <Drone3D />
        </div>

        {/* Top layer content */}
        <div className="hero-content-layer">
          
          <motion.div 
            className="hero-main-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <h1 style={{ letterSpacing: '2px', textTransform: 'uppercase' }}>UTSEDHA HEAVY-LIFT<br/>PAINTER</h1>
            <p style={{ fontSize: '1.2rem', fontFamily: 'var(--font-primary)', letterSpacing: '0.5px' }}>Industrial autonomous drone system designed to paint class-A commercial facades. Fully tethered. Zero scaffolding. Zero human altitude risk.</p>
            <button className="btn-blue" onClick={() => window.location.href='/product'}>View Specs</button>
          </motion.div>

          <div className="hero-bottom-bar">
             <motion.div 
               className="floating-card bottom-left"
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.8, delay: 0.6 }}
             >
                <h2>10x</h2>
                <p style={{ textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>Faster Deployment <br/>No Scaffolding</p>
                <div className="card-link">Discover our Technology <span className="icon-circle"><ArrowRight size={12}/></span></div>
             </motion.div>

             <motion.div 
               className="floating-toolbar"
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, delay: 0.8 }}
             >
                <div className="toolbar-item">Coating Type <ChevronDown size={14}/></div>
                <div className="toolbar-divider"></div>
                <div className="toolbar-item">Structure Size <ChevronDown size={14}/></div>
                <div className="toolbar-search"><Search size={16}/></div>
             </motion.div>

             <motion.div 
               className="floating-card bottom-right"
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.8, delay: 1.0 }}
             >
                <h3>Industrial<br/>Scale Finish</h3>
             </motion.div>
          </div>

        </div>
      </section>

      {/* Philosophy Section */}
      <section className="philosophy-section section-padding">
        <div className="grid-2-col">
          <div className="col-text">
            <h4 className="section-label" style={{ letterSpacing: '4px' }}>// SYSTEM OVERVIEW</h4>
            <h2 className="section-heading" style={{ textTransform: 'uppercase' }}>Autonomous<br/>Aerial Coating.</h2>
            <p className="section-desc">
              Deploying specialized UAVs to handle commercial high-rise painting. Cut project timelines from months to weeks. Eradicate scaffolding costs completely. Maintain perfect coat consistency via LiDAR precision.
            </p>
            <button className="link-button group">
              Discover our Technology 
              <ArrowRight size={16} className="ml-2" />
            </button>
          </div>
          <div className="col-image glass-panel">
            <div className="stat-card">
               <h3 className="stat-number">100%</h3>
               <p className="stat-label">Scaffolding Free</p>
            </div>
            <div className="stat-card">
               <h3 className="stat-number">ZERO</h3>
               <p className="stat-label">Human Fall Risk</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section section-padding">
         <div className="text-center mb-16">
            <h2 className="section-heading" style={{ textTransform: 'uppercase', letterSpacing: '2px' }}>CORE CAPABILITIES</h2>
         </div>
         <div className="features-grid">
            <div className="feature-card glass-panel" style={{ background: 'rgba(18, 44, 79, 0.8)' }}>
               <ShieldCheck size={40} strokeWidth={1} className="feature-icon" color="var(--accent-color)" style={{ marginBottom: '1.5rem' }} />
               <h3 className="feature-title" style={{ textTransform: 'uppercase' }}>Zero-Risk Operation</h3>
               <p className="feature-desc">Crews stay on the ground. The drone handles the altitude. Total elimination of fall-risk liabilities.</p>
            </div>
            <div className="feature-card glass-panel" style={{ background: 'rgba(18, 44, 79, 0.8)' }}>
               <Zap size={40} strokeWidth={1} className="feature-icon" color="var(--accent-color)" style={{ marginBottom: '1.5rem' }} />
               <h3 className="feature-title" style={{ textTransform: 'uppercase' }}>Autonomous Routing</h3>
               <p className="feature-desc">AI-guided flight patterns ensure perfectly mapped coverage over complex architectural geometry.</p>
            </div>
            <div className="feature-card glass-panel" style={{ background: 'rgba(18, 44, 79, 0.8)' }}>
               <Droplet size={40} strokeWidth={1} className="feature-icon" color="var(--accent-color)" style={{ marginBottom: '1.5rem' }} />
               <h3 className="feature-title" style={{ textTransform: 'uppercase' }}>4500 PSI Output</h3>
               <p className="feature-desc">High-pressure airless nozzles guarantee a perfectly even, streak-free coat on exterior walls at a locked 2.5m distance.</p>
            </div>
         </div>
      </section>

    </div>
  );
};

export default Home;
