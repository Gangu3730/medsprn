import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShieldCheck, Phone, CheckCircle2, MapPin, Mail, CreditCard } from 'lucide-react';
import './Checkout.css';

const Checkout = () => {
  const { cart, cartSubtotal, cartCount, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    zip: '',
    prescriptionNote: 'Not Uploaded - Will share on WhatsApp',
    paymentMethod: 'coordination'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    // clearCart(); // clear after completion
  };

  const handleWhatsappCheckout = () => {
    const itemsList = cart.map(item => `- ${item.name} (Qty: ${item.quantity})`).join('\n');
    const totalAmount = cartSubtotal.toFixed(2);
    const addressBlock = `${formData.address}, ${formData.city}, ${formData.country} (ZIP: ${formData.zip})`;
    
    const message = encodeURIComponent(
      `Hi Ameridrugs export support, I am placing a sourcing order!\n\n` +
      `*Client Details:*\n- Name: ${formData.firstName} ${formData.lastName}\n- Email: ${formData.email}\n- Phone: ${formData.phone}\n\n` +
      `*Shipping Address:*\n${addressBlock}\n\n` +
      `*Items Requested:*\n${itemsList}\n\n` +
      `*Estimated Subtotal:* $${totalAmount}\n\n` +
      `Please coordinate shipping and payments. Thank you!`
    );
    window.open(`https://wa.me/917573828688?text=${message}`, '_blank');
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="container empty-checkout">
        <div className="card-premium checkout-empty-card">
          <h2>No Sourcing Items</h2>
          <p>Please add medications to your cart before proceeding to checkout.</p>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="container checkout-success-container">
        <div className="card-premium success-card">
          <CheckCircle2 size={64} className="success-icon" />
          <h1>Sourcing Order Request Submitted!</h1>
          <p>Your order details have been securely logged. Our compliance coordination desk will contact you via email/phone within 2 hours to confirm shipping dispatch rates.</p>
          
          <div className="next-steps-box">
            <h3>⚡ Expedite Dispatch Coordination</h3>
            <p>Connect directly with our desk on WhatsApp with your Order ID for instant approval and tracking scheduling.</p>
            <button className="btn-modern btn-modern-green" onClick={handleWhatsappCheckout}>
              <Phone size={18} /> Coordinate Dispatch on WhatsApp
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page-wrapper">
      <div className="container">
        <h1 className="checkout-title">Secure Sourcing Checkout</h1>
        <p className="checkout-subtitle">Fill in your delivery address. Our desk coordinates shipping rates based on final package weight and destination clearance regulations.</p>

        <div className="checkout-grid">
          {/* Checkout Form */}
          <form className="checkout-form card-premium" onSubmit={handleSubmit}>
            <h2>1. Delivery Address & Contact</h2>
            <div className="form-grid">
              <div className="form-group">
                <label>First Name</label>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="John" required />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Doe" required />
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required />
              </div>
              <div className="form-group">
                <label>Phone / WhatsApp Number</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" required />
              </div>
            </div>

            <div className="form-group">
              <label>Street Address</label>
              <input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="House number and street name" required />
            </div>

            <div className="form-grid-3">
              <div className="form-group">
                <label>Town / City</label>
                <input type="text" name="city" value={formData.city} onChange={handleChange} placeholder="City" required />
              </div>
              <div className="form-group">
                <label>Country</label>
                <input type="text" name="country" value={formData.country} onChange={handleChange} placeholder="United States" required />
              </div>
              <div className="form-group">
                <label>ZIP / Postal Code</label>
                <input type="text" name="zip" value={formData.zip} onChange={handleChange} placeholder="ZIP Code" required />
              </div>
            </div>

            <h2 className="mt-8">2. Sourcing Verification & Payments</h2>
            <div className="payment-options-block">
              <div className="payment-option card-premium active">
                <input type="radio" checked readOnly name="paymentMethod" value="coordination" />
                <div className="payment-desc">
                  <h3>Secure Sourcing Coordination (Bank/USDT/Cards)</h3>
                  <p>Our desk verifies customs regulations for your destination and coordinates secure payment options (direct wire transfer, credit cards, or crypto USDT) over WhatsApp/email to ensure the smoothest customs clearance.</p>
                </div>
              </div>
            </div>

            <div className="checkout-submit-block mt-8">
              <button type="submit" className="btn-modern btn-modern-navy btn-block">
                Place Sourcing Request
              </button>
              
              <button 
                type="button" 
                className="btn-modern btn-modern-green btn-block mt-3"
                onClick={handleWhatsappCheckout}
              >
                <Phone size={18} /> Instant Sourcing via WhatsApp
              </button>
            </div>
          </form>

          {/* Cart Summary */}
          <div className="checkout-summary-col">
            <div className="card-premium checkout-summary-card">
              <h3>Order Summary ({cartCount})</h3>
              
              <div className="summary-items-scroll">
                {cart.map((item) => {
                  const rawPrice = item.prices?.price || item.price || 0;
                  const displayPrice = (parseFloat(rawPrice) / 100).toFixed(2);
                  const currencySymbol = item.prices?.currency_symbol || '$';

                  return (
                    <div key={item.id} className="summary-item-row">
                      <div>
                        <h4>{item.name}</h4>
                        <span>Qty: {item.quantity} · {currencySymbol}{displayPrice}</span>
                      </div>
                      <span className="summary-item-val">{currencySymbol}{(displayPrice * item.quantity).toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>

              <div className="summary-totals-box">
                <div className="summary-total-row">
                  <span>Subtotal</span>
                  <span>${cartSubtotal.toFixed(2)}</span>
                </div>
                <div className="summary-total-row">
                  <span>Shipping Coordination</span>
                  <span className="free-badge">TBD</span>
                </div>
                <div className="summary-total-row main-total">
                  <span>Subtotal (Excl. Shipping)</span>
                  <span>${cartSubtotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="summary-security-badge">
                <ShieldCheck size={20} />
                <span>100% Genuine WHO-GMP Formulations Guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
