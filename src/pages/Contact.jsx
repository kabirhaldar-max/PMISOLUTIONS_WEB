import React, { useState } from 'react';
import SectionWrapper from '../components/shared/SectionWrapper';
import Form from '../components/shared/Form';
import { contactDetails, teamList } from '../data/contactData';
import { FaEnvelope, FaMapMarkerAlt, FaUsers } from 'react-icons/fa';

const Contact = () => {
  const [activeAccordion, setActiveAccordion] = useState(0);

  const toggleAccordion = (idx) => {
    setActiveAccordion(activeAccordion === idx ? null : idx);
  };

  return (
    <div className="contact-page-luxury" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-dark)', overflow: 'hidden', paddingTop: '100px' }}>
      <div className="aurora-mesh">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      {/* 1. Page Header */}
      <section className="page-header py-xl text-center">
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-badge-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(15,23,42,0.05)', border: '1px solid rgba(15,23,42,0.12)', padding: '0.35rem 0.95rem', borderRadius: '50px', marginBottom: '1rem' }}>
            <span className="badge-glow" style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-color)', boxShadow: '0 0 10px var(--accent-color)' }}></span>
            <span className="badge-text" style={{ fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.5px', color: 'var(--text-dark)', textTransform: 'uppercase' }}>Communications Hub</span>
          </div>

          <h1 style={{ fontSize: '3rem', fontWeight: 800, letterSpacing: '-1px', marginBottom: '1.25rem' }}>
            Get In <span className="text-glow-orange" style={{ background: 'linear-gradient(135deg, #FF7A00 0%, #FF9E2A 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Touch</span>
          </h1>

          <p className="lead-p" style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.6', maxWidth: '820px', margin: '0 auto' }}>
            Connect with our recruitment and manpower staffing coordinators for hiring mandates, contract staffing proposals, or workforce partnerships across Construction, IT, and Oil &amp; Gas.
          </p>
        </div>
      </section>

      {/* 2. Main Split Section */}
      <SectionWrapper bg="transparent">
        <div className="grid grid-2 gap-xl align-start" style={{ position: 'relative', zIndex: 2 }}>
          <div className="contact-info-luxury flex-column gap-lg animate-fade-in">
            <h2>Support &amp; Branch Offices</h2>
            <p className="text-muted" style={{ fontSize: '1rem', lineHeight: '1.6' }}>
              Select a communication channel to view our email support and office locations.
            </p>

            <div className="faq-luxury-timeline flex-column gap-md" style={{ width: '100%' }}>
              <div
                className={`glass-panel faq-luxury-item ${activeAccordion === 0 ? 'active' : ''}`}
                onClick={() => toggleAccordion(0)}
              >
                <div className="faq-luxury-question flex-between">
                  <h4 className="flex align-center gap-xs"><FaEnvelope className="text-accent" style={{ marginRight: '8px' }} /> {contactDetails.faqList[0].title}</h4>
                  <span className="faq-toggle-icon">{activeAccordion === 0 ? '−' : '+'}</span>
                </div>
                <div className="faq-luxury-answer">
                  <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '8px' }}>{contactDetails.faqList[0].subtitle}</p>
                  <a href={`mailto:${contactDetails.email}`} style={{ color: 'var(--accent-color)', fontWeight: '700' }}>
                    {contactDetails.email}
                  </a>
                </div>
              </div>

              <div
                className={`glass-panel faq-luxury-item ${activeAccordion === 1 ? 'active' : ''}`}
                onClick={() => toggleAccordion(1)}
              >
                <div className="faq-luxury-question flex-between">
                  <h4 className="flex align-center gap-xs"><FaMapMarkerAlt className="text-accent" style={{ marginRight: '8px' }} /> {contactDetails.faqList[1].title}</h4>
                  <span className="faq-toggle-icon">{activeAccordion === 1 ? '−' : '+'}</span>
                </div>
                <div className="faq-luxury-answer">
                  <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '12px' }}>{contactDetails.faqList[1].subtitle}</p>
                  <div className="locations-grid flex-column gap-md">
                    {contactDetails.faqList[1].content.map((loc, idx) => (
                      <div key={idx} className="location-node-luxury" style={{ paddingLeft: '15px', borderLeft: '2px solid rgba(255, 122, 0, 0.3)' }}>
                        <h5 style={{ color: 'var(--text-dark)', fontWeight: '700', fontSize: '0.95rem' }}>{loc.name}</h5>
                        <p className="text-muted" style={{ fontSize: '0.82rem', lineHeight: '1.4', margin: '2px 0 0 0' }}>{loc.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-column animate-fade-in" style={{ position: 'sticky', top: '96px' }}>
            <Form />
          </div>
        </div>
      </SectionWrapper>

      {/* Team Leadership */}
      <section className="team-section section" style={{ padding: '4rem 0 5rem' }}>
        <div className="container">
          <div className="section-header text-center" style={{ marginBottom: 'var(--spacing-xl)' }}>
            <span className="text-accent" style={{ fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.85rem' }}>Leadership</span>
            <h2>Our Executive Team</h2>
            <p className="text-muted">Dedicated leads coordinating recruitment operations and client partnerships.</p>
          </div>

          <div className="grid grid-4 gap-lg">
            {teamList.map((m, idx) => (
              <div key={idx} className="glass-panel team-card-luxury flex-column align-center text-center gap-sm">
                <div className="team-avatar-circle flex-center" style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(30, 58, 138, 0.08)', border: '1px solid rgba(30, 58, 138, 0.15)', color: 'var(--accent-color)' }}>
                  <FaUsers size={28} />
                </div>
                <h3 style={{ color: 'var(--text-dark)', fontSize: '1.1rem', fontWeight: '700', margin: '4px 0 0 0' }}>{m.name}</h3>
                <span className="text-muted" style={{ fontSize: '0.82rem' }}>{m.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .faq-luxury-item {
          padding: var(--spacing-lg) var(--spacing-xl);
          background: #ffffff;
          border-radius: 12px;
          border: 1px solid rgba(15, 23, 42, 0.08);
          box-shadow: 0 4px 15px rgba(0,0,0,0.02);
          cursor: pointer;
          transition: all var(--transition-normal);
        }
        .faq-luxury-item:hover { border-color: rgba(255, 122, 0, 0.25); }
        .faq-luxury-question h4 { font-size: 1.05rem; color: #0f172a; margin: 0; font-weight: 700; }
        .faq-toggle-icon { font-size: 1.3rem; color: var(--accent-color); font-weight: 800; }
        .faq-luxury-answer { max-height: 0; overflow: hidden; transition: all var(--transition-normal) ease-out; }
        .faq-luxury-item.active .faq-luxury-answer {
          max-height: 400px;
          margin-top: var(--spacing-md);
          border-top: 1px solid rgba(15, 23, 42, 0.06);
          padding-top: var(--spacing-md);
        }
        .team-card-luxury {
          padding: var(--spacing-xl) var(--spacing-md);
          border-radius: 20px;
          background: #ffffff;
          border: 1px solid rgba(15, 23, 42, 0.08);
          box-shadow: 0 8px 25px rgba(0,0,0,0.03);
          transition: all var(--transition-normal);
        }
        .team-card-luxury:hover {
          transform: translateY(-6px);
          border-color: rgba(255, 122, 0, 0.3);
          box-shadow: 0 15px 30px rgba(255, 122, 0, 0.08);
        }
      `}</style>
    </div>
  );
};

export default Contact;
