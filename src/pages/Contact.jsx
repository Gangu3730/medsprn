import React from 'react';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page-wrapper">
      <div className="contact-banner gradient-bg">
        <div className="container">
          <span className="badge-verified"><ShieldCheck size={16} /> 24/7 Dispatch Coordination Desk</span>
          <h1>Contact Ameridrugs Sourcing</h1>
          <p>Get in touch with our team for bulk enquiries, medicine tracking support, or regulatory clearances.</p>
        </div>
      </div>

      <div className="container section-padding">
        <div className="grid-2">
          {/* Sourcing desk addresses */}
          <div className="contact-info-block">
            <h2>Our Offices & Channels</h2>
            <p className="contact-intro-desc">
              All international shipments are dispatched and tracked from our verified logistics headquarters in Gujarat, India.
            </p>

            <div className="contact-cards-stack">
              <div className="contact-info-card card-premium">
                <MapPin size={24} className="icon-blue" />
                <div>
                  <h3>Registered Location</h3>
                  <p>22, Kuber Nadar Soc, Simada Gam, Surat - 395006, Gujarat, India</p>
                </div>
              </div>

              <div className="contact-info-card card-premium">
                <Phone size={24} className="icon-green" />
                <div>
                  <h3>WhatsApp Hotline Support</h3>
                  <p>+91 75738 28688</p>
                  <span>Mon-Sun · 24 Hours Availability</span>
                </div>
              </div>

              <div className="contact-info-card card-premium">
                <Mail size={24} className="icon-blue" />
                <div>
                  <h3>Official Corporate Email</h3>
                  <p>sales@ameridrugs.com</p>
                  <span>Inquiries processed in under 2 hours</span>
                </div>
              </div>
            </div>
          </div>

          {/* Secure Sourcing form */}
          <div className="contact-form-block card-premium">
            <div className="contact-form-top-img">
              <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&q=80" alt="Support representative at clean clinic desk" />
            </div>
            
            <div className="contact-form-body-padding">
              <h3>Start a Sourcing Request</h3>
              
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" placeholder="John Doe" required />
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" placeholder="john@example.com" required />
                  </div>
                  <div className="form-group">
                    <label>Phone / WhatsApp</label>
                    <input type="tel" placeholder="+1 (555) 000-0000" required />
                  </div>
                </div>

                <div className="form-group">
                  <label>MedicineS Sourced Requested</label>
                  <input type="text" placeholder="e.g. Tretinoin Gel 0.05%" required />
                </div>

                <div className="form-group">
                  <label>Message / Sourcing Instructions</label>
                  <textarea rows="4" placeholder="Describe packaging details, quantity limits, or tracking needs..."></textarea>
                </div>

                <button type="submit" className="btn-modern btn-modern-navy btn-block">
                  Send Sourcing Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
