import React from 'react';
import ClarkLogo from '../../assets/images/clark-construction-logo.png';
import InfosysLogo from '../../assets/images/infosys.png';
import TataLogo from '../../assets/images/Tata.png';

const imageLogoMap = {
  'Clark Construction': { src: ClarkLogo, alt: 'Clark Construction Logo', className: 'logo-clark' },
  'Infosys': { src: InfosysLogo, alt: 'Infosys Logo', className: 'logo-infosys' },
  'Tata Projects': { src: TataLogo, alt: 'Tata Projects Logo', className: 'logo-tata' },
  'Tata Consultancy Services (TCS)': { src: TataLogo, alt: 'TCS Logo', className: 'logo-tata' }
};

const monogramStyles = {
  'Larsen & Toubro (L&T)': { text: 'L&T', sub: 'LARSEN & TOUBRO', bg: '#003a70', fg: '#ffffff', accent: '#f7b500' },
  'Shapoorji Pallonji': { text: 'SP', sub: 'SHAPOORJI PALLONJI', bg: '#1e3a8a', fg: '#ffffff', accent: '#e11d48' },
  'KCC Engineering': { text: 'KCC', sub: 'ENGINEERING', bg: '#0f172a', fg: '#ffffff', accent: '#ff7a00' },
  'Wipro': { text: 'wipro', sub: 'IT SERVICES', bg: '#312e81', fg: '#ffffff', accent: '#38bdf8' },
  'HCLTech': { text: 'HCL', sub: 'TECH', bg: '#0284c7', fg: '#ffffff', accent: '#0f172a' },
  'Reliance Industries': { text: 'RIL', sub: 'RELIANCE', bg: '#1d4ed8', fg: '#ffffff', accent: '#dc2626' },
  'Indian Oil Corporation': { text: 'IOCL', sub: 'INDIAN OIL', bg: '#ea580c', fg: '#ffffff', accent: '#1e3a8a' },
  'Bharat Petroleum (BPCL)': { text: 'BPCL', sub: 'BHARAT PETROLEUM', bg: '#0369a1', fg: '#ffffff', accent: '#facc15' },
  'ONGC': { text: 'ONGC', sub: 'ENERGY', bg: '#b91c1c', fg: '#ffffff', accent: '#f8fafc' },
  'Hindustan Petroleum (HPCL)': { text: 'HPCL', sub: 'HP ENERGY', bg: '#1e40af', fg: '#ffffff', accent: '#ef4444' }
};

const CompanyLogo = ({ name }) => {
  const imgLogo = imageLogoMap[name];

  if (imgLogo) {
    return (
      <div className="company-logo-box">
        <img src={imgLogo.src} alt={imgLogo.alt} className={`company-logo-img ${imgLogo.className}`} />
      </div>
    );
  }

  const brand = monogramStyles[name] || {
    text: name.slice(0, 3).toUpperCase(),
    sub: '',
    bg: '#1e3a8a',
    fg: '#ffffff',
    accent: '#ff7a00'
  };

  return (
    <div className="company-logo-box">
      <div
        className="company-monogram"
        style={{ backgroundColor: brand.bg, color: brand.fg }}
        aria-label={name}
      >
        <span className="monogram-bar" style={{ backgroundColor: brand.accent }} />
        <span className="monogram-text">{brand.text}</span>
        {brand.sub && <span className="monogram-sub">{brand.sub}</span>}
      </div>
    </div>
  );
};

export default CompanyLogo;

