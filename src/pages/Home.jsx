import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Form from '../components/shared/Form';
import CompanyLogo from '../components/shared/CompanyLogo';
import {
  recruitmentServices,
  industryVerticals,
  thirdPartyPartnerNote
} from '../data/recruitmentData';
import { testimonialsList } from '../data/testimonialsData';
import {
  FaStar,
  FaUsers,
  FaArrowRight,
  FaCheckCircle,
  FaGlobe,
  FaShieldAlt,
  FaHardHat,
  FaLaptopCode,
  FaOilCan,
  FaHandshake,
  FaUserTie,
  FaClipboardCheck,
  FaCogs,
  FaBuilding,
  FaInfoCircle,
  FaChevronDown
} from 'react-icons/fa';

const industryIconMap = {
  construction: <FaHardHat size={22} />,
  it: <FaLaptopCode size={22} />,
  'oil-gas': <FaOilCan size={22} />
};

const serviceIconMap = [
  <FaHandshake size={20} />,
  <FaUsers size={20} />,
  <FaUserTie size={20} />,
  <FaClipboardCheck size={20} />,
  <FaHardHat size={20} />,
  <FaCogs size={20} />,
  <FaBuilding size={20} />,
  <FaCheckCircle size={20} />,
  <FaLaptopCode size={20} />
];

const allCompanies = industryVerticals.flatMap((ind) => ind.companies);

const Home = () => {
  const [activeFaq, setActiveFaq] = useState(0);

  const faqs = [
    {
      q: 'What type of recruitment services does PMI Solutions provide?',
      a: 'PMI Solutions is a third-party recruitment and manpower staffing agency providing permanent staffing, contract staffing, skilled and unskilled manpower supply, candidate sourcing and screening, interview coordination, and ongoing workforce management.'
    },
    {
      q: 'Which industries do you specialize in?',
      a: 'We specialize in three core industries: Construction & EPC (Civil/Site Engineers, Project Managers, Safety Officers, Technicians, and skilled/unskilled workers), Information Technology (Software/Web Developers, IT Support, Network Engineers, System Admins, Data Analysts, IT PMs), and Oil & Gas / Petroleum (Mechanical, Electrical, Safety, HSE, QA/QC Engineers, Technicians, and Operations Supervisors).'
    },
    {
      q: 'Do you supply both permanent staff and contract manpower?',
      a: 'Yes. We support both permanent direct-hire recruitment for core roles and flexible contract or project-based manpower mobilization for short-term and long-term operational requirements.'
    },
    {
      q: 'Does PMI Solutions charge candidates any fee for job placement?',
      a: 'No. PMI Solutions never charges candidates any fee for job applications, interviews, offer letters, onboarding, or employment. Report any suspicious payment request immediately to support@pmisolutions.co.in.'
    }
  ];

  return (
    <div className="home-modern">
      {/* 1. Executive Hero */}
      <section className="hero-modern">
        <div className="hero-grid-pattern" aria-hidden="true" />
        <div className="container hero-modern-grid">
          <div className="hero-left animate-fade-in">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Third-Party Recruitment &amp; Manpower Agency
            </span>
            <h1 className="hero-title-modern">
              Build Reliable Teams Across <span className="hero-highlight">Construction, IT</span> &amp; Oil &amp; Gas
            </h1>
            <p className="hero-subtitle-modern">
              As a dedicated third-party recruitment and manpower staffing agency, PMI Solutions supplies the exact engineers, IT professionals, supervisors, and skilled or unskilled workers your projects require.
            </p>
            <div className="hero-actions-modern">
              <Link to="/what-we-do" className="btn btn-primary">
                Explore What We Do
                <FaArrowRight size={13} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Request Talent
              </Link>
            </div>
            <div className="hero-trust-strip">
              <div className="trust-item">
                <strong>3 Core</strong>
                <span>Industries Served</span>
              </div>
              <div className="trust-divider" aria-hidden="true" />
              <div className="trust-item">
                <strong>End-to-End</strong>
                <span>Sourcing to Deployment</span>
              </div>
              <div className="trust-divider" aria-hidden="true" />
              <div className="trust-item">
                <strong>Zero Fee</strong>
                <span>Ethical Candidate Hiring</span>
              </div>
            </div>
          </div>

          <div className="hero-right animate-fade-in">
            <div className="hero-navy-card">
              <div className="navy-card-header">
                <span className="status-dot" />
                <span>ACTIVE RECRUITMENT VERTICALS</span>
              </div>
              <div className="navy-sector-list">
                <div className="navy-sector-row">
                  <div className="navy-sector-icon amber">
                    <FaHardHat size={18} />
                  </div>
                  <div>
                    <h3>Construction &amp; EPC</h3>
                    <p>Civil, Site, Project Managers, Safety Officers, Technicians &amp; site workers. <strong>Supported Clark Construction requirements.</strong></p>
                  </div>
                </div>
                <div className="navy-sector-row">
                  <div className="navy-sector-icon blue">
                    <FaLaptopCode size={18} />
                  </div>
                  <div>
                    <h3>Information Technology (IT)</h3>
                    <p>Software &amp; Web Developers, IT Support, Network, System Admins, Data Analysts &amp; IT PMs.</p>
                  </div>
                </div>
                <div className="navy-sector-row">
                  <div className="navy-sector-icon slate">
                    <FaOilCan size={18} />
                  </div>
                  <div>
                    <h3>Oil &amp; Gas / Petroleum</h3>
                    <p>Mechanical, Electrical, Safety, HSE, QA/QC Engineers, Technicians &amp; Operations Supervisors.</p>
                  </div>
                </div>
              </div>
              <div className="navy-card-footer">
                <FaCheckCircle className="footer-check" />
                <span>Permanent, contract &amp; project-based manpower ready to deploy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Marquee Strip */}
      <section className="marquee-strip" aria-label="Organizations across our recruitment verticals">
        <div className="container">
          <p className="marquee-caption">THIRD-PARTY RECRUITMENT &amp; MANPOWER ACROSS LEADING SECTORS</p>
        </div>
        <div className="marquee-wrapper">
          <div className="marquee-track">
            {[...allCompanies, ...allCompanies].map((c, idx) => (
              <div key={idx} className="marquee-item">
                <CompanyLogo name={c.name} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Recruitment Services */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Capabilities</span>
            <h2>Our Recruitment Services</h2>
            <p>Flexible third-party staffing and workforce management solutions engineered for speed, role fit, and statutory compliance.</p>
          </div>

          <div className="services-modern-grid">
            {recruitmentServices.map((service, idx) => (
              <article key={idx} className="service-modern-card">
                <div className="service-card-top">
                  <div className={`service-icon-tile ${idx % 2 === 1 ? 'orange' : 'navy'}`}>
                    {serviceIconMap[idx % serviceIconMap.length]}
                  </div>
                  <span className="service-number">{service.num}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Industries We Specialize In */}
      <section className="section bg-gray">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Industries</span>
            <h2>Sectors We Specialize In</h2>
            <p>Dedicated recruitment desks sourcing technical, engineering, supervisory, and operational talent across three major industries.</p>
          </div>

          <div className="industries-modern-grid">
            {industryVerticals.map((ind) => (
              <article key={ind.id} className="industry-modern-card">
                <div className="industry-top-row">
                  <div className="industry-icon-modern">{industryIconMap[ind.id]}</div>
                  <span className="industry-pill">{ind.badge}</span>
                </div>
                <h3>{ind.name}</h3>
                <p className="industry-callout">{ind.highlight}</p>
                <p className="industry-body">{ind.description}</p>
                <div className="role-list-modern">
                  {ind.roles.map((role, rIdx) => (
                    <span key={rIdx} className="role-tag-modern">{role}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Industry Experience */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Third-Party Staffing</span>
            <h2>Our Industry Experience</h2>
            <p>We work as a third-party recruitment partner providing whatever qualified candidates, engineers, IT specialists, and manpower are required for each job.</p>
          </div>

          <div className="experience-groups">
            {industryVerticals.map((ind) => (
              <div key={ind.id} className="experience-group">
                <h3 className="experience-group-heading">{ind.name}</h3>
                <div className="experience-cards-grid">
                  {ind.companies.map((c, idx) => {
                    const isVerified = c.name === 'Clark Construction';
                    return (
                      <div key={idx} className={`experience-card ${isVerified ? 'verified' : ''}`}>
                        <CompanyLogo name={c.name} />
                        <span className="experience-name">{c.name}</span>
                        <span className={`experience-tag ${isVerified ? 'verified-tag' : ''}`}>
                          {c.note}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="third-party-callout">
            <FaInfoCircle className="callout-icon" aria-hidden="true" />
            <p>{thirdPartyPartnerNote}</p>
          </div>
        </div>
      </section>

      {/* 6. Process */}
      <section className="section bg-gray">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Process</span>
            <h2>How We Deliver Talent</h2>
            <p>A clear four-stage third-party hiring workflow from brief to site deployment.</p>
          </div>

          <div className="process-modern-grid">
            {[
              { step: '01', title: 'Requirement Intake', desc: 'Capture role specs, headcount, timelines, safety needs, and staffing structure.' },
              { step: '02', title: 'Sourcing & Screening', desc: 'Identify and pre-screen candidates for technical skills, credentials, and job readiness.' },
              { step: '03', title: 'Interview Coordination', desc: 'Manage panel scheduling, candidate confirmations, feedback loops, and offers.' },
              { step: '04', title: 'Deployment & Support', desc: 'Coordinate onboarding, documentation, and ongoing contract workforce management.' }
            ].map((item, idx) => (
              <div key={idx} className="process-step-card">
                <span className="process-step-num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Testimonials */}
      <section className="section bg-white">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Testimonials</span>
            <h2>Trusted by Hiring Teams &amp; Professionals</h2>
            <p>Feedback from project managers, delivery leaders, and candidates who worked with our recruitment team.</p>
          </div>

          <div className="grid grid-2 gap-lg">
            {testimonialsList.map((t, idx) => (
              <blockquote key={idx} className="testimonial-modern-card">
                <div className="stars-row" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} size={14} aria-hidden="true" />
                  ))}
                </div>
                <p className="testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
                <footer className="testimonial-author">
                  <strong>{t.author}</strong>
                  <span>{t.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA Band */}
      <section className="cta-band-section">
        <div className="container">
          <div className="cta-band-card">
            <div className="cta-band-copy">
              <span className="cta-band-eyebrow">Partner With Us</span>
              <h2>Scale Your Project Workforce With Confidence</h2>
              <p>
                From rapid construction site mobilization to specialized IT and Oil &amp; Gas engineering hires, PMI Solutions operates as your dependable third-party recruitment partner.
              </p>
            </div>
            <div className="cta-band-actions">
              <Link to="/contact" className="btn btn-primary">
                Start Hiring
                <FaArrowRight size={13} aria-hidden="true" />
              </Link>
              <Link to="/partnerships" className="btn btn-outline-white">
                View Partnerships
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="section bg-white">
        <div className="container max-w-800">
          <div className="section-header">
            <span className="eyebrow">FAQ</span>
            <h2>Frequently Asked Questions</h2>
            <p>Answers to common questions about our recruitment and manpower staffing services.</p>
          </div>

          <div className="faq-stack">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={idx} className={`faq-item-modern ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <FaChevronDown className="faq-chevron" aria-hidden="true" />
                  </button>
                  {isOpen && (
                    <div className="faq-panel">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Fraud Disclaimer */}
      <section className="disclaimer-band">
        <div className="container max-w-800">
          <div className="fraud-alert-card" role="note">
            <div className="fraud-alert-title">
              <FaShieldAlt aria-hidden="true" />
              <span>Recruitment Fraud Disclaimer</span>
            </div>
            <p>
              <strong>PMI Solutions does not charge any fee or request payment in exchange for employment opportunities.</strong> Our employees, recruiters, or authorized partners will never ask candidates for money for job applications, interviews, offer letters, onboarding, or employment.
            </p>
            <p style={{ marginBottom: 0 }}>
              If you receive any suspicious request for money or UPI/bank details, please report it immediately to{' '}
              <a href="mailto:support@pmisolutions.co.in" className="fraud-link">support@pmisolutions.co.in</a>.{' '}
              <strong>Stay alert. Never pay for a job.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* 11. Contact Split */}
      <section className="section bg-gray">
        <div className="container grid grid-2 gap-xl align-start">
          <div className="contact-modern-left">
            <span className="eyebrow">Get Started</span>
            <h2>Have a Hiring Requirement?</h2>
            <p className="text-muted" style={{ fontSize: '1.02rem', marginBottom: '1.75rem' }}>
              Tell us about your industry, role profiles, headcount, and timeline. Our recruitment coordinators respond within 24 hours.
            </p>

            <div className="contact-info-stack">
              <div className="contact-info-tile">
                <div className="info-tile-icon"><FaGlobe aria-hidden="true" /></div>
                <div>
                  <h4>Corporate Office</h4>
                  <p>Plot No 4, Sector 135, 6th Floor, Aykon Tower, Noida</p>
                </div>
              </div>
              <div className="contact-info-tile">
                <div className="info-tile-icon"><FaUsers aria-hidden="true" /></div>
                <div>
                  <h4>Recruitment Support Desk</h4>
                  <p><a href="mailto:support@pmisolutions.co.in">support@pmisolutions.co.in</a></p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-modern-form-wrap">
            <Form />
          </div>
        </div>
      </section>

      <style>{`
        .home-modern {
          padding-top: 76px;
        }

        /* Hero */
        .hero-modern {
          position: relative;
          background: linear-gradient(180deg, #F8FAFF 0%, #FFFFFF 100%);
          padding: 4.5rem 0 4rem;
          overflow: hidden;
          border-bottom: 1px solid var(--border-color);
        }

        .hero-grid-pattern {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(to right, rgba(11, 31, 58, 0.035) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(11, 31, 58, 0.035) 1px, transparent 1px);
          background-size: 44px 44px;
          mask-image: radial-gradient(circle at 30% 40%, #000 0%, transparent 75%);
          -webkit-mask-image: radial-gradient(circle at 30% 40%, #000 0%, transparent 75%);
          pointer-events: none;
        }

        .hero-modern-grid {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1.12fr 0.88fr;
          gap: 3.5rem;
          align-items: center;
        }

        .eyebrow-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--accent-color);
        }

        .hero-title-modern {
          color: var(--primary-color);
          line-height: 1.1;
          margin-bottom: 1.25rem;
        }

        .hero-highlight {
          color: var(--secondary-color);
        }

        .hero-subtitle-modern {
          font-size: 1.1rem;
          line-height: 1.68;
          color: var(--text-body);
          max-width: 560px;
          margin-bottom: 2rem;
        }

        .hero-actions-modern {
          display: flex;
          gap: 0.9rem;
          flex-wrap: wrap;
          margin-bottom: 2.5rem;
        }

        .hero-trust-strip {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          flex-wrap: wrap;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-color);
        }

        .trust-item {
          display: flex;
          flex-direction: column;
        }

        .trust-item strong {
          font-family: var(--font-heading);
          font-size: 1.18rem;
          font-weight: 800;
          color: var(--primary-color);
          line-height: 1.2;
        }

        .trust-item span {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .trust-divider {
          width: 1px;
          height: 32px;
          background: var(--border-color);
        }

        /* Hero Right Navy Panel */
        .hero-navy-card {
          background: var(--gradient-navy);
          border-radius: var(--radius-xl);
          padding: 1.75rem;
          color: #FFFFFF;
          box-shadow: 0 28px 60px rgba(11, 31, 58, 0.22);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .navy-card-header {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: #93C5FD;
          padding-bottom: 1rem;
          margin-bottom: 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #22C55E;
          box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.2);
        }

        .navy-sector-list {
          display: flex;
          flex-direction: column;
          gap: 0.9rem;
        }

        .navy-sector-row {
          display: flex;
          gap: 14px;
          align-items: flex-start;
          padding: 0.95rem;
          border-radius: var(--radius-md);
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: background-color var(--transition-fast);
        }

        .navy-sector-row:hover {
          background: rgba(255, 255, 255, 0.09);
        }

        .navy-sector-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          color: #FFFFFF;
        }

        .navy-sector-icon.amber { background: rgba(249, 115, 22, 0.25); color: #FDBA74; }
        .navy-sector-icon.blue { background: rgba(59, 130, 246, 0.25); color: #93C5FD; }
        .navy-sector-icon.slate { background: rgba(148, 163, 184, 0.22); color: #E2E8F0; }

        .navy-sector-row h3 {
          color: #FFFFFF;
          font-size: 0.98rem;
          margin-bottom: 3px;
        }

        .navy-sector-row p {
          color: #CBD5E1;
          font-size: 0.82rem;
          line-height: 1.45;
          margin: 0;
        }

        .navy-sector-row strong {
          color: #FDBA74;
        }

        .navy-card-footer {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 1.15rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 0.82rem;
          color: #E2E8F0;
        }

        .footer-check {
          color: #4ADE80;
          flex-shrink: 0;
        }

        /* Marquee Strip */
        .marquee-strip {
          background: #FFFFFF;
          padding: 1.9rem 0 2.1rem;
          border-bottom: 1px solid var(--border-color);
        }

        .marquee-caption {
          text-align: center;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          color: var(--text-muted);
          margin-bottom: 1.1rem;
        }

        .marquee-item {
          flex-shrink: 0;
          padding: 0.5rem 1.25rem;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          background: var(--bg-secondary);
          min-width: 170px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .marquee-item .company-logo-box {
          margin-bottom: 0;
          height: 50px;
        }

        /* Services */
        .services-modern-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .service-modern-card {
          background: #FFFFFF;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 1.75rem;
          transition: transform var(--transition-normal), border-color var(--transition-normal), box-shadow var(--transition-normal);
          display: flex;
          flex-direction: column;
        }

        .service-modern-card:hover {
          transform: translateY(-4px);
          border-color: rgba(29, 78, 216, 0.35);
          box-shadow: var(--hover-shadow);
        }

        .service-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.15rem;
        }

        .service-icon-tile {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .service-icon-tile.navy {
          background: var(--secondary-soft);
          color: var(--secondary-color);
        }

        .service-icon-tile.orange {
          background: var(--accent-soft);
          color: var(--accent-hover);
        }

        .service-number {
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 800;
          color: #CBD5E1;
        }

        .service-modern-card h3 {
          font-size: 1.12rem;
          margin-bottom: 0.55rem;
        }

        .service-modern-card p {
          font-size: 0.92rem;
          color: var(--text-muted);
          line-height: 1.62;
          margin: 0;
        }

        /* Industries */
        .industries-modern-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.75rem;
        }

        .industry-modern-card {
          background: #FFFFFF;
          border: 1px solid var(--border-color);
          border-top: 4px solid var(--primary-color);
          border-radius: var(--radius-lg);
          padding: 1.9rem;
          box-shadow: var(--shadow-sm);
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
          transition: transform var(--transition-normal), box-shadow var(--transition-normal);
        }

        .industry-modern-card:nth-child(2) {
          border-top-color: var(--accent-color);
        }

        .industry-modern-card:nth-child(3) {
          border-top-color: var(--secondary-color);
        }

        .industry-modern-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--hover-shadow);
        }

        .industry-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          margin-bottom: 0.35rem;
        }

        .industry-icon-modern {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: var(--accent-soft);
          color: var(--accent-hover);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .industry-pill {
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--secondary-color);
          background: var(--secondary-soft);
          padding: 4px 10px;
          border-radius: var(--radius-pill);
        }

        .industry-modern-card h3 {
          font-size: 1.28rem;
          margin: 0;
        }

        .industry-callout {
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--accent-hover);
          margin: 0;
        }

        .industry-body {
          font-size: 0.92rem;
          color: var(--text-muted);
          line-height: 1.6;
          margin: 0;
        }

        .role-list-modern {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-top: 0.4rem;
        }

        .role-tag-modern {
          font-size: 0.78rem;
          font-weight: 500;
          color: var(--primary-color);
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          padding: 4px 10px;
          border-radius: var(--radius-pill);
        }

        /* Experience Grid */
        .experience-groups {
          display: flex;
          flex-direction: column;
          gap: 2.25rem;
        }

        .experience-group-heading {
          font-size: 1.15rem;
          color: var(--primary-color);
          padding-bottom: 0.6rem;
          border-bottom: 2px solid var(--border-color);
          margin-bottom: 1.1rem;
        }

        .experience-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));
          gap: 1rem;
        }

        .experience-card {
          background: #FFFFFF;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 1.25rem 1rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 0.45rem;
          transition: transform var(--transition-fast), border-color var(--transition-fast), box-shadow var(--transition-fast);
        }

        .experience-card:hover {
          transform: translateY(-3px);
          border-color: var(--border-strong);
          box-shadow: var(--shadow-sm);
        }

        .experience-card.verified {
          border-color: rgba(249, 115, 22, 0.5);
          background: linear-gradient(180deg, #FFFBF5 0%, #FFFFFF 100%);
        }

        .experience-name {
          font-weight: 700;
          font-size: 0.94rem;
          color: var(--primary-color);
        }

        .experience-tag {
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          background: var(--bg-secondary);
          padding: 3px 10px;
          border-radius: var(--radius-pill);
        }

        .experience-tag.verified-tag {
          color: #C2410C;
          background: rgba(249, 115, 22, 0.14);
        }

        .third-party-callout {
          margin-top: 2rem;
          background: var(--secondary-soft);
          border: 1px solid rgba(29, 78, 216, 0.16);
          border-radius: var(--radius-md);
          padding: 1rem 1.25rem;
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }

        .callout-icon {
          color: var(--secondary-color);
          margin-top: 4px;
          flex-shrink: 0;
        }

        .third-party-callout p {
          margin: 0;
          font-size: 0.88rem;
          color: var(--text-body);
          line-height: 1.55;
        }

        /* Process */
        .process-modern-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.25rem;
        }

        .process-step-card {
          background: #FFFFFF;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 1.65rem;
          box-shadow: var(--shadow-xs);
          position: relative;
        }

        .process-step-num {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: var(--primary-color);
          color: #FFFFFF;
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 0.9rem;
          margin-bottom: 1rem;
        }

        .process-step-card h3 {
          font-size: 1.06rem;
          margin-bottom: 0.45rem;
        }

        .process-step-card p {
          font-size: 0.9rem;
          color: var(--text-muted);
          margin: 0;
          line-height: 1.55;
        }

        /* Testimonials */
        .testimonial-modern-card {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 1.85rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.15rem;
          margin: 0;
        }

        .stars-row {
          display: flex;
          gap: 4px;
          color: var(--accent-color);
        }

        .testimonial-quote {
          font-size: 0.98rem;
          color: var(--text-body);
          line-height: 1.65;
          margin: 0;
        }

        .testimonial-author {
          display: flex;
          flex-direction: column;
          padding-top: 0.85rem;
          border-top: 1px solid var(--border-color);
        }

        .testimonial-author strong {
          font-family: var(--font-heading);
          color: var(--primary-color);
          font-size: 0.98rem;
        }

        .testimonial-author span {
          font-size: 0.82rem;
          color: var(--text-muted);
        }

        /* CTA Band */
        .cta-band-section {
          padding: 1rem 0 4rem;
          background: #FFFFFF;
        }

        .cta-band-card {
          background: var(--gradient-primary);
          border-radius: var(--radius-xl);
          padding: 3.25rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
          flex-wrap: wrap;
          box-shadow: 0 24px 50px rgba(11, 31, 58, 0.18);
        }

        .cta-band-eyebrow {
          display: inline-block;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #FDBA74;
          margin-bottom: 0.5rem;
        }

        .cta-band-copy h2 {
          color: #FFFFFF;
          margin-bottom: 0.55rem;
        }

        .cta-band-copy p {
          color: #DBEAFE;
          max-width: 610px;
          margin: 0;
        }

        .cta-band-actions {
          display: flex;
          gap: 0.85rem;
          flex-wrap: wrap;
        }

        /* FAQ */
        .faq-stack {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .faq-item-modern {
          background: #FFFFFF;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          overflow: hidden;
          transition: border-color var(--transition-fast);
        }

        .faq-item-modern.open {
          border-color: rgba(29, 78, 216, 0.35);
          box-shadow: var(--shadow-sm);
        }

        .faq-trigger {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 1.15rem 1.35rem;
          text-align: left;
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1rem;
          color: var(--primary-color);
        }

        .faq-chevron {
          color: var(--accent-color);
          transition: transform var(--transition-fast);
          flex-shrink: 0;
        }

        .faq-item-modern.open .faq-chevron {
          transform: rotate(180deg);
        }

        .faq-panel {
          padding: 0 1.35rem 1.25rem;
        }

        .faq-panel p {
          margin: 0;
          font-size: 0.94rem;
          color: var(--text-body);
          line-height: 1.65;
        }

        /* Fraud Alert */
        .disclaimer-band {
          padding: 0 0 4rem;
          background: #FFFFFF;
        }

        .fraud-alert-card {
          background: #FEF2F2;
          border: 1px solid #FECACA;
          border-left: 4px solid #DC2626;
          border-radius: var(--radius-md);
          padding: 1.5rem 1.75rem;
        }

        .fraud-alert-title {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #991B1B;
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.05rem;
          margin-bottom: 0.65rem;
        }

        .fraud-alert-card p {
          font-size: 0.9rem;
          color: #7F1D1D;
          line-height: 1.6;
        }

        .fraud-link {
          color: #991B1B;
          font-weight: 700;
          text-decoration: underline;
        }

        /* Contact Split */
        .contact-info-stack {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .contact-info-tile {
          background: #FFFFFF;
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 1.15rem 1.25rem;
          display: flex;
          align-items: flex-start;
          gap: 14px;
          box-shadow: var(--shadow-xs);
        }

        .info-tile-icon {
          width: 42px;
          height: 42px;
          border-radius: 10px;
          background: var(--accent-soft);
          color: var(--accent-hover);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .contact-info-tile h4 {
          font-size: 0.98rem;
          margin-bottom: 2px;
        }

        .contact-info-tile p {
          font-size: 0.9rem;
          color: var(--text-muted);
          margin: 0;
        }

        .contact-info-tile a {
          color: var(--secondary-color);
          font-weight: 600;
        }

        @media (max-width: 1024px) {
          .hero-modern-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }

          .services-modern-grid,
          .industries-modern-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .process-modern-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .home-modern {
            padding-top: 68px;
          }

          .hero-modern {
            padding: 3rem 0 2.75rem;
          }

          .trust-divider {
            display: none;
          }

          .services-modern-grid,
          .industries-modern-grid,
          .process-modern-grid {
            grid-template-columns: 1fr;
          }

          .cta-band-card {
            padding: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
