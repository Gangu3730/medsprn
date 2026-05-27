import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <img 
              src="https://ameridrugs.com/wp-content/uploads/al_opt_content/IMAGE/ameridrugs.com/wp-content/uploads/2025/01/2-e1737136769216.png.webp?bv_host=ameridrugs.com&bv-resized-infos=bv_resized_mobile%3A480%2A241%3Bbv_resized_ipad%3A820%2A413%3Bbv_resized_desktop%3A1133%2A570" 
              alt="Ameridrugs Logo" 
              className="footer-logo" 
            />
            <p className="footer-desc">
              Trusted pharmaceutical sourcing and global export support from India. Sourcing high-quality medications exclusively from WHO-GMP certified facilities with verified secure delivery logistics.
            </p>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading">Healthcare Segments</h4>
            <ul>
              <li><Link to="/shop?category=erectile-dysfunction">Erectile Dysfunction</Link></li>
              <li><Link to="/shop?category=diabetes">Diabetes Medicines</Link></li>
              <li><Link to="/shop?category=anti-parasitic">Anti-Parasitic Medicines</Link></li>
              <li><Link to="/shop?category=cancer-care">Cancer Care</Link></li>
              <li><Link to="/shop?category=skincare">Skin Care & Retinoids</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul>
              <li><Link to="/about">About Sourcing Desk</Link></li>
              <li><Link to="/shop">Shop All Medicines</Link></li>
              <li><Link to="/blog">Health Advice Blog</Link></li>
              <li><Link to="/contact">Contact Support</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-heading">Compliance Policies</h4>
            <ul>
              <li><Link to="/about">Privacy Sourcing Assurances</Link></li>
              <li><Link to="/about">Terms of Global Supply</Link></li>
              <li><Link to="/about">Discreet Shipping Guarantee</Link></li>
              <li><Link to="/about">Quality Certification Disclaimer</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="disclaimer">
            <strong>Medical Compliance Disclaimer:</strong> The product details, therapeutic areas, and guidelines listed across this website are for general sourcing informational purposes only. This website does not provide direct medical advice, clinical diagnosis, or treatment recommendations. Always consult a licensed healthcare practitioner or qualified clinical specialist before purchasing or initiating any pharmaceutical administration. Regulated medicines are subject to verification of destination regulatory guidelines.
          </p>
          <div className="footer-copyright-row">
            <p className="copyright">© 2026 Ameridrugs Sourcing Desk. All Rights Reserved.</p>
            <p className="developer-tag">Designed with Premium Standards</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
