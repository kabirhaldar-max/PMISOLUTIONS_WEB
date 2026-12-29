import React from 'react';
import { Link } from 'react-router-dom';
import SectionWrapper from '../components/shared/SectionWrapper';
import LogoImage from '../assets/images/logo/PMI Solutions.png';
import MountainImage from '../assets/images/impact_mountain.png';
import { FaHardHat, FaLaptopCode, FaOilCan, FaRocket, FaCompass } from 'react-icons/fa';

const About = () => {
  return (
    <div className="about-page-luxury" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-dark)', overflow: 'hidden', paddingTop: '100px' }}>
      <div className="aurora-mesh">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      {/* 1. Header */}
      <section className="page-header py-xl text-center">
        <div className="container animate-fade-in" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-badge-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(15,23,42,0.05)', border: '1px solid rgba(15,23,42,0.12)', padding: '0.35rem 0.95rem', borderRadius: '50px', marginBottom: '1rem' }}>
            <span className="badge-glow" style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-color)', boxShadow: '0 0 10px var(--accent-color)' }}></span>
            <span className="badge-text" style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.5px', color: 'var(--text-dark)', textTransform: 'uppercase' }}>Who We Are</span>
          </div>
          <h1 className="about-title" style={{ fontSize: '3rem', fontWeight: 800, letterSpacing: '-1px', marginBottom: '1.5rem' }}>
            Your Trusted Partner for <br />
            <span className="text-glow-orange" style={{ background: 'linear-gradient(135deg, #FF7A00 0%, #FF9E2A 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Recruitment &amp; Manpower</span>
          </h1>
          <p className="lead-p" style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.8', maxWidth: '880px', margin: '0 auto', textAlign: 'justify' }}>
            PMI Solutions was incorporated in 2024 with a clear purpose: to serve as a dependable third-party recruitment and manpower staffing agency helping organizations build capable, safety-conscious, and high-performing teams. Founded by <strong>Harish Sharma</strong>, the company operates on the principles of integrity, transparency, and execution excellence across <strong>Construction</strong>, <strong>Information Technology (IT)</strong>, and <strong>Oil &amp; Gas / Petroleum</strong>.
          </p>
        </div>
      </section>

      {/* 2. Intro Section */}
      <SectionWrapper bg="transparent">
        <div className="grid grid-2 gap-xl align-center" style={{ position: 'relative', zIndex: 2 }}>
          <div className="about-intro-text flex-column gap-md animate-fade-in">
            <h2 style={{ fontSize: '2rem', fontWeight: 700, borderLeft: '4px solid var(--accent-color)', paddingLeft: '1rem', marginBottom: '0.5rem' }}>PMI Solutions</h2>
            <p style={{ fontSize: '1.02rem', lineHeight: '1.8', textAlign: 'justify', color: 'var(--text-dark)' }}>
              At PMI Solutions, we act as an extension of our clients' HR and project leadership teams. Whether supporting construction requirements for companies like Clark Construction, placing specialized IT professionals, or mobilizing safety-critical Oil &amp; Gas manpower, we focus on quality screening, fast turnaround, and seamless coordination.
            </p>
            <p style={{ fontSize: '1.02rem', lineHeight: '1.8', textAlign: 'justify', color: 'var(--text-dark)' }}>
              Our recruitment specialists manage the entire hiring lifecycle—from candidate sourcing, screening, and interview coordination to onboarding, documentation, and ongoing workforce management for permanent and contract engagements.
            </p>
            <p style={{ fontSize: '1.02rem', lineHeight: '1.8', textAlign: 'justify', color: 'var(--text-dark)' }}>
              By combining structured hiring processes with deep sector familiarity, PMI Solutions enables enterprises to reduce time-to-hire, maintain compliance, and keep critical projects moving without interruption.
            </p>
            <div className="actions flex gap-sm my-sm">
              <Link to="/what-we-do" className="btn btn-primary">Explore What We Do</Link>
              <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
            </div>
          </div>

          <div className="about-intro-visual flex-center">
            <div className="logo-glass-frame">
              <img src={LogoImage} alt="PMI Solutions Logo" className="about-brand-logo" />
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* 3. Mission & Vision */}
      <section className="mission-vision-section py-xl">
        <div className="container grid grid-2 gap-lg" style={{ position: 'relative', zIndex: 2 }}>
          <div className="glass-panel bento-box flex-column gap-md">
            <div className="bento-box-icon"><FaRocket size={22} /></div>
            <h3>Our Mission</h3>
            <p className="text-muted" style={{ fontSize: '0.96rem', lineHeight: '1.65' }}>
              To deliver reliable, ethical, and responsive third-party recruitment and manpower staffing solutions that connect qualified professionals and site-ready workers with leading employers across Construction, IT, and Oil &amp; Gas industries.
            </p>
          </div>

          <div className="glass-panel bento-box flex-column gap-md">
            <div className="bento-box-icon icon-orange"><FaCompass size={22} /></div>
            <h3>Our Vision</h3>
            <p className="text-muted" style={{ fontSize: '0.96rem', lineHeight: '1.65' }}>
              To be recognized as a premier recruitment and workforce partner known for integrity, candidate quality, zero-fee ethical hiring practices, and dependable manpower execution across every sector we serve.
            </p>
          </div>
        </div>
      </section>

      {/* 4. What We Offer */}
      <section className="offerings-about-section py-xl">
        <div className="container grid grid-2 gap-xl align-center" style={{ position: 'relative', zIndex: 2 }}>
          <div className="offerings-graphics flex-center">
            <img src={MountainImage} alt="Workforce Excellence" className="about-section-img" />
          </div>

          <div className="offerings-text flex-column gap-md animate-fade-in">
            <h2>Core Staffing Capabilities</h2>
            <p className="text-muted" style={{ fontSize: '1.02rem', lineHeight: '1.7' }}>
              We provide full-spectrum recruitment and manpower support tailored to both technical and non-technical requirements:
            </p>
            <ul className="custom-bullets flex-column gap-sm" style={{ paddingLeft: 0 }}>
              <li style={{ color: 'var(--text-dark)', listStyle: 'none', position: 'relative', paddingLeft: '24px', fontSize: '0.95rem' }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--accent-color)', fontWeight: '900' }}>✓</span>
                Third-Party Recruitment &amp; Permanent Staffing
              </li>
              <li style={{ color: 'var(--text-dark)', listStyle: 'none', position: 'relative', paddingLeft: '24px', fontSize: '0.95rem' }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--accent-color)', fontWeight: '900' }}>✓</span>
                Contract Staffing &amp; Turnkey Manpower Supply
              </li>
              <li style={{ color: 'var(--text-dark)', listStyle: 'none', position: 'relative', paddingLeft: '24px', fontSize: '0.95rem' }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--accent-color)', fontWeight: '900' }}>✓</span>
                Skilled &amp; Unskilled Workforce Deployment
              </li>
              <li style={{ color: 'var(--text-dark)', listStyle: 'none', position: 'relative', paddingLeft: '24px', fontSize: '0.95rem' }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--accent-color)', fontWeight: '900' }}>✓</span>
                Candidate Sourcing, Screening &amp; Interview Coordination
              </li>
              <li style={{ color: 'var(--text-dark)', listStyle: 'none', position: 'relative', paddingLeft: '24px', fontSize: '0.95rem' }}>
                <span style={{ position: 'absolute', left: 0, color: 'var(--accent-color)', fontWeight: '900' }}>✓</span>
                Workforce Management &amp; Statutory Compliance Support
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Core Sectors */}
      <section className="metrics-about-section section" style={{ paddingBottom: '5rem' }}>
        <div className="container">
          <div className="section-header text-center" style={{ marginBottom: 'var(--spacing-xl)' }}>
            <h2>Our Three Core Industries</h2>
            <p className="text-muted">Dedicated talent pipelines engineered for sector-specific performance and safety.</p>
          </div>

          <div className="grid grid-3 gap-lg text-center" style={{ position: 'relative', zIndex: 2 }}>
            <div className="glass-panel metric-card flex-column align-center gap-sm">
              <FaHardHat size={32} className="text-accent" />
              <h3>Construction</h3>
              <span className="m-lbl">Civil &amp; Site Engineers, Project Managers, Safety Officers, Technicians &amp; Site Manpower</span>
            </div>

            <div className="glass-panel metric-card flex-column align-center gap-sm">
              <FaLaptopCode size={32} className="text-accent" />
              <h3>Information Technology</h3>
              <span className="m-lbl">Software &amp; Web Developers, IT Support, Network, System Admins, Data Analysts &amp; IT PMs</span>
            </div>

            <div className="glass-panel metric-card flex-column align-center gap-sm">
              <FaOilCan size={32} className="text-accent" />
              <h3>Oil &amp; Gas / Petroleum</h3>
              <span className="m-lbl">Mechanical, Electrical, Safety, HSE, QA/QC Engineers, Technicians &amp; Operations Supervisors</span>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .logo-glass-frame {
          background: rgba(255, 255, 255, 0.9);
          border-radius: 24px;
          padding: var(--spacing-xxl);
          border: 1px solid rgba(15, 23, 42, 0.08);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.06);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .about-brand-logo {
          height: 140px;
          width: auto;
          object-fit: contain;
        }

        .about-section-img {
          width: 100%;
          border-radius: 20px;
          border: 1px solid rgba(15, 23, 42, 0.08);
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.06);
        }

        .bento-box {
          padding: var(--spacing-xl);
          border-radius: 16px;
          background: #ffffff;
          border: 1px solid rgba(15, 23, 42, 0.08);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.03);
        }

        .bento-box-icon {
          background: rgba(30, 58, 138, 0.08);
          color: var(--secondary-color);
          width: 44px;
          height: 44px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .bento-box-icon.icon-orange {
          background: rgba(255, 122, 0, 0.12);
          color: var(--accent-color);
        }

        .metric-card {
          padding: var(--spacing-xl);
          border-radius: 16px;
          background: #ffffff;
          border: 1px solid rgba(15, 23, 42, 0.08);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.03);
        }

        .metric-card h3 {
          font-size: 1.25rem;
          margin: 8px 0 4px;
        }

        .m-lbl {
          font-size: 0.88rem;
          color: var(--text-muted);
          line-height: 1.5;
        }
      `}</style>
    </div>
  );
};

export default About;
