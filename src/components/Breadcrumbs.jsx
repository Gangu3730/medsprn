import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './Breadcrumbs.css';

const Breadcrumbs = ({ customPaths }) => {
  const { pathname } = useLocation();

  // On the homepage, do not render breadcrumbs
  if (pathname === '/') return null;

  const pathnames = pathname.split('/').filter((x) => x);

  // Manual mappings for specific page path names to maintain clean typography
  const labelMap = {
    shop: 'Shop All Medicines',
    about: 'About Us',
    contact: 'Contact',
    cart: 'Cart',
    checkout: 'Checkout',
    blog: 'Blog & Articles',
    category: 'Category',
    product: 'Product Detail'
  };

  return (
    <nav aria-label="breadcrumb" className="breadcrumbs-nav">
      <div className="container">
        <div className="breadcrumbs-container">
          <Link to="/" className="breadcrumb-home-link">Home</Link>
          {pathnames.map((value, index) => {
            const to = `/${pathnames.slice(0, index + 1).join('/')}`;
            const isLast = index === pathnames.length - 1;
            
            // Allow override via customPaths, check labelMap, or convert slug to capitalized sentence
            let label = customPaths?.[value] || labelMap[value] || value;
            
            if (!customPaths?.[value] && !labelMap[value]) {
              label = value
                .split('-')
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ');
            }

            return (
              <React.Fragment key={to}>
                <ChevronRight size={12} className="breadcrumb-separator-icon" />
                {isLast ? (
                  <span className="breadcrumb-active-label" aria-current="page">
                    {label}
                  </span>
                ) : (
                  <Link to={to} className="breadcrumb-nav-link">
                    {label}
                  </Link>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Breadcrumbs;
