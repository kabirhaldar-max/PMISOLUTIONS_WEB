import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const Hero = ({
  title,
  subtitle,
  ctaText = 'Get Started',
  ctaPath = '/contact',
  className = '',
  videoSrc = null,
  backgroundImage = null,
  ...props
}) => {
  return (
    <section
      className={`hero-banner flex-center ${videoSrc ? 'has-video' : ''} ${className}`}
      style={
        backgroundImage
          ? {
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }
          : {}
      }
      {...props}
    >
      {videoSrc && (
        <video className="hero-video-bg" autoPlay loop muted playsInline>
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}

      {videoSrc && <div className="hero-video-overlay" />}
      {backgroundImage && <div className="hero-image-overlay" />}

      <div className="container hero-container animate-fade-in">
        <span className="hero-banner-eyebrow">PMI Solutions</span>
        <h1 className="hero-title">{title}</h1>
        {subtitle && <p className="hero-subtitle">{subtitle}</p>}
        <div className="hero-actions">
          <Link to={ctaPath} className="btn btn-primary">
            {ctaText}
            <FaArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <style>{`
        .hero-banner {
          background: var(--gradient-navy);
          padding: 7rem 0 4.5rem;
          text-align: center;
          color: #FFFFFF;
          position: relative;
          overflow: hidden;
          min-height: 400px;
          margin-top: 76px;
        }

        .hero-video-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 1;
          pointer-events: none;
        }

        .hero-video-overlay,
        .hero-image-overlay {
          position: absolute;
          inset: 0;
          background: transparent;
          z-index: 2;
          pointer-events: none;
        }

        .hero-container {
          position: relative;
          z-index: 3;
          max-width: 760px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          background: rgba(15, 23, 42, 0.72);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: var(--radius-lg);
          padding: 2.25rem 2.5rem;
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.28);
        }

        .hero-banner-eyebrow {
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

        .hero-title {
          color: #FFFFFF;
          margin-bottom: 0.25rem;
          text-shadow: 0 2px 14px rgba(0, 0, 0, 0.65);
        }

        .hero-subtitle {
          font-size: 1.12rem;
          color: #FFFFFF;
          max-width: 680px;
          line-height: 1.6;
          margin-bottom: 0.75rem;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.65);
        }

        .hero-actions {
          display: flex;
          justify-content: center;
        }

        @media (max-width: 768px) {
          .hero-banner {
            padding: 4.5rem 0 3.5rem;
            min-height: 300px;
            margin-top: 68px;
          }

          .hero-subtitle {
            font-size: 1rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
