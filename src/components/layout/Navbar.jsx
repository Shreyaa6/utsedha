import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [click, setClick] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => setClick(!click);
  const closeMobileMenu = () => setClick(false);

  return (
    <nav className={scrolled ? "navbar scrolled" : "navbar"}>
      <div className="navbar-container">
        
        <div className="menu-icon" onClick={handleClick}>
          {click ? <X color="var(--accent-color)" size={32} /> : <Menu color="var(--accent-color)" size={32} />}
        </div>

        <ul className={click ? 'nav-menu active' : 'nav-menu'}>
          <li className="nav-item">
            <Link to="/product" className="nav-links" onClick={closeMobileMenu}>
              Product 
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-links" onClick={closeMobileMenu}>
              About
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/blog" className="nav-links" onClick={closeMobileMenu}>
              Blog
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-links" onClick={closeMobileMenu}>
              Contact
            </Link>
          </li>
        </ul>

        <Link to="/" className="navbar-logo" aria-label="Home" onClick={closeMobileMenu} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, letterSpacing: '3px', color: 'var(--text-primary)' }}>
            UTSEDHA UNMANNED
          </span>
          <span style={{ fontFamily: 'var(--font-primary)', fontSize: '0.6rem', letterSpacing: '2px', color: 'var(--text-secondary)' }}>PVT LTD</span>
        </Link>
        
        <div className="nav-cta">
          <button className="button-primary">Buy Now</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
