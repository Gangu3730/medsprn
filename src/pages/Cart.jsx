import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Phone, Trash2, ArrowRight, ShieldCheck } from 'lucide-react';
import './Cart.css';

const Cart = () => {
  const { cart, cartSubtotal, cartCount, updateQty, removeFromCart } = useCart();

  const handleWhatsappCheckout = () => {
    const itemsList = cart.map(item => `- ${item.name} (Qty: ${item.quantity})`).join('\n');
    const totalAmount = cartSubtotal.toFixed(2);
    const message = encodeURIComponent(
      `Hi Ameridrugs export coordination desk, I am placing an inquiry sourcing order!\n\n` +
      `*Items requested:*\n${itemsList}\n\n` +
      `*Estimated Subtotal:* $${totalAmount}\n\n` +
      `Please coordinate shipping dispatch timelines and secure payment options. Thank you!`
    );
    window.open(`https://wa.me/917573828688?text=${message}`, '_blank');
  };

  if (cart.length === 0) {
    return (
      <div className="container cart-empty-container">
        <div className="card-premium empty-cart-card">
          <ShoppingCart size={48} className="empty-cart-icon" />
          <h2>Your Cart is Empty</h2>
          <p>Please browse our medicine catalog to select your required healthcare treatments.</p>
          <Link to="/shop" className="btn-modern btn-modern-navy">
            Browse Sourcing Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page-wrapper">
      <div className="container">
        <h1 className="cart-title">Your Sourcing Cart</h1>
        <p className="cart-subtitle">Review items and quantities. Our global supply coordination desk verifies all shipping options manually.</p>

        <div className="cart-grid-layout">
          {/* Items List */}
          <div className="cart-items-column">
            {cart.map((item) => {
              const rawPrice = item.prices?.price || item.price || 0;
              const displayPrice = (parseFloat(rawPrice) / 100).toFixed(2);
              const currencySymbol = item.prices?.currency_symbol || '$';
              const imgUrl = item.images?.[0]?.src || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=150&q=80';

              return (
                <div key={item.id} className="cart-item-row card-premium">
                  <div className="cart-item-img">
                    <img src={imgUrl} alt={item.name} />
                  </div>
                  
                  <div className="cart-item-info">
                    <span className="cart-item-cat">{item.categories?.[0]?.name || 'Medicine'}</span>
                    <h3>{item.name}</h3>
                    <p className="cart-item-unit-price">{currencySymbol}{displayPrice} per pack</p>
                  </div>

                  <div className="cart-item-qty-actions">
                    <div className="qty-picker">
                      <button onClick={() => updateQty(item.id, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQty(item.id, item.quantity + 1)}>+</button>
                    </div>
                    
                    <button 
                      className="btn-trash-item"
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="cart-item-subtotal">
                    <span>{currencySymbol}{(displayPrice * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Checkout Invoice Totals */}
          <div className="cart-totals-column">
            <div className="card-premium totals-card">
              <h3>Order Summary</h3>
              
              <div className="totals-row">
                <span>Items Count</span>
                <span>{cartCount} packs</span>
              </div>
              <div className="totals-row">
                <span>Estimated Subtotal</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="totals-row">
                <span>Customs Courier</span>
                <span className="coordination-badge">Calculated Later</span>
              </div>
              
              <div className="totals-row main-total-row">
                <span>Total (Excl. Shipping)</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>

              <div className="totals-compliance-badge">
                <ShieldCheck size={18} />
                <span>WHO-GMP Sourced Products Guaranteed</span>
              </div>

              <div className="totals-actions-group">
                <Link to="/checkout" className="btn-modern btn-modern-navy btn-block">
                  Secure Checkout <ArrowRight size={16} />
                </Link>
                
                <button 
                  className="btn-modern btn-modern-green btn-block"
                  onClick={handleWhatsappCheckout}
                >
                  <Phone size={16} /> Instant WhatsApp Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
