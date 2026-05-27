import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Phone, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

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
    <div className="card-premium product-card">
      <Link to={`/product/${product.id}`} className="product-card-link">
        <div className="product-image-container">
          {isOnSale && <span className="discount-badge">Save Choice</span>}
          <img 
            src={imgUrl} 
            alt={product.name} 
            className="product-image" 
            loading="lazy" 
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80';
            }}
          />
        </div>
      </Link>

      <div className="product-card-body">
        <span className="product-category">{categoryName}</span>
        <Link to={`/product/${product.id}`}>
          <h3 className="product-title" title={product.name}>{product.name}</h3>
        </Link>

        <div className="product-rating">
          <Star size={13} className="star-icon filled" />
          <Star size={13} className="star-icon filled" />
          <Star size={13} className="star-icon filled" />
          <Star size={13} className="star-icon filled" />
          <Star size={13} className="star-icon filled" />
          <span className="rating-text">5.0</span>
        </div>

        <div className="product-price-wrapper">
          <div className="price-box">
            <span className="sale-price">{currencySymbol}{displayPrice}</span>
            {isOnSale && <span className="reg-price">{currencySymbol}{displayRegPrice}</span>}
          </div>
          <span className="unit-text">per pack</span>
        </div>

        <div className="product-card-actions">
          <button 
            className="btn-add-cart" 
            onClick={() => addToCart(product, 1)}
            aria-label="Add to Cart"
          >
            <ShoppingCart size={15} /> <span>Add to Cart</span>
          </button>
          
          <a 
            href={`https://wa.me/917573828688?text=${whatsappMessage}`}
            className="btn-whatsapp-card"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire on WhatsApp"
          >
            <Phone size={15} /> <span>Enquire</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
