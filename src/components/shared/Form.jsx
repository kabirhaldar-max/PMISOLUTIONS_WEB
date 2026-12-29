import React, { useState } from 'react';
import { countriesList } from '../../data/contactData';

const Form = ({ className = '', ...props }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    courseName: '',
    country: 'India',
    address: '',
    city: '',
    zipCode: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email) return;

    setSubmitted(true);
    setSuccessMsg('Submitting your inquiry...');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: 'ef703b89-4260-498d-90f8-5947a84ba4ab',
          subject: `New PMI Solutions Staffing Inquiry: ${formData.firstName} ${formData.lastName}`,
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          role_requirement: formData.courseName,
          country: formData.country,
          address: formData.address,
          city: formData.city,
          zip_code: formData.zipCode
        })
      });
      const result = await response.json();

      if (result.success) {
        setSuccessMsg('Inquiry submitted successfully! Our recruitment team will connect with you within 24 hours.');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          courseName: '',
          country: 'India',
          address: '',
          city: '',
          zipCode: ''
        });
      } else {
        setSuccessMsg('Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Web3Forms Inquiry Error:', error);
      setSuccessMsg('Network error. Please try again later.');
    }

    setTimeout(() => {
      setSubmitted(false);
      setSuccessMsg('');
    }, 5000);
  };

  return (
    <div className={`staffing-form-card ${className}`} {...props}>
      <div className="form-header">
        <h3 className="form-title">Staffing Inquiry</h3>
        <p className="form-subtitle">Share your hiring or manpower requirements below.</p>
      </div>

      {successMsg && (
        <div className="form-alert" role="status">
          {successMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="actual-form">
        <div className="form-row-2">
          <div className="form-group">
            <label htmlFor="firstName">First Name *</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Rahul"
              className="form-control"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="lastName">Last Name *</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Verma"
              className="form-control"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="email">Work Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="rahul@company.com"
            className="form-control"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="courseName">Industry / Role / Manpower Requirement *</label>
          <input
            type="text"
            id="courseName"
            name="courseName"
            value={formData.courseName}
            onChange={handleChange}
            placeholder="e.g. Site Engineers, IT Developers, HSE Officers"
            className="form-control"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="country">Country / Region</label>
          <select
            id="country"
            name="country"
            value={formData.country}
            onChange={handleChange}
            className="form-control form-select"
          >
            {countriesList.map((country, idx) => (
              <option key={idx} value={country}>{country}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="address">Company / Site Address</label>
          <input
            type="text"
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Office or project site location"
            className="form-control"
          />
        </div>

        <div className="form-row-2">
          <div className="form-group">
            <label htmlFor="city">City</label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Noida"
              className="form-control"
            />
          </div>
          <div className="form-group">
            <label htmlFor="zipCode">Zip / Postal Code</label>
            <input
              type="text"
              id="zipCode"
              name="zipCode"
              value={formData.zipCode}
              onChange={handleChange}
              placeholder="201304"
              className="form-control"
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary w-100 form-submit-btn" disabled={submitted}>
          {submitted ? 'Submitting...' : 'Submit Inquiry'}
        </button>
      </form>

      <style>{`
        .staffing-form-card {
          background: #FFFFFF;
          padding: 2rem;
          border-radius: var(--radius-xl);
          border: 1px solid var(--border-color);
          box-shadow: var(--card-shadow);
          width: 100%;
          max-width: 540px;
          margin: 0 auto;
        }

        .form-header {
          text-align: center;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-color);
        }

        .form-title {
          font-size: 1.45rem;
          color: var(--primary-color);
          margin-bottom: 0.35rem;
        }

        .form-subtitle {
          font-size: 0.9rem;
          color: var(--text-muted);
          margin: 0;
        }

        .form-alert {
          background: #ECFDF5;
          color: #065F46;
          border: 1px solid #A7F3D0;
          padding: 0.85rem 1rem;
          border-radius: var(--radius-sm);
          margin-bottom: 1rem;
          font-size: 0.9rem;
          text-align: center;
        }

        .actual-form {
          display: flex;
          flex-direction: column;
        }

        .form-row-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.85rem;
        }

        .form-select {
          cursor: pointer;
        }

        .form-submit-btn {
          margin-top: 0.5rem;
        }

        @media (max-width: 520px) {
          .form-row-2 {
            grid-template-columns: 1fr;
            gap: 0;
          }

          .staffing-form-card {
            padding: 1.4rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Form;
