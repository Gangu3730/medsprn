import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Phone, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import '../styles/pharma-layout.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  // Format WooCommerce Price structure
  const rawPrice = product.prices?.price || product.price || 0;
  const regularPrice = product.prices?.regular_price || product.regular_price || 0;
  
  const displayPrice = (parseFloat(rawPrice) / 100).toFixed(2);
  const displayRegPrice = (parseFloat(regularPrice) / 100).toFixed(2);
  const isOnSale = product.on_sale || parseFloat(rawPrice) < parseFloat(regularPrice);

  const currencySymbol = product.prices?.currency_symbol || '$';
  const imgUrl = product.images?.[0]?.src || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80';
  const categoryName = product.categories?.[0]?.name || 'Medicine';

  const whatsappMessage = encodeURIComponent(`Hi Ameridrugs support, I am interested in inquiring about "${product.name}". Please let me know its availability and shipping process.`);

  return (
    <div className="pharma-layout-product-card">
      <Link to={`/product/${product.id}`} className="pharma-layout-product-card-link">
        <div className="pharma-layout-image-container">
          {isOnSale && <span className="pharma-layout-discount-badge">Save Choice</span>}
          <img 
            src={imgUrl} 
            alt={product.name} 
            className="pharma-layout-product-image" 
            loading="lazy" 
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80';
            }}
          />
        </div>
      </Link>

      <div className="pharma-layout-product-body">
        <span className="pharma-layout-product-category">{categoryName}</span>
        <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
          <h3 className="pharma-layout-product-title" title={product.name}>{product.name}</h3>
        </Link>

        <div className="pharma-layout-rating-wrapper">
          <div style={{ display: 'flex', color: '#F59E0B' }}>
            <Star size={11} fill="#F59E0B" stroke="#F59E0B" />
            <Star size={11} fill="#F59E0B" stroke="#F59E0B" />
            <Star size={11} fill="#F59E0B" stroke="#F59E0B" />
            <Star size={11} fill="#F59E0B" stroke="#F59E0B" />
            <Star size={11} fill="#F59E0B" stroke="#F59E0B" />
          </div>
          <span className="pharma-layout-rating-text">5.0</span>
        </div>

        <div className="pharma-layout-price-container">
          <span className="pharma-layout-sale-price">{currencySymbol}{displayPrice}</span>
          {isOnSale && <span className="pharma-layout-regular-price">{currencySymbol}{displayRegPrice}</span>}
          <span className="pharma-layout-price-unit">per pack</span>
        </div>

        <div className="pharma-layout-card-actions">
          <button 
            className="pharma-layout-btn-add-cart-compact" 
            onClick={() => addToCart(product, 1)}
            aria-label="Add to Cart"
          >
            <ShoppingCart size={13} /> <span>Add to Cart</span>
          </button>
          
          <a 
            href={`https://wa.me/917573828688?text=${whatsappMessage}`}
            className="pharma-layout-btn-enquire-whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire on WhatsApp"
          >
            <Phone size={13} /> <span>Enquire</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
