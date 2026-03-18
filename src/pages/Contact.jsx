import React, { useState } from 'react';
import ComingSoonModal from '../components/ComingSoonModal';
import { Mail, Phone, MapPin, TerminalSquare, AlertTriangle } from 'lucide-react';
import './Home.css';

const Contact = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="page-container" style={{ minHeight: '100vh', paddingTop: '100px', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }}>
      <div className="section-padding" style={{ paddingBottom: '40px', textAlign: 'center' }}>
        <TerminalSquare size={48} color="var(--accent-color)" style={{ margin: '0 auto 20px auto' }} />
        <h1 className="page-title" style={{ fontFamily: 'var(--font-display)', textTransform: 'uppercase', letterSpacing: '4px', fontSize: 'clamp(2rem, 8vw, 3rem)' }}>// SECURE COMM-LINK</h1>
        <p className="page-subtitle" style={{ maxWidth: '600px', margin: '0 auto', fontFamily: 'var(--font-primary)' }}>
          Establish a direct connection with the UTSEDHA command center. Available for commercial structural assessments and technical debriefings.
        </p>
      </div>

      <div className="section-padding" style={{ paddingTop: '40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '60px', maxWidth: '1200px', margin: '0 auto' }}>
          
          {/* Contact Form */}
          <div className="glass-panel" style={{ padding: '40px', borderTop: '4px solid var(--accent-color)' }}>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', fontFamily: 'var(--font-display)', textTransform: 'uppercase' }}>TRANSMIT SIGNAL</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontFamily: 'var(--font-primary)' }}>Enter your logistics parameter to receive a prompt response from ground control.</p>
            
            <form onSubmit={(e) => { e.preventDefault(); setIsModalOpen(true); }} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontFamily: 'var(--font-primary)' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--accent-color)', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Operative Name</label>
                <input type="text" placeholder="John Doe" style={{ width: '100%', padding: '14px', borderRadius: '0px', border: '1px solid var(--border-color)', background: 'rgba(251, 249, 228, 0.05)', color: 'var(--text-primary)', fontFamily: 'var(--font-primary)' }} required />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--accent-color)', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Frequency (Email)</label>
                <input type="email" placeholder="john@company.com" style={{ width: '100%', padding: '14px', borderRadius: '0px', border: '1px solid var(--border-color)', background: 'rgba(251, 249, 228, 0.05)', color: 'var(--text-primary)', fontFamily: 'var(--font-primary)' }} required />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--accent-color)', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Structure Parameters / Needs</label>
                <textarea placeholder="Describe the height, location, and coating requirements..." style={{ width: '100%', padding: '14px', borderRadius: '0px', border: '1px solid var(--border-color)', background: 'rgba(251, 249, 228, 0.05)', color: 'var(--text-primary)', minHeight: '150px', resize: 'vertical', fontFamily: 'var(--font-primary)' }} required></textarea>
              </div>
              <button type="submit" className="button-primary" style={{ marginTop: '1rem', width: '100%' }}>
                EXECUTE TRANSMISSION
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <div className="glass-panel" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '30px', borderLeft: '4px solid var(--accent-color)' }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '20px', fontFamily: 'var(--font-display)' }}>Command Base</h3>
                <div style={{ display: 'flex', gap: '15px' }}>
                   <MapPin color="var(--accent-color)" size={24} style={{ flexShrink: 0 }} />
                   <div>
                      <p style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '5px' }}>REGISTERED BASE</p>
                      <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', fontFamily: 'var(--font-primary)' }}>C/O OM KRISHAN, VPO KAULAN WALA BHOOD<br/>Kw Bhood, Sirmaur, Nahan<br/>Himachal Pradesh, India, 173026</p>
                   </div>
                </div>
              </div>

              <div style={{ height: '1px', background: 'rgba(251,249,228,0.1)' }}></div>

              <div>
                <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                   <Mail color="var(--accent-color)" size={24} style={{ flexShrink: 0 }} />
                   <div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '5px' }}>Comms Array</p>
                      <p style={{ fontWeight: 600, fontSize: '1.1rem' }}>info@utsedha.com</p>
                   </div>
                </div>
                <div style={{ display: 'flex', gap: '15px' }}>
                   <Phone color="var(--accent-color)" size={24} style={{ flexShrink: 0 }} />
                   <div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '5px' }}>Direct Line</p>
                      <p style={{ fontWeight: 600, fontSize: '1.1rem' }}>+91 78766 00529</p>
                   </div>
                </div>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '30px', background: 'rgba(91, 136, 178, 0.1)', border: '1px solid var(--accent-color)', display: 'flex', gap: '20px', alignItems: 'center' }}>
               <AlertTriangle color="var(--accent-color)" size={32} />
               <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.5, fontFamily: 'var(--font-primary)' }}>
                  <strong>NOTICE:</strong> Due to heavy hardware prototyping loads and high-wind live-testing schedules, standard communication latency is rated at 24-48 hours. For emergency deployment inquiries, prefix your Operative Name with "URGENT".
               </p>
            </div>
          </div>

        </div>
      </div>

      <ComingSoonModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Contact;
