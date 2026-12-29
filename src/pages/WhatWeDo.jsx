import React from 'react';
import { Link } from 'react-router-dom';
import SectionWrapper from '../components/shared/SectionWrapper';
import Hero from '../components/sections/Hero';
import CompanyLogo from '../components/shared/CompanyLogo';
import {
  recruitmentServices,
  industryVerticals,
  thirdPartyPartnerNote,
  lifecyclePillars,
  recruitmentProcessSteps
} from '../data/recruitmentData';
import {
  FaUserTie,
  FaUsers,
  FaHardHat,
  FaLaptopCode,
  FaOilCan,
  FaCheckCircle,
  FaArrowRight,
  FaClipboardCheck,
  FaHandshake,
  FaCogs,
  FaBuilding,
  FaInfoCircle
} from 'react-icons/fa';

const industryIconMap = {
  construction: <FaHardHat size={26} />,
  it: <FaLaptopCode size={26} />,
  'oil-gas': <FaOilCan size={26} />
};

const serviceIcons = [
  <FaHandshake size={22} />,
  <FaUsers size={22} />,
  <FaUserTie size={22} />,
  <FaClipboardCheck size={22} />,
  <FaHardHat size={22} />,
  <FaCogs size={22} />,
  <FaBuilding size={22} />,
  <FaCheckCircle size={22} />,
  <FaLaptopCode size={22} />
];

const WhatWeDo = () => {
  return (
    <div className="what-we-do-page">
      {/* 0. Hero Banner */}
      <Hero
        title="What We Do"
        subtitle="Tech-led third-party recruitment, manpower staffing, and end-to-end HR solutions across Construction, IT, and Oil & Gas."
        ctaText="Request Talent"
        ctaPath="/contact"
        backgroundImage="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1920&q=80"
        className="wwd-hero animate-fade-in"
      />

      {/* 1. Overview & Tech-Led Talent Solutions (Inspired by CIEL HR lifecycle approach) */}
      <section className="page-header py-xl bg-gray">
        <div className="container animate-fade-in">
          <span className="section-label">Who We Serve & How We Work</span>
          <h1>End-to-End Talent Solutions & Workforce Excellence</h1>
          <p className="lead-p">
            PMI Solutions is a third-party recruitment and manpower staffing agency dedicated to helping organizations solve complex hiring and workforce challenges. Combining structured recruitment science, data-driven candidate sourcing, and modern HR processes, we deliver reliable talent solutions across the entire employee lifecycle.
          </p>
          <p className="lead-p">
            From permanent executive placements and Recruitment Process Outsourcing (RPO) to project-based (EPC) staffing, IT staffing, value staffing, and skilled and unskilled manpower mobilization, our team partners closely with employers in <strong>Construction</strong>, <strong>Information Technology (IT)</strong>, and <strong>Oil &amp; Gas / Petroleum</strong> to build future-ready workforces.
          </p>
        </div>
      </section>

      {/* 2. Employee Lifecycle HR & Talent Pillars */}
      <SectionWrapper
        bg="white"
        title="Comprehensive HR & Talent Capabilities"
        subtitle="Covering every stage of the employee lifecycle—from sourcing and screening to flexible staffing, compliance, and workforce development."
      >
        <div className="lifecycle-grid">
          {lifecyclePillars.map((pillar, idx) => (
            <div key={idx} className="lifecycle-card">
              <div className="lifecycle-card-header">
                <span className="lifecycle-num">0{idx + 1}</span>
                <h3>{pillar.title}</h3>
              </div>
              <ul className="lifecycle-list">
                {pillar.items.map((item, i) => (
                  <li key={i}>
                    <FaCheckCircle className="lifecycle-check" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* 3. Our Recruitment Services */}
      <SectionWrapper
        bg="gray"
        title="Our Recruitment Services"
        subtitle="Practical, scalable third-party recruitment and manpower solutions tailored to your hiring volume, timeline, and industry standards."
      >
        <div className="wwd-services-grid">
          {recruitmentServices.map((service, idx) => (
            <div key={idx} className="wwd-service-card">
              <div className="wwd-service-top">
                <div className="wwd-service-icon">
                  {serviceIcons[idx % serviceIcons.length]}
                </div>
                <span className="wwd-service-num">{service.num}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* 4. Three Major Industries We Serve */}
      <SectionWrapper
        bg="white"
        title="Industries We Specialize In"
        subtitle="Dedicated recruitment teams sourcing verified technical, engineering, supervisory, and operational talent across three core sectors."
      >
        <div className="wwd-industries-stack">
          {industryVerticals.map((ind) => (
            <div key={ind.id} className="wwd-industry-card">
              <div className="wwd-industry-header">
                <div className="wwd-industry-icon-wrap">
                  {industryIconMap[ind.id]}
                </div>
                <div>
                  <span className="wwd-industry-badge">{ind.badge}</span>
                  <h3>{ind.name}</h3>
                  <p className="wwd-industry-highlight">{ind.highlight}</p>
                </div>
              </div>
              <p className="wwd-industry-desc">{ind.description}</p>
              <div className="wwd-roles-block">
                <h4>Key Roles We Recruit:</h4>
                <div className="wwd-role-tags">
                  {ind.roles.map((role, rIdx) => (
                    <span key={rIdx} className="wwd-role-tag">
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* 5. Our Industry Experience */}
      <SectionWrapper
        bg="gray"
        title="Our Industry Experience"
        subtitle="We operate as a third-party recruitment and manpower staffing agency, providing the qualified engineers, technicians, IT professionals, and skilled or unskilled workers required for every job."
      >
        <div className="showcase-groups">
          {industryVerticals.map((ind) => (
            <div key={ind.id} className="showcase-group">
              <h3 className="showcase-group-title">{ind.name}</h3>
              <div className="showcase-companies-grid">
                {ind.companies.map((company, cIdx) => {
                  const isSupported = company.name === 'Clark Construction';
                  return (
                    <div
                      key={cIdx}
                      className={`showcase-company-card ${isSupported ? 'verified-card' : ''}`}
                    >
                      <CompanyLogo name={company.name} />
                      <span className="company-name">{company.name}</span>
                      <span className={`company-note ${isSupported ? 'verified-note' : ''}`}>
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

      {/* 6. 10-Step Recruitment Process Timeline */}
      <SectionWrapper
        bg="white"
        title="Our Recruitment & Deployment Process"
        subtitle="A transparent 10-step methodology built to deliver qualified candidates and compliant manpower on schedule."
      >
        <div className="timeline-container">
          <div className="timeline-grid">
            {recruitmentProcessSteps.map((step, idx) => (
              <div key={idx} className="timeline-item-card flex gap-md align-start animate-fade-in">
                <span className="timeline-step-num flex-center">{step.num}</span>
                <div className="timeline-step-text">
                  <h4>{step.title}</h4>
                  <p className="text-muted">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* 7. Bottom CTA */}
      <section className="wwd-cta-section">
        <div className="container">
          <div className="wwd-cta-box">
            <div>
              <h2>Ready to Build Your Project Workforce?</h2>
              <p>
                Share your manpower or permanent hiring requirements with PMI Solutions and get shortlisted profiles aligned to your exact industry needs.
              </p>
            </div>
            <Link to="/contact" className="btn btn-primary wwd-cta-btn">
              Contact Our Recruitment Team <FaArrowRight style={{ marginLeft: '8px' }} />
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .what-we-do-page {
          overflow-x: hidden;
        }

        .wwd-hero {
          position: relative;
          width: 100%;
          height: 420px;
        }

        .page-header {
          padding-top: 3.5rem;
          padding-bottom: 3.5rem;
        }

        .lead-p {
          font-size: 1.08rem;
          color: #475569;
          line-height: 1.75;
          max-width: 960px;
          margin-bottom: var(--spacing-md);
        }

        /* Lifecycle Pillars */
        .lifecycle-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--spacing-xl);
        }

        .lifecycle-card {
          background: #ffffff;
          border: 1px solid rgba(15, 23, 42, 0.08);
          border-top: 4px solid var(--primary-color);
          border-radius: 12px;
          padding: var(--spacing-xl);
          box-shadow: 0 10px 28px rgba(0, 0, 0, 0.04);
          transition: transform var(--transition-normal), border-color var(--transition-normal);
        }

        .lifecycle-card:nth-child(even) {
          border-top-color: var(--accent-color);
        }

        .lifecycle-card:hover {
          transform: translateY(-4px);
          border-color: rgba(255, 122, 0, 0.4);
        }

        .lifecycle-card-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: var(--spacing-md);
        }

        .lifecycle-num {
          font-size: 0.9rem;
          font-weight: 800;
          color: var(--accent-color);
          background: rgba(255, 122, 0, 0.1);
          padding: 4px 10px;
          border-radius: 50px;
        }

        .lifecycle-card h3 {
          margin: 0;
          font-size: 1.25rem;
          color: var(--primary-color);
        }

        .lifecycle-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 0;
        }

        .lifecycle-list li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.95rem;
          color: #334155;
          line-height: 1.5;
        }

        .lifecycle-check {
          color: var(--accent-color);
          margin-top: 4px;
          flex-shrink: 0;
        }

        /* Services Grid */
        .wwd-services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--spacing-lg);
        }

        .wwd-service-card {
          background: #ffffff;
          border: 1px solid rgba(15, 23, 42, 0.08);
          border-radius: 14px;
          padding: var(--spacing-xl);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.03);
          transition: all var(--transition-normal);
        }

        .wwd-service-card:hover {
          transform: translateY(-4px);
          border-color: rgba(255, 122, 0, 0.35);
          box-shadow: 0 14px 32px rgba(255, 122, 0, 0.08);
        }

        .wwd-service-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-md);
        }

        .wwd-service-icon {
          width: 46px;
          height: 46px;
          border-radius: 10px;
          background: rgba(30, 58, 138, 0.08);
          color: var(--primary-color);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .wwd-service-num {
          font-size: 1.4rem;
          font-weight: 800;
          color: rgba(15, 23, 42, 0.14);
          font-family: var(--font-heading);
        }

        .wwd-service-card h3 {
          font-size: 1.15rem;
          color: var(--primary-color);
          margin-bottom: 0.6rem;
        }

        .wwd-service-card p {
          font-size: 0.93rem;
          color: #475569;
          line-height: 1.6;
          margin: 0;
        }

        /* Industry Verticals */
        .wwd-industries-stack {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-xl);
        }

        .wwd-industry-card {
          background: #ffffff;
          border: 1px solid rgba(15, 23, 42, 0.08);
          border-left: 5px solid var(--accent-color);
          border-radius: 14px;
          padding: var(--spacing-xxl);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
        }

        .wwd-industry-header {
          display: flex;
          align-items: flex-start;
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-md);
        }

        .wwd-industry-icon-wrap {
          width: 58px;
          height: 58px;
          border-radius: 12px;
          background: rgba(255, 122, 0, 0.12);
          color: var(--accent-color);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .wwd-industry-badge {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          color: var(--secondary-color);
          background: rgba(37, 99, 235, 0.08);
          padding: 3px 10px;
          border-radius: 50px;
          margin-bottom: 6px;
        }

        .wwd-industry-card h3 {
          font-size: 1.55rem;
          color: var(--primary-color);
          margin-bottom: 4px;
        }

        .wwd-industry-highlight {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--accent-color);
          margin: 0;
        }

        .wwd-industry-desc {
          font-size: 1rem;
          color: #475569;
          line-height: 1.7;
          margin-bottom: var(--spacing-lg);
        }

        .wwd-roles-block h4 {
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          color: var(--primary-color);
          margin-bottom: var(--spacing-sm);
        }

        .wwd-role-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .wwd-role-tag {
          background: #f1f5f9;
          border: 1px solid rgba(15, 23, 42, 0.08);
          color: #0f172a;
          font-size: 0.88rem;
          font-weight: 500;
          padding: 6px 14px;
          border-radius: 50px;
        }

        /* Company Showcase */
        .showcase-groups {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-xl);
        }

        .showcase-group-title {
          font-size: 1.2rem;
          color: var(--primary-color);
          margin-bottom: var(--spacing-md);
          padding-bottom: 8px;
          border-bottom: 2px solid rgba(30, 58, 138, 0.12);
        }

        .showcase-companies-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: var(--spacing-md);
        }

        .showcase-company-card {
          background: #ffffff;
          border: 1px solid rgba(15, 23, 42, 0.08);
          border-radius: 10px;
          padding: 1.15rem 1rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 6px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.02);
        }

        .showcase-company-card.verified-card {
          border-color: rgba(255, 122, 0, 0.45);
          background: linear-gradient(135deg, #fffaf5 0%, #ffffff 100%);
        }

        .company-name {
          font-weight: 700;
          font-size: 0.98rem;
          color: #0f172a;
        }

        .company-note {
          font-size: 0.72rem;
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
          background: #f8fafc;
          border: 1px solid rgba(15, 23, 42, 0.1);
          border-radius: 10px;
          padding: var(--spacing-md) var(--spacing-lg);
          display: flex;
          align-items: flex-start;
          gap: 12px;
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

        /* Timeline grid */
        .timeline-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--spacing-xl);
        }

        .timeline-item-card {
          background-color: var(--bg-primary);
          padding: var(--spacing-lg);
          border-radius: 10px;
          box-shadow: var(--card-shadow);
          border: 1px solid var(--border-color);
          transition: all var(--transition-normal);
        }

        .timeline-item-card:hover {
          transform: translateY(-3px);
          border-color: var(--accent-color);
        }

        .timeline-step-num {
          background-color: var(--accent-color);
          color: var(--text-light);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          font-size: 1.1rem;
          font-weight: 800;
          flex-shrink: 0;
        }

        .timeline-step-text h4 {
          font-size: 1.12rem;
          color: var(--primary-color);
          margin-bottom: var(--spacing-xs);
        }

        .timeline-step-text p {
          font-size: 0.9rem;
          line-height: 1.55;
          margin-bottom: 0;
        }

        /* CTA Banner */
        .wwd-cta-section {
          padding: 4rem 0;
          background: var(--gradient-primary);
        }

        .wwd-cta-box {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: var(--spacing-xl);
          flex-wrap: wrap;
        }

        .wwd-cta-box h2 {
          color: #ffffff;
          margin-bottom: 0.5rem;
        }

        .wwd-cta-box p {
          color: #dbeafe;
          max-width: 650px;
          margin: 0;
        }

        .wwd-cta-btn {
          white-space: nowrap;
        }

        @media (max-width: 1024px) {
          .wwd-services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .wwd-hero {
            height: 280px;
          }

          .lifecycle-grid,
          .wwd-services-grid,
          .timeline-grid {
            grid-template-columns: 1fr;
          }

          .wwd-industry-card {
            padding: var(--spacing-lg);
          }

          .wwd-industry-header {
            flex-direction: column;
            gap: var(--spacing-sm);
          }
        }
      `}</style>
    </div>
  );
};

export default WhatWeDo;

