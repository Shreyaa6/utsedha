import React from 'react';
import { Cpu, Power, Navigation, Ruler, HardDrive, Wrench } from 'lucide-react';
import './Home.css';

const Product = () => {
  return (
    <div className="page-container" style={{ minHeight: '100vh', paddingTop: '100px', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }}>
      {/* HUD Header */}
      <div className="text-center" style={{ marginBottom: '80px' }}>
         <h3 style={{ color: 'var(--accent-color)', fontFamily: 'var(--font-primary)', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '10px' }}>// HARDWARE ARCHITECTURE //</h3>
         <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 8vw, 4rem)', letterSpacing: '2px', textTransform: 'uppercase' }}>UTSEDHA SYSTEM CORE</h1>
         <div style={{ height: '2px', width: '100px', backgroundColor: 'var(--accent-color)', margin: '20px auto' }}></div>
      </div>

      <div style={{ padding: '0 5%', display: 'flex', flexDirection: 'column', gap: '80px', paddingBottom: '100px' }}>
         
         {/* Core Specs Grid */}
         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            
            <div className="glass-panel" style={{ padding: '40px', borderTop: '4px solid var(--accent-color)' }}>
               <Cpu color="var(--accent-color)" size={32} style={{ marginBottom: '15px' }} />
               <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '20px', color: 'var(--text-primary)', textTransform: 'uppercase' }}>Computing & Control</h3>
               <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontFamily: 'var(--font-primary)', fontSize: '1.2rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                 <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(251,249,228,0.1)', paddingBottom: '10px' }}>
                    <span>Companion Computer:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>NVIDIA Jetson Orin Nano Super Dev Kit</strong>
                 </li>
                 <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(251,249,228,0.1)', paddingBottom: '10px' }}>
                    <span>Flight Controller:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>Holybro Pixhawk 6X Autopilot</strong>
                 </li>
                 <li style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '10px' }}>
                    <span>Microcontroller:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>Arduino Nano (ATmega328P)</strong>
                 </li>
               </ul>
            </div>

            <div className="glass-panel" style={{ padding: '40px', borderTop: '4px solid var(--accent-color)' }}>
               <Navigation color="var(--accent-color)" size={32} style={{ marginBottom: '15px' }} />
               <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '20px', color: 'var(--text-primary)', textTransform: 'uppercase' }}>Comm & Navigation</h3>
               <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontFamily: 'var(--font-primary)', fontSize: '1.2rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                 <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(251,249,228,0.1)', paddingBottom: '10px' }}>
                    <span>Remote Controller:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>SKYDROID T12 + Receiver</strong>
                 </li>
                 <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(251,249,228,0.1)', paddingBottom: '10px' }}>
                    <span>Vision System:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>SKYDROID FPV Camera</strong>
                 </li>
                 <li style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '10px' }}>
                    <span>GPS Module:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>CUAV NEO 3 Pro</strong>
                 </li>
               </ul>
            </div>

            <div className="glass-panel" style={{ padding: '40px', borderTop: '4px solid var(--accent-color)' }}>
               <Power color="var(--accent-color)" size={32} style={{ marginBottom: '15px' }} />
               <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '20px', color: 'var(--text-primary)', textTransform: 'uppercase' }}>Power System</h3>
               <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontFamily: 'var(--font-primary)', fontSize: '1.2rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                 <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(251,249,228,0.1)', paddingBottom: '10px' }}>
                    <span>Main Battery:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>2x GenX 22.2V 6S 10000mAh LiPo</strong>
                 </li>
                 <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(251,249,228,0.1)', paddingBottom: '10px' }}>
                    <span>Auxiliary Power:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>Xiaomi Power Bank 4i 10000mAh</strong>
                 </li>
                 <li style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '10px' }}>
                    <span>Compute Power:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>UPS Module for Jetson Nano</strong>
                 </li>
               </ul>
            </div>

         </div>

         {/* Second Row Specs Grid */}
         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            
            <div className="glass-panel" style={{ padding: '40px', borderTop: '4px solid var(--accent-color)' }}>
               <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
                  <Wrench color="var(--accent-color)" size={32} />
               </div>
               <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '20px', color: 'var(--text-primary)', textTransform: 'uppercase' }}>Propulsion & Frame</h3>
               <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontFamily: 'var(--font-primary)', fontSize: '1.2rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                 <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(251,249,228,0.1)', paddingBottom: '10px' }}>
                    <span>Motors:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>6x TOBITEK BLDC 5008-340KV</strong>
                 </li>
                 <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(251,249,228,0.1)', paddingBottom: '10px' }}>
                    <span>Speed Controllers:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>6x TOBITEK D-Pro 6S 40A ESC</strong>
                 </li>
                 <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(251,249,228,0.1)', paddingBottom: '10px' }}>
                    <span>Propellers:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>TOBITEK 1760 (CW + CCW)</strong>
                 </li>
                 <li style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '10px' }}>
                    <span>Structure:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>Tarot 650 Foldable Custom Frame</strong>
                 </li>
               </ul>
            </div>

            <div className="glass-panel" style={{ padding: '40px', borderTop: '4px solid var(--accent-color)' }}>
               <Ruler color="var(--accent-color)" size={32} style={{ marginBottom: '15px' }} />
               <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '20px', color: 'var(--text-primary)', textTransform: 'uppercase' }}>Sensors & Fabrication</h3>
               <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontFamily: 'var(--font-primary)', fontSize: '1.2rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                 <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(251,249,228,0.1)', paddingBottom: '10px' }}>
                    <span>Distance Array:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>5x SHARP GP2Y0A710K0F</strong>
                 </li>
                 <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(251,249,228,0.1)', paddingBottom: '10px' }}>
                    <span>Custom Parts:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>ELEGOO PETG PRO (Grey/Black/White)</strong>
                 </li>
                 <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(251,249,228,0.1)', paddingBottom: '10px' }}>
                    <span>Visuals:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>WS2812B RGB LED Strip (5m)</strong>
                 </li>
                 <li style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '10px' }}>
                    <span>Wiring:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>16 AWG Silicone, XT90/XT60, 3.5mm Banana</strong>
                 </li>
               </ul>
            </div>

            <div className="glass-panel" style={{ padding: '40px', borderTop: '4px solid var(--accent-color)' }}>
               <HardDrive color="var(--accent-color)" size={32} style={{ marginBottom: '15px' }} />
               <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '20px', color: 'var(--text-primary)', textTransform: 'uppercase' }}>Base Station & Storage</h3>
               <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontFamily: 'var(--font-primary)', fontSize: '1.2rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                 <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(251,249,228,0.1)', paddingBottom: '10px' }}>
                    <span>Ground Control:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>HP Victus Ryzen 7 (RTX 4050)</strong>
                 </li>
                 <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(251,249,228,0.1)', paddingBottom: '10px' }}>
                    <span>Display Terminal:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>LG 24-inch Full HD Monitor</strong>
                 </li>
                 <li style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(251,249,228,0.1)', paddingBottom: '10px' }}>
                    <span>I/O Interface:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>Portronics 6-in-1 USB-C Hub</strong>
                 </li>
                 <li style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '10px' }}>
                    <span>Data Storage:</span> <strong style={{ color: 'var(--text-primary)', textAlign: 'right', maxWidth: '60%' }}>HP 64GB & SanDisk Ultra 64GB microSDXC</strong>
                 </li>
               </ul>
            </div>

         </div>

      </div>
    </div>
  );
};

export default Product;
