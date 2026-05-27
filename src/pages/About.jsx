import React from 'react';
import { ShieldCheck, Award, Globe, HeartHandshake, Phone } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="about-page-wrapper">
      <div className="about-banner gradient-bg">
        <div className="container">
          <span className="badge-verified"><ShieldCheck size={16} /> Est. 2018 · Licensed Sourcing</span>
          <h1>WHO-GMP Compliant Sourcing Desk</h1>
          <p>Connecting international customers with high-quality pharmaceutical formulations sourced exclusively from certified manufacturers in India.</p>
        </div>
      </div>

      <div className="container section-padding">
        <div className="grid-2 items-center about-intro-row">
          <div className="about-text-block">
            <h2>Our Sourcing Mission</h2>
            <p>Our goal is to assist customers worldwide in sourcing affordable, authentic, and high-quality medications for dermatology, oncology, diabetes care, and overall health wellness. Sourcing medications from certified manufacturers with verified global courier logistics ensures complete safety.</p>
            
            <p>We work only with licensed manufacturers that adhere strictly to WHO-GMP (Good Manufacturing Practices) guidelines, ensuring that you receive the highest medical grade product standards available.</p>
          </div>
          <div className="about-img-block">
            <img 
              src="https://images.unsplash.com/photo-1587854692152-cbe660dbbc88?w=600&q=80" 
              alt="Sterile Laboratory Medicine Sourcing" 
              className="card-premium about-img-styled" 
            />
          </div>
        </div>

        <div className="values-grid mt-16">
          <div className="value-card card-premium">
            <div className="val-icon"><Award size={24} /></div>
            <h3>Quality Assured</h3>
            <p>All formulations are tested and vetted from approved manufacturers following absolute clinical standards.</p>
          </div>

          <div className="value-card card-premium">
            <div className="val-icon"><Globe size={24} /></div>
            <h3>Global Delivery</h3>
            <p>Complete documentation and tracked global shipping handling for over 50 countries worldwide.</p>
          </div>

          <div className="value-card card-premium">
            <div className="val-icon"><HeartHandshake size={24} /></div>
            <h3>Patient Support First</h3>
            <p>Direct WhatsApp/email coordination desks that respond within 2 hours to confirm packaging rates.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
