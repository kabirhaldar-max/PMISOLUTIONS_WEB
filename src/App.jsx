import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import WhatWeDo from './pages/WhatWeDo';
import Partnerships from './pages/Partnerships';
import IndustryDetail from './pages/IndustryDetail';
import Contact from './pages/Contact';
import TermsConditions from './pages/TermsConditions';
import PrivacyStatement from './pages/PrivacyStatement';
import ServiceDelivery from './pages/ServiceDelivery';
import RefundPolicy from './pages/RefundPolicy';

// Scroll to top helper on route transition
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="app-container">
        <Header />

        {/* Main Content Area */}
        <main className="main-content">
          <Routes>
            {/* Core routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/what-we-do" element={<WhatWeDo />} />
            <Route path="/partnerships" element={<Partnerships />} />
            <Route path="/industries/:industryId" element={<IndustryDetail />} />
            <Route path="/contact" element={<Contact />} />

            {/* Policies */}
            <Route path="/terms-and-conditions" element={<TermsConditions />} />
            <Route path="/privacy-policy" element={<PrivacyStatement />} />
            <Route path="/service-delivery" element={<ServiceDelivery />} />
            <Route path="/accessibility-statement" element={<RefundPolicy />} />

            {/* Fallback route - redirect to home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        <Footer />
      </div>

      <style>{`
        .app-container {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }

        .main-content {
          flex: 1;
        }
      `}</style>
    </Router>
  );
};

export default App;
