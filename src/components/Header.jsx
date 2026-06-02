import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, Menu, X, Phone, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import '../styles/pharma-layout.css';
import './Header.css';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const { cartCount } = useCart();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className={`pharma-layout-header-container-wrapper ${isSticky ? 'pharma-layout-header-sticky' : ''}`}>
      {/* Top Slim Announcement Bar */}
      <div className="pharma-layout-announcement-bar">
        <div className="pharma-layout-container">
          ⚡ Free Global Delivery on Bulk Sourcing Orders · Sourced from WHO-GMP Licensed Exporters · Support: +91 75738 28688
        </div>
      </div>

      <header className="header">
        <div className="container header-container">
          <Link to="/" className="logo-link" onClick={closeMobileMenu}>
            <img 
              src="https://ameridrugs.com/wp-content/uploads/al_opt_content/IMAGE/ameridrugs.com/wp-content/uploads/2025/01/2-e1737136769216.png.webp?bv_host=ameridrugs.com&bv-resized-infos=bv_resized_mobile%3A480%2A241%3Bbv_resized_ipad%3A820%2A413%3Bbv_resized_desktop%3A1133%2A570" 
              alt="Ameridrugs Logo" 
              className="logo" 
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="main-nav">
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">Shop</Link></li>
              
              {/* Category Mega Menu Trigger */}
              <li className="has-mega-menu">
                <span className="mega-menu-trigger">
                  Categories <ChevronDown size={14} className="chevron-nav" />
                </span>
                <div className="mega-menu-panel card-premium">
                  <div className="mega-menu-grid">
                    <div className="mega-col">
                      <h4>Skincare & Retinoids</h4>
                      <p>Clinical tretinoins, gel formulations, and protective skin creams.</p>
                      <Link to="/shop?category=skincare" className="mega-link">Browse Skincare →</Link>
                    </div>
                    <div className="mega-col">
                      <h4>Erectile Dysfunction</h4>
                      <p>Advanced therapeutic options, combined dosage support packs.</p>
                      <Link to="/shop?category=ed-mens-health" className="mega-link">Browse ED Care →</Link>
                    </div>
                    <div className="mega-col">
                      <h4>Diabetes Care</h4>
                      <p>Standard glucose regulators and essential regulatory therapies.</p>
                      <Link to="/shop?category=diabetes" className="mega-link">Browse Diabetes →</Link>
                    </div>
                    <div className="mega-col">
                      <h4>Oncology / Cancer</h4>
                      <p>Advanced supporting oncology formulas from certified manufacturers.</p>
                      <Link to="/shop?category=cancer-care" className="mega-link">Browse Oncology →</Link>
                    </div>
                    <div className="mega-col">
                      <h4>Anti-Parasitics</h4>
                      <p>Broad spectrum anti-parasitic formulations and infection control.</p>
                      <Link to="/shop?category=anti-parasitic" className="mega-link">Browse Anti-Parasitics →</Link>
                    </div>
                    <div className="mega-col">
                      <h4>Testosterone Therapy</h4>
                      <p>Clinical hormone replacements and sterile laboratory aids.</p>
                      <Link to="/shop?category=testosterone" className="mega-link">Browse Testosterone →</Link>
                    </div>
                  </div>
                </div>
              </li>

              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </nav>

          {/* Actions */}
          <div className="header-actions">
            <button className="icon-btn search-trigger" aria-label="Search">
              <Search size={21} />
            </button>
            
            <Link to="/cart" className="icon-btn cart-btn" aria-label="Cart">
              <ShoppingCart size={21} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>

            <a 
              href="https://wa.me/917573828688" 
              className="btn-whatsapp" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Phone size={16} /> <span>WhatsApp Order</span>
            </a>

            {/* Toggle Hamburger */}
            <button 
              className="icon-btn mobile-menu-btn" 
              onClick={toggleMobileMenu}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
          <nav className="mobile-nav">
            <ul>
              <li><Link to="/" onClick={closeMobileMenu}>Home</Link></li>
              <li><Link to="/shop" onClick={closeMobileMenu}>Shop All Medicines</Link></li>
              <li><Link to="/shop?category=skincare" onClick={closeMobileMenu}>Skincare Products</Link></li>
              <li><Link to="/shop?category=ed-mens-health" onClick={closeMobileMenu}>ED Care</Link></li>
              <li><Link to="/about" onClick={closeMobileMenu}>About Us</Link></li>
              <li><Link to="/blog" onClick={closeMobileMenu}>Health Blog</Link></li>
              <li><Link to="/contact" onClick={closeMobileMenu}>Contact Support</Link></li>
            </ul>
            <div className="mobile-drawer-footer">
              <a 
                href="https://wa.me/917573828688" 
                className="btn-whatsapp-drawer" 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={closeMobileMenu}
              >
                <Phone size={18} /> Chat on WhatsApp
              </a>
              <p className="compliance-tag">Prescription may be required for regulated medicines.</p>
            </div>
          </nav>
        </div>
      </header>
    </div>
  );
};

export default Header;
