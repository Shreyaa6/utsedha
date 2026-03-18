import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer relative">
      <div className="footer-background-text">UTSEDHA UNMANNED</div>
      
      <div className="footer-container">
        <div className="footer-menus">
          <div className="footer-col">
            <h3>LOGISTICS</h3>
            <ul className="footer-links">
              <li><Link to="/product">System Architecture</Link></li>
              <li><Link to="/product">Flight Metrics</Link></li>
              <li><Link to="/product">Payload Sensors</Link></li>
              <li><Link to="/product">Ground Control</Link></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h3>COMMAND</h3>
            <ul className="footer-links">
              <li><Link to="/about">Core Protocols</Link></li>
              <li><Link to="/blog">Developer Logs</Link></li>
              <li><Link to="/contact">Comm-Link</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>NETWORK</h3>
            <ul className="footer-links">
              <li><a href="#">GitHub Repository</a></li>
              <li><a href="#">Terminal Network</a></li>
              <li><a href="#">Discord Server</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-logo-circle">
          <div className="circular-text">
            <svg viewBox="0 0 100 100">
              <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent"/>
              <text>
                <textPath href="#circlePath" startOffset="0" textLength="232">
                  UTSEDHA UNMANNED PVT LTD • SYS ONLINE • 
                </textPath>
              </text>
            </svg>
          </div>
          <div className="center-letter">U</div>
        </div>
      </div>

      <div className="footer-bottom">
        // Utsedha Unmanned Pvt Ltd © 2026 // ALL SYSTEMS NOMINAL //
      </div>
    </footer>
  );
};

export default Footer;
