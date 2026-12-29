import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { footerAbout, footerQuickLinks, footerContactInfo, footerPolicyLinks, footerSocialLinks } from '../../data/footerData';
import { industryLinks } from '../../data/industriesData';
import LogoImage from '../../assets/images/logo/PMI Solutions.png';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setSuccessMsg('Submitting...');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: 'ef703b89-4260-498d-90f8-5947a84ba4ab',
          subject: 'New PMIS Updates Subscription',
          email
        })
      });

      const result = await response.json();
      if (result.success) {
        setSuccessMsg('Thank you for subscribing to our updates!');
        setEmail('');
      } else {
        setSuccessMsg('Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Newsletter submission error:', error);
      setSuccessMsg('Network error. Please try again later.');
    }

    setTimeout(() => {
      setSuccessMsg('');
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="site-footer">
      <div className="container footer-top-grid">
        {/* Column 1: Brand & Newsletter */}
        <div className="footer-col brand-col">
          <Link to="/" className="footer-logo-area">
            <div className="footer-logo-chip">
              <img src={LogoImage} alt="PMI Solutions Logo" className="footer-logo" />
            </div>
            <div className="footer-brand-text">
              <span className="footer-brand-main">PMI</span>
              <span className="footer-brand-sub">SOLUTIONS</span>
            </div>
          </Link>
          <p className="footer-subtext">{footerAbout.subText}</p>

          <div className="footer-social-row">
            {footerSocialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-linkedin-btn"
                aria-label="Follow PMI Solutions on LinkedIn"
              >
                <FaLinkedin size={16} />
                <span>LinkedIn</span>
              </a>
            ))}
          </div>

          <form className="footer-newsletter" onSubmit={handleSubscribe}>
            <label htmlFor="footer-email" className="newsletter-label">Stay updated on hiring &amp; workforce insights</label>
            <div className="newsletter-inline">
              <input
                id="footer-email"
                type="email"
                placeholder="Work email address"
                className="footer-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary footer-submit-btn" disabled={subscribed}>
                Subscribe
              </button>
            </div>
            {successMsg && <span className="newsletter-status">{successMsg}</span>}
          </form>
        </div>

        {/* Column 2: Navigation */}
        <div className="footer-col">
          <h4 className="footer-heading">Company</h4>
          <ul className="footer-links-list">
            {footerQuickLinks.map((link, idx) => (
              <li key={idx}>
                <Link to={link.path} className="footer-link-item">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Industries */}
        <div className="footer-col">
          <h4 className="footer-heading">Industries</h4>
          <ul className="footer-links-list">
            {industryLinks.map((ind) => (
              <li key={ind.id}>
                <Link to={ind.path} className="footer-link-item">
                  {ind.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div className="footer-col">
          <h4 className="footer-heading">Contact</h4>
          <div className="footer-contact-list">
            <a href={`mailto:${footerContactInfo.email}`} className="footer-contact-row">
              <FaEnvelope className="footer-contact-icon" aria-hidden="true" />
              <span>{footerContactInfo.email}</span>
            </a>
            {footerContactInfo.phones.map((num, i) => (
              <a key={i} href={`tel:${num.replace(/\s/g, '')}`} className="footer-contact-row">
                <FaPhoneAlt className="footer-contact-icon" aria-hidden="true" />
                <span>{num}</span>
              </a>
            ))}
            {footerContactInfo.addresses.map((addr, idx) => (
              <div key={idx} className="footer-address-item">
                <FaMapMarkerAlt className="footer-contact-icon" aria-hidden="true" />
                <div>
                  <strong>{addr.name}</strong>
                  <p>{addr.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Column 4: Policies */}
        <div className="footer-col">
          <h4 className="footer-heading">Legal</h4>
          <ul className="footer-links-list">
            {footerPolicyLinks.map((link, idx) => (
              <li key={idx}>
                <Link to={link.path} className="footer-link-item">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="copyright">&copy; {new Date().getFullYear()} PMI Solutions. All Rights Reserved.</p>
          <p className="footer-disclaimer">
            Third-Party Recruitment &amp; Manpower Staffing Agency — Construction, IT, and Oil &amp; Gas.
          </p>
        </div>
      </div>

      <style>{`
        .site-footer {
          background: var(--gradient-navy);
          color: #CBD5E1;
          padding-top: 4.25rem;
          border-top: 3px solid var(--accent-color);
        }

        .footer-top-grid {
          display: grid;
          grid-template-columns: 1.75fr 0.75fr 1fr 1.45fr 0.8fr;
          gap: 2rem;
          padding-bottom: 3.5rem;
        }

        .footer-col {
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
        }

        .footer-logo-area {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          width: fit-content;
        }

        .footer-logo-chip {
          background: #FFFFFF;
          border-radius: 10px;
          padding: 6px 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .footer-logo {
          height: 36px;
          width: auto;
          object-fit: contain;
        }

        .footer-brand-text {
          display: flex;
          flex-direction: column;
          font-family: var(--font-heading);
        }

        .footer-brand-main {
          color: #FFFFFF;
          font-size: 1.3rem;
          font-weight: 800;
          letter-spacing: 0.04em;
          line-height: 1;
        }

        .footer-brand-sub {
          color: var(--accent-color);
          font-size: 0.62rem;
          font-weight: 700;
          letter-spacing: 0.28em;
          margin-top: 3px;
        }

        .footer-subtext {
          color: #94A3B8;
          font-size: 0.92rem;
          line-height: 1.6;
          max-width: 360px;
          margin: 0;
        }

        .footer-linkedin-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 0.5rem 0.95rem;
          border-radius: var(--radius-sm);
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.14);
          color: #FFFFFF;
          font-size: 0.85rem;
          font-weight: 600;
          transition: background-color var(--transition-fast), border-color var(--transition-fast);
        }

        .footer-linkedin-btn:hover {
          background: #0A66C2;
          border-color: #0A66C2;
        }

        .footer-newsletter {
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
          max-width: 360px;
          margin-top: 0.25rem;
        }

        .newsletter-label {
          font-size: 0.82rem;
          font-weight: 500;
          color: #CBD5E1;
        }

        .newsletter-inline {
          display: flex;
          gap: 0.5rem;
        }

        .footer-input {
          flex: 1;
          min-width: 0;
          padding: 0.65rem 0.9rem;
          border-radius: var(--radius-sm);
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(255, 255, 255, 0.06);
          color: #FFFFFF;
          font-size: 0.88rem;
        }

        .footer-input::placeholder {
          color: #94A3B8;
        }

        .footer-input:focus {
          border-color: var(--accent-color);
          background: rgba(255, 255, 255, 0.1);
        }

        .footer-submit-btn {
          padding: 0.62rem 1.15rem;
          font-size: 0.85rem;
          min-height: 42px;
        }

        .newsletter-status {
          font-size: 0.8rem;
          color: #86EFAC;
        }

        .footer-heading {
          color: #FFFFFF;
          font-size: 0.88rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 0.2rem;
          position: relative;
          padding-bottom: 0.6rem;
        }

        .footer-heading::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 28px;
          height: 2px;
          background: var(--accent-color);
        }

        .footer-links-list {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .footer-link-item {
          color: #CBD5E1;
          font-size: 0.92rem;
          transition: color var(--transition-fast), transform var(--transition-fast);
          display: inline-block;
        }

        .footer-link-item:hover {
          color: #FFFFFF;
          transform: translateX(3px);
        }

        .footer-contact-list {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .footer-contact-row,
        .footer-address-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.88rem;
          color: #CBD5E1;
          line-height: 1.5;
        }

        .footer-contact-row:hover {
          color: #FFFFFF;
        }

        .footer-contact-icon {
          color: var(--accent-color);
          margin-top: 4px;
          flex-shrink: 0;
          font-size: 0.9rem;
        }

        .footer-address-item strong {
          display: block;
          color: #FFFFFF;
          font-weight: 600;
          margin-bottom: 2px;
        }

        .footer-address-item p {
          margin: 0;
          color: #94A3B8;
          font-size: 0.83rem;
        }

        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding: 1.35rem 0;
          background: rgba(5, 16, 31, 0.45);
        }

        .footer-bottom-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .copyright,
        .footer-disclaimer {
          margin: 0;
          font-size: 0.83rem;
          color: #94A3B8;
        }

        @media (max-width: 1024px) {
          .footer-top-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .footer-top-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .newsletter-inline {
            flex-direction: column;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
