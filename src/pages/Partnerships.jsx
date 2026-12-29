import React from 'react';
import { Link } from 'react-router-dom';
import SectionWrapper from '../components/shared/SectionWrapper';
import Card from '../components/shared/Card';
import CompanyLogo from '../components/shared/CompanyLogo';
import ClarkLogo from '../assets/images/clark-construction-logo.png';
import { partnershipsIntro, partnerCompanies, tailoredSolutions, partnerWithUs } from '../data/partnershipsData';
import { industryVerticals, thirdPartyPartnerNote } from '../data/recruitmentData';
import { FaHandshake, FaBriefcase, FaHardHat, FaInfoCircle } from 'react-icons/fa';

const Partnerships = () => {
  return (
    <div className="partnerships-page">
      {/* 0. Hero Image */}
      <section
        className="partnerships-hero animate-fade-in"
        style={{
          backgroundImage: 'linear-gradient(135deg, rgba(11, 31, 58, 0.82) 0%, rgba(22, 51, 91, 0.72) 100%), url(https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          width: '100%',
          position: 'relative'
        }}
      >
        <div className="container partnerships-hero-content">
          <span className="hero-banner-eyebrow">Recruitment Alliances</span>
          <h1>{partnershipsIntro.title}</h1>
          <p>Trusted third-party recruitment and manpower partnerships built on compliance, quality screening, and rapid deployment.</p>
        </div>
      </section>

      {/* 1. Page Header */}
      <section className="page-header py-xl bg-gray">
        <div className="container animate-fade-in">
          <span className="section-label">Recruitment Partnerships</span>
          <h1>{partnershipsIntro.title}</h1>
          {partnershipsIntro.paragraphs.map((p, idx) => (
            <p key={idx} className="lead-p">{p}</p>
          ))}
        </div>
      </section>

      {/* 2. Core Practice Highlights */}
      <SectionWrapper
        bg="white"
        title="How We Support Client Hiring"
        subtitle="Focused third-party recruitment practices built around project delivery, technical precision, and workforce safety."
      >
        <div className="companies-list">
          {partnerCompanies.map((c, idx) => (
            <Card key={idx} className="partner-row-card bg-white shadow-sm rounded overflow-hidden">
              <div className="partner-logo-col">
                <div className="partner-logo-wrapper">
                  {idx === 0 ? (
                    <img src={ClarkLogo} alt="Clark Construction Logo" style={{ maxWidth: '210px', maxHeight: '72px', objectFit: 'contain' }} />
                  ) : (
                    <span className="partner-logo-placeholder">
                      <FaBriefcase size={34} />
                    </span>
                  )}
                </div>
                <span className={`practice-badge ${idx === 0 ? 'verified' : ''}`}>{c.badge}</span>
                <h3 className="partner-row-name">{c.name}</h3>
              </div>

              <div className="partner-content-col">
                <p className="partner-row-desc">{c.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </SectionWrapper>

      {/* 3. Our Industry Experience */}
      <SectionWrapper
        bg="gray"
        title="Our Industry Experience"
        subtitle="As a third-party recruitment and manpower staffing agency, we supply the exact talent, technical specialists, and site workforce required for jobs across Construction, IT, and Oil & Gas."
      >
        <div className="showcase-groups">
          {industryVerticals.map((ind) => (
            <div key={ind.id} className="showcase-group">
              <h3 className="showcase-group-title">{ind.name}</h3>
              <div className="showcase-companies-grid">
                {ind.companies.map((company, cIdx) => {
                  const isVerified = company.name === 'Clark Construction';
                  return (
                    <div
                      key={cIdx}
                      className={`showcase-company-card ${isVerified ? 'verified-card' : ''}`}
                    >
                      <CompanyLogo name={company.name} />
                      <span className="company-name">{company.name}</span>
                      <span className={`company-note ${isVerified ? 'verified-note' : ''}`}>
                        {company.note}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="showcase-disclaimer">
          <FaInfoCircle className="disclaimer-icon" />
          <p>{thirdPartyPartnerNote}</p>
        </div>
      </SectionWrapper>

      {/* 4. Tailored Recruitment Solutions */}
      <SectionWrapper bg="white" title={tailoredSolutions.title} subtitle={tailoredSolutions.subtitle}>
        <div className="grid grid-2 gap-xl align-center">
          <div className="solutions-text animate-fade-in">
            <ul className="custom-bullets">
              {tailoredSolutions.bullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
            <p className="my-md font-semibold text-primary">{tailoredSolutions.footerText}</p>
          </div>
          <div className="solutions-graphic card flex-column align-center text-center gap-md">
            <FaHandshake size={58} className="text-accent" />
            <h3>Corporate Staffing Proposal</h3>
            <p className="text-muted" style={{ fontSize: '0.95rem' }}>
              Share your role profiles, headcount, and project dates to receive a customized third-party recruitment plan.
            </p>
            <Link to="/contact" className="btn btn-primary w-100">
              Request Staffing Proposal
            </Link>
          </div>
        </div>
      </SectionWrapper>

      {/* 5. Partner With Us */}
      <SectionWrapper bg="gray" title={partnerWithUs.title} subtitle={partnerWithUs.subtitle}>
        <div className="partner-us-box card max-w-800 text-center flex-column align-center gap-md">
          <FaHandshake size={54} className="text-accent" />
          {partnerWithUs.paragraphs.map((p, idx) => (
            <p key={idx} className="partner-para">{p}</p>
          ))}
          <Link to="/contact" className="btn btn-secondary">
            Get In Touch
          </Link>
        </div>
      </SectionWrapper>

      <style>{`
        .partnerships-page { overflow-x: hidden; }
        .partnerships-hero {
          position: relative;
          width: 100%;
          min-height: 360px;
          margin-top: 76px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 4rem 0;
        }
        .partnerships-hero-content {
          max-width: 780px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
        }
        .partnerships-hero-content h1 {
          color: #FFFFFF;
          margin: 0;
        }
        .partnerships-hero-content p {
          color: #E2E8F0;
          font-size: 1.08rem;
          margin: 0;
        }
        .partnerships-hero-content .hero-banner-eyebrow {
          font-size: 0.74rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: #FDBA74;
          background: rgba(249, 115, 22, 0.16);
          border: 1px solid rgba(253, 186, 116, 0.35);
          padding: 0.3rem 0.9rem;
          border-radius: var(--radius-pill);
        }
        .page-header { padding-top: 3rem; }
        .lead-p {
          font-size: 1.08rem;
          color: #475569;
          line-height: 1.65;
          max-width: 920px;
          margin-bottom: var(--spacing-md);
        }
        .companies-list {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-xl);
          max-width: 1100px;
          margin: 0 auto;
        }
        .partner-row-card {
          display: grid;
          grid-template-columns: 300px 1fr;
          border-left: 4px solid var(--accent-color);
          align-items: stretch;
        }
        .partner-logo-col {
          background-color: #f8fafc;
          border-right: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: var(--spacing-xl);
          gap: 10px;
          text-align: center;
        }
        .partner-logo-placeholder {
          color: var(--primary-color);
        }
        .practice-badge {
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          padding: 3px 10px;
          border-radius: 50px;
          background: rgba(30, 58, 138, 0.08);
          color: var(--primary-color);
        }
        .practice-badge.verified {
          background: rgba(255, 122, 0, 0.14);
          color: #c2410c;
        }
        .partner-row-name {
          font-size: 1rem;
          font-weight: 700;
          color: var(--primary-color);
          margin: 0;
        }
        .partner-content-col {
          padding: var(--spacing-xl) var(--spacing-xxl);
          display: flex;
          align-items: center;
        }
        .partner-row-desc {
          font-size: 1rem;
          line-height: 1.7;
          color: #475569;
          margin: 0;
        }
        .showcase-groups {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-xl);
        }
        .showcase-group-title {
          font-size: 1.15rem;
          color: var(--primary-color);
          margin-bottom: var(--spacing-md);
          padding-bottom: 6px;
          border-bottom: 2px solid rgba(30, 58, 138, 0.12);
        }
        .showcase-companies-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));
          gap: var(--spacing-md);
        }
        .showcase-company-card {
          background: #ffffff;
          border: 1px solid rgba(15, 23, 42, 0.08);
          border-radius: 10px;
          padding: 1.1rem 1rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          text-align: center;
        }
        .showcase-company-card.verified-card {
          border-color: rgba(255, 122, 0, 0.45);
          background: linear-gradient(135deg, #fffaf5 0%, #ffffff 100%);
        }
        .company-name {
          font-weight: 700;
          font-size: 0.96rem;
          color: #0f172a;
        }
        .company-note {
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #64748b;
          background: #f1f5f9;
          padding: 2px 10px;
          border-radius: 50px;
        }
        .company-note.verified-note {
          color: #c2410c;
          background: rgba(255, 122, 0, 0.12);
        }
        .showcase-disclaimer {
          margin-top: var(--spacing-xl);
          background: #ffffff;
          border: 1px solid rgba(15, 23, 42, 0.1);
          border-radius: 10px;
          padding: var(--spacing-md) var(--spacing-lg);
          display: flex;
          align-items: flex-start;
          gap: 10px;
        }
        .disclaimer-icon {
          color: var(--secondary-color);
          margin-top: 4px;
          flex-shrink: 0;
        }
        .showcase-disclaimer p {
          margin: 0;
          font-size: 0.85rem;
          color: #475569;
          line-height: 1.55;
        }
        .solutions-graphic {
          padding: var(--spacing-xxl) var(--spacing-xl);
          border-top: 4px solid var(--primary-color);
        }
        .partner-us-box {
          margin: 0 auto;
          padding: var(--spacing-xxl) var(--spacing-xl);
          border-top: 4px solid var(--accent-color);
        }
        .partner-para {
          font-size: 1.02rem;
          color: #475569;
          line-height: 1.65;
        }
        @media (max-width: 768px) {
          .partnerships-hero { height: 240px; margin-top: 70px; }
          .partner-row-card { grid-template-columns: 1fr; }
          .partner-logo-col { border-right: none; border-bottom: 1px solid #e2e8f0; }
          .partner-content-col { padding: var(--spacing-lg); }
        }
      `}</style>
    </div>
  );
};

export default Partnerships;
