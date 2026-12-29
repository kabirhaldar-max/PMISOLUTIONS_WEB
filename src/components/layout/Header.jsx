import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { menuLinks, ctaButton } from '../../data/menuData';
import { FaBars, FaTimes, FaArrowRight } from 'react-icons/fa';
import LogoImage from '../../assets/images/logo/PMI Solutions.png';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.add('light-theme');
    localStorage.setItem('theme', 'light');
  }, []);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    closeMenu();
  }, [location]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'header-scrolled' : ''}`}>
        <div className="container header-container">
          <Link to="/" className="logo-area" onClick={closeMenu} aria-label="PMI Solutions Home">
            <img src={LogoImage} alt="PMI Solutions Logo" className="header-logo" />
            <div className="logo-text-wrapper">
              <span className="logo-main-text">PMI</span>
              <span className="logo-sub-text">SOLUTIONS</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Primary Navigation">
            <ul className="nav-links">
              {menuLinks.map((link, idx) => (
                <li key={idx} className="nav-item">
                  <NavLink
                    to={link.path}
                    className={({ isActive }) => (isActive ? 'nav-link active-link' : 'nav-link')}
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link to={ctaButton.path} className="btn btn-primary header-cta">
              {ctaButton.text}
              <FaArrowRight size={12} aria-hidden="true" />
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="mobile-toggle-btn"
            onClick={toggleMenu}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile Backdrop */}
      {isOpen && <div className="mobile-backdrop" onClick={closeMenu} aria-hidden="true" />}

      {/* Mobile Drawer */}
      <aside className={`mobile-nav-drawer ${isOpen ? 'drawer-open' : ''}`} aria-label="Mobile Navigation">
        <div className="mobile-drawer-header">
          <span className="drawer-brand">PMI <span className="text-accent">SOLUTIONS</span></span>
          <button type="button" className="mobile-close-btn" onClick={closeMenu} aria-label="Close menu">
            <FaTimes size={20} />
          </button>
        </div>
        <ul className="mobile-nav-links">
          {menuLinks.map((link, idx) => (
            <li key={idx} className="mobile-nav-item">
              <NavLink
                to={link.path}
                className={({ isActive }) => (isActive ? 'mobile-nav-link active-link' : 'mobile-nav-link')}
                onClick={closeMenu}
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="mobile-drawer-footer">
          <Link to={ctaButton.path} className="btn btn-primary w-100" onClick={closeMenu}>
            {ctaButton.text}
            <FaArrowRight size={12} aria-hidden="true" />
          </Link>
          <p className="drawer-tagline">Third-Party Recruitment &amp; Manpower Staffing Agency</p>
        </div>
      </aside>

      <style>{`
        .site-header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 76px;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(226, 232, 240, 0.85);
          transition: height var(--transition-fast), box-shadow var(--transition-fast), background-color var(--transition-fast);
          display: flex;
          align-items: center;
        }

        .header-scrolled {
          height: 68px;
          background: rgba(255, 255, 255, 0.98);
          box-shadow: var(--nav-shadow);
        }

        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
          width: 100%;
        }

        .logo-area {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .header-logo {
          height: 44px;
          width: auto;
          object-fit: contain;
          transition: height var(--transition-fast);
        }

        .header-scrolled .header-logo {
          height: 38px;
        }

        .logo-text-wrapper {
          display: flex;
          flex-direction: column;
          font-family: var(--font-heading);
          color: var(--primary-color);
        }

        .logo-main-text {
          font-size: 1.28rem;
          font-weight: 800;
          letter-spacing: 0.04em;
          line-height: 0.98;
        }

        .logo-sub-text {
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.28em;
          color: var(--accent-color);
          line-height: 1;
          margin-top: 3px;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .nav-link {
          font-size: 0.93rem;
          font-weight: 500;
          color: var(--text-body);
          padding: 0.5rem 0.95rem;
          border-radius: var(--radius-sm);
          position: relative;
          transition: color var(--transition-fast), background-color var(--transition-fast);
        }

        .nav-link:hover {
          color: var(--primary-color);
          background-color: var(--bg-secondary);
        }

        .nav-link.active-link {
          color: var(--accent-hover) !important;
          font-weight: 600;
          background-color: var(--accent-soft);
        }

        .header-cta {
          padding: 0.62rem 1.3rem;
          font-size: 0.88rem;
          min-height: 40px;
          border-radius: var(--radius-sm);
        }

        .mobile-toggle-btn {
          display: none;
          width: 44px;
          height: 44px;
          border-radius: var(--radius-sm);
          align-items: center;
          justify-content: center;
          color: var(--primary-color);
          border: 1px solid var(--border-color);
          background: #FFFFFF;
        }

        .mobile-backdrop {
          display: none;
        }

        .mobile-nav-drawer {
          display: none;
        }

        @media (max-width: 960px) {
          .desktop-nav {
            display: none;
          }

          .mobile-toggle-btn {
            display: inline-flex;
          }

          .mobile-backdrop {
            display: block;
            position: fixed;
            inset: 0;
            background: rgba(11, 31, 58, 0.48);
            backdrop-filter: blur(2px);
            z-index: 1090;
          }

          .mobile-nav-drawer {
            display: flex;
            flex-direction: column;
            position: fixed;
            top: 0;
            right: -100%;
            width: min(85vw, 330px);
            height: 100vh;
            background: #FFFFFF;
            box-shadow: -12px 0 40px rgba(11, 31, 58, 0.16);
            transition: right var(--transition-normal);
            z-index: 1100;
            padding: 1.25rem 1.5rem 2rem;
          }

          .drawer-open {
            right: 0;
          }

          .mobile-drawer-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding-bottom: 1rem;
            border-bottom: 1px solid var(--border-color);
            margin-bottom: 1rem;
          }

          .drawer-brand {
            font-family: var(--font-heading);
            font-weight: 800;
            font-size: 1.1rem;
            color: var(--primary-color);
            letter-spacing: 0.04em;
          }

          .mobile-close-btn {
            width: 40px;
            height: 40px;
            border-radius: var(--radius-sm);
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--text-body);
            background: var(--bg-secondary);
          }

          .mobile-nav-links {
            display: flex;
            flex-direction: column;
            gap: 0.35rem;
            flex: 1;
          }

          .mobile-nav-link {
            display: block;
            font-size: 1.02rem;
            font-weight: 600;
            color: var(--text-dark);
            padding: 0.85rem 0.9rem;
            border-radius: var(--radius-sm);
            transition: background-color var(--transition-fast), color var(--transition-fast);
          }

          .mobile-nav-link:hover,
          .mobile-nav-link.active-link {
            background: var(--accent-soft);
            color: var(--accent-hover) !important;
          }

          .mobile-drawer-footer {
            padding-top: 1.25rem;
            border-top: 1px solid var(--border-color);
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
          }

          .drawer-tagline {
            font-size: 0.78rem;
            color: var(--text-muted);
            text-align: center;
            margin: 0;
          }
        }
      `}</style>
    </>
  );
};

export default Header;
