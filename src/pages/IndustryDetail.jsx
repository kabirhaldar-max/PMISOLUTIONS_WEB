import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { industryPagesData, industryLinks } from '../data/industriesData';
import {
  FaArrowRight,
  FaGlobeAmericas,
  FaLaptopCode,
  FaBolt,
  FaMapMarkedAlt,
  FaLayerGroup,
  FaRocket,
  FaStar,
  FaHardHat,
  FaOilCan
} from 'react-icons/fa';

const whyIcons = [
  <FaGlobeAmericas size={20} />,
  <FaLaptopCode size={20} />,
  <FaBolt size={20} />,
  <FaMapMarkedAlt size={20} />,
  <FaLayerGroup size={20} />,
  <FaRocket size={20} />
];

const sectorIcons = {
  construction: <FaHardHat size={20} />,
  it: <FaLaptopCode size={20} />,
  'oil-gas': <FaOilCan size={20} />
};

const heroImages = {
  construction:
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=80',
  it:
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1920&q=80',
  'oil-gas':
    'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1920&q=80'
};

const IndustryDetail = () => {
  const { industryId } = useParams();
  const data = industryPagesData[industryId];

  if (!data) {
    return <Navigate to="/what-we-do" replace />;
  }

  return (
    <div className="industry-detail-page">
      {/* 1. Hero Banner */}
      <section
        className="ind-hero"
        style={{
          backgroundImage: `url(${heroImages[data.id]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="container ind-hero-inner animate-fade-in">
          <span className="ind-eyebrow">
            {sectorIcons[data.id]}
            <span>{data.fullName}</span>
          </span>
          <h1>{data.heroTitle}</h1>
          <p>{data.heroSubtitle}</p>
          <div className="ind-hero-actions">
            <Link to="/contact" className="btn btn-primary">
              Contact Us Now
              <FaArrowRight size={13} aria-hidden="true" />
            </Link>
            <Link to="/what-we-do" className="btn btn-outline-white">
              Back to What We Do
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Overview */}
      <section className="section bg-white">
        <div className="container ind-overview-wrap">
          <div className="ind-overview-text">
            <span className="eyebrow">Industry Overview</span>
            <h2>{data.overviewTitle}</h2>
            <p>{data.overviewText}</p>
          </div>
          <div className="ind-roles-panel">
            <h3>Key Roles We Recruit</h3>
            <div className="ind-roles-chips">
              {data.roles.map((role, idx) => (
                <span key={idx} className="ind-role-chip">
                  {role}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Choose PMI Solutions */}
      <section className="section bg-gray">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Why Partner With Us</span>
            <h2>Why Choose PMI Solutions?</h2>
            <p>Dedicated third-party recruitment expertise built around speed, role precision, and reliable execution.</p>
          </div>

          <div className="ind-why-grid">
            {data.whyChoose.map((item, idx) => (
              <article key={idx} className="ind-why-card">
                <div className="ind-why-icon">{whyIcons[idx % whyIcons.length]}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Services */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Capabilities</span>
            <h2>Our Services</h2>
            <p>Comprehensive workforce, recruitment, compliance, and HR advisory solutions tailored for {data.name}.</p>
          </div>

          <div className="ind-services-grid">
            {data.services.map((service, idx) => (
              <article key={idx} className="ind-service-card">
                <span className="ind-service-num">0{idx + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Testimonials (Text-Only — No Photos) */}
      <section className="section bg-gray">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Reviews</span>
            <h2>Testimonials</h2>
            <p>Feedback from hiring leaders and professionals across our {data.name} recruitment engagements.</p>
          </div>

          <div className="ind-reviews-grid">
            {data.reviews.map((rev, idx) => (
              <blockquote key={idx} className="ind-review-card">
                <div className="ind-stars" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} size={13} aria-hidden="true" />
                  ))}
                </div>
                <h3 className="ind-review-headline">{rev.headline}</h3>
                <p className="ind-review-quote">{rev.quote}</p>
                <footer className="ind-review-author">
                  <strong>{rev.author}</strong>
                  <span>{rev.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Explore Other Industries */}
      <section className="ind-switch-section">
        <div className="container">
          <div className="ind-switch-card">
            <div>
              <h2>Explore Our Other Industries</h2>
              <p>Discover specialized third-party recruitment across all three sectors we serve.</p>
            </div>
            <div className="ind-switch-links">
              {industryLinks.map((ind) => (
                <Link
                  key={ind.id}
                  to={ind.path}
                  className={`ind-switch-pill ${ind.id === data.id ? 'active' : ''}`}
                >
                  {ind.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .industry-detail-page {
          padding-top: 76px;
        }

        .ind-hero {
          position: relative;
          background: var(--gradient-navy);
          color: #FFFFFF;
          padding: 5.5rem 0 4.5rem;
          overflow: hidden;
        }

        .ind-hero-pattern {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
          background-size: 42px 42px;
          pointer-events: none;
        }

        .ind-hero-inner {
          position: relative;
          z-index: 1;
          max-width: 720px;
          margin-left: max(1.5rem, calc((100% - var(--container-width)) / 2 + 1.5rem));
          margin-right: 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1rem;
          background: rgba(15, 23, 42, 0.72);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: var(--radius-lg);
          padding: 2.25rem 2.5rem;
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.28);
        }

        .ind-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.78rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #FDBA74;
          background: rgba(249, 115, 22, 0.16);
          border: 1px solid rgba(253, 186, 116, 0.35);
          padding: 0.35rem 0.9rem;
          border-radius: var(--radius-pill);
        }

        .ind-hero h1 {
          color: #FFFFFF;
          margin: 0;
          text-shadow: 0 2px 14px rgba(0, 0, 0, 0.65);
        }

        .ind-hero p {
          color: #FFFFFF;
          font-size: 1.1rem;
          line-height: 1.65;
          margin: 0;
          max-width: 720px;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.65);
        }

        .ind-hero-actions {
          display: flex;
          gap: 0.9rem;
          flex-wrap: wrap;
          margin-top: 0.5rem;
        }

        /* Overview */
        .ind-overview-wrap {
          display: grid;
          grid-template-columns: 1.35fr 0.65fr;
          gap: 2.5rem;
          align-items: start;
        }

        .ind-overview-text h2 {
          margin-bottom: 0.9rem;
        }

        .ind-overview-text p {
          font-size: 1.05rem;
          line-height: 1.8;
          color: var(--text-body);
          margin: 0;
        }

        .ind-roles-panel {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-top: 4px solid var(--accent-color);
          border-radius: var(--radius-lg);
          padding: 1.75rem;
        }

        .ind-roles-panel h3 {
          font-size: 1.08rem;
          margin-bottom: 1rem;
          color: var(--primary-color);
        }

        .ind-roles-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .ind-role-chip {
          background: #FFFFFF;
          border: 1px solid var(--border-color);
          color: var(--primary-color);
          font-size: 0.85rem;
          font-weight: 500;
          padding: 6px 12px;
          border-radius: var(--radius-pill);
        }

        /* Why Choose */
        .ind-why-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .ind-why-card {
          background: #FFFFFF;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 1.75rem;
          box-shadow: var(--shadow-xs);
          transition: transform var(--transition-fast), box-shadow var(--transition-fast), border-color var(--transition-fast);
        }

        .ind-why-card:hover {
          transform: translateY(-4px);
          border-color: rgba(29, 78, 216, 0.3);
          box-shadow: var(--hover-shadow);
        }

        .ind-why-icon {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: var(--secondary-soft);
          color: var(--secondary-color);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
        }

        .ind-why-card h3 {
          font-size: 1.1rem;
          margin-bottom: 0.45rem;
        }

        .ind-why-card p {
          font-size: 0.92rem;
          color: var(--text-muted);
          line-height: 1.6;
          margin: 0;
        }

        /* Services */
        .ind-services-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .ind-service-card {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-left: 4px solid var(--primary-color);
          border-radius: var(--radius-lg);
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .ind-service-card:nth-child(even) {
          border-left-color: var(--accent-color);
        }

        .ind-service-num {
          font-family: var(--font-heading);
          font-size: 0.82rem;
          font-weight: 800;
          color: var(--accent-hover);
          background: var(--accent-soft);
          width: fit-content;
          padding: 3px 10px;
          border-radius: var(--radius-pill);
        }

        .ind-service-card h3 {
          font-size: 1.25rem;
          margin: 0;
        }

        .ind-service-card p {
          font-size: 0.95rem;
          color: var(--text-body);
          line-height: 1.7;
          margin: 0;
        }

        /* Reviews (Text-Only, No Photos) */
        .ind-reviews-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .ind-review-card {
          background: #FFFFFF;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 1.65rem;
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
          margin: 0;
          box-shadow: var(--shadow-xs);
        }

        .ind-stars {
          display: flex;
          gap: 3px;
          color: var(--accent-color);
        }

        .ind-review-headline {
          font-size: 1.02rem;
          color: var(--primary-color);
          margin: 0;
        }

        .ind-review-quote {
          font-size: 0.92rem;
          color: var(--text-body);
          line-height: 1.6;
          margin: 0;
          flex: 1;
        }

        .ind-review-author {
          display: flex;
          flex-direction: column;
          padding-top: 0.75rem;
          border-top: 1px solid var(--border-color);
        }

        .ind-review-author strong {
          font-family: var(--font-heading);
          font-size: 0.94rem;
          color: var(--primary-color);
        }

        .ind-review-author span {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        /* Switch Industries Band */
        .ind-switch-section {
          padding: 3.5rem 0;
          background: var(--gradient-primary);
        }

        .ind-switch-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .ind-switch-card h2 {
          color: #FFFFFF;
          margin-bottom: 0.35rem;
        }

        .ind-switch-card p {
          color: #DBEAFE;
          margin: 0;
        }

        .ind-switch-links {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .ind-switch-pill {
          padding: 0.65rem 1.25rem;
          border-radius: var(--radius-pill);
          font-size: 0.88rem;
          font-weight: 600;
          color: #FFFFFF;
          border: 1px solid rgba(255, 255, 255, 0.3);
          background: rgba(255, 255, 255, 0.08);
          transition: background-color var(--transition-fast), color var(--transition-fast);
        }

        .ind-switch-pill:hover,
        .ind-switch-pill.active {
          background: var(--accent-color);
          border-color: var(--accent-color);
          color: #FFFFFF;
        }

        @media (max-width: 1024px) {
          .ind-overview-wrap {
            grid-template-columns: 1fr;
          }

          .ind-why-grid,
          .ind-reviews-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .industry-detail-page {
            padding-top: 68px;
          }

          .ind-hero {
            padding: 3.75rem 0 3.25rem;
          }

          .ind-why-grid,
          .ind-services-grid,
          .ind-reviews-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default IndustryDetail;

