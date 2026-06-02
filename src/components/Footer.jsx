import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import '../styles/pharma-layout.css';

const Footer = () => {
  return (
    <footer className="pharma-layout-footer">
      <div className="pharma-layout-container">
        <div className="pharma-layout-footer-grid">
          {/* Column 1: Logo & Description */}
          <div className="pharma-layout-footer-logo-col">
            <img 
              src="https://ameridrugs.com/wp-content/uploads/al_opt_content/IMAGE/ameridrugs.com/wp-content/uploads/2025/01/2-e1737136769216.png.webp?bv_host=ameridrugs.com&bv-resized-infos=bv_resized_mobile%3A480%2A241%3Bbv_resized_ipad%3A820%2A413%3Bbv_resized_desktop%3A1133%2A570" 
              alt="Ameridrugs Logo" 
              className="pharma-layout-footer-logo" 
            />
            <p className="pharma-layout-footer-desc">
              Ameridrugs is a premier pharmaceutical sourcing agent. We facilitate access to high-quality healthcare and medication options from certified WHO-GMP manufacturers with absolute logistics transparency.
            </p>
          </div>

          {/* Column 2: Shop */}
          <div>
            <h4 className="pharma-layout-footer-heading">Shop</h4>
            <ul className="pharma-layout-footer-links">
              <li><Link to="/shop" className="pharma-layout-footer-link">All Products</Link></li>
              <li><Link to="/shop?category=skincare" className="pharma-layout-footer-link">Skincare</Link></li>
              <li><Link to="/shop?category=ed-mens-health" className="pharma-layout-footer-link">ED & Men's Health</Link></li>
              <li><Link to="/shop?category=pain-relief" className="pharma-layout-footer-link">Pain Relief</Link></li>
              <li><Link to="/shop?category=antibiotics" className="pharma-layout-footer-link">Antibiotics</Link></li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="pharma-layout-footer-heading">Company</h4>
            <ul className="pharma-layout-footer-links">
              <li><Link to="/about" className="pharma-layout-footer-link">About Us</Link></li>
              <li><Link to="/blog" className="pharma-layout-footer-link">Latest News</Link></li>
              <li><Link to="/contact" className="pharma-layout-footer-link">Careers</Link></li>
              <li><Link to="/about" className="pharma-layout-footer-link">Sourcing Standards</Link></li>
            </ul>
          </div>

          {/* Column 4: Support */}
          <div>
            <h4 className="pharma-layout-footer-heading">Support</h4>
            <ul className="pharma-layout-footer-links">
              <li><Link to="/contact" className="pharma-layout-footer-link">Contact Desk</Link></li>
              <li><Link to="/about" className="pharma-layout-footer-link">FAQ Guide</Link></li>
              <li><Link to="/contact" className="pharma-layout-footer-link">Order Assistance</Link></li>
              <li><Link to="/about" className="pharma-layout-footer-link">Customs Clearance</Link></li>
            </ul>
          </div>

          {/* Column 5: Review block & payment badges */}
          <div className="pharma-layout-footer-rating-col">
            <h4 className="pharma-layout-footer-heading">Trust & Reviews</h4>
            <div className="pharma-layout-rating-card">
              <div className="pharma-layout-rating-card-title">Customer Satisfaction</div>
              <div style={{ display: 'flex', gap: '0.2rem', color: '#10B981', marginBottom: '0.25rem' }}>
                <Star size={14} fill="#10B981" stroke="#10B981" />
                <Star size={14} fill="#10B981" stroke="#10B981" />
                <Star size={14} fill="#10B981" stroke="#10B981" />
                <Star size={14} fill="#10B981" stroke="#10B981" />
                <Star size={14} fill="#10B981" stroke="#10B981" />
              </div>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)' }}>
                <strong>4.9/5.0</strong> based on 1,200+ global orders
              </span>
            </div>
            
            <div className="pharma-layout-trust-badges">
              {/* Payment / security trust badge place holders */}
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', display: 'block', width: '100%' }}>Accepted Sourcing Payment Modes:</span>
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" 
                alt="Visa" 
                className="pharma-layout-badge-img" 
              />
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" 
                alt="Mastercard" 
                className="pharma-layout-badge-img" 
              />
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_Pay_logo.svg" 
                alt="Apple Pay" 
                className="pharma-layout-badge-img" 
              />
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" 
                alt="PayPal" 
                className="pharma-layout-badge-img" 
              />
            </div>
          </div>
        </div>

        <p style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.4)', lineHeight: '1.5', margin: '2rem 0 1rem 0', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem' }}>
          <strong>Medical Disclaimer:</strong> Information listed across this website is for general sourcing purposes only and does not constitute professional medical advice, diagnosis or treatment. Always consult a licensed healthcare practitioner before initiating any medication or treatment regimens. All shipments are subject to local customs verification.
        </p>

        <div className="pharma-layout-footer-bottom">
          <span className="pharma-layout-copyright">
            © 2026 Ameridrugs Sourcing Desk. All rights reserved.
          </span>
          <span style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.4)' }}>
            Regulatory Compliant Export Sourcing
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
