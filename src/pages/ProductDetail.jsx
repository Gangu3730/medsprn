import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Phone, Star, ShieldAlert, Award, FileText, RefreshCw, ChevronRight } from 'lucide-react';
import { fetchProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  // Premium e-commerce database fallback detail matching boxy aesthetics
  const fallbackProduct = {
    id: id,
    name: "Calcipotriol Betamethasone Ointment",
    description: "This combines a Vitamin D analogue (Calcipotriol) and a strong corticosteroid (Betamethasone) for targeted topical application. Formulated strictly for adult skincare regimens under qualified medical supervision.",
    short_description: "Premium combination topical ointment for adult skin conditions. Sourced from WHO-GMP compliant manufacturers in India.",
    prices: { price: "260000", regular_price: "620000", currency_symbol: "₹" },
    on_sale: true,
    categories: [{ name: "Skincare" }],
    images: [{ src: "https://eccomerce.keshav-enterprises.co.in/wp-content/uploads/2026/05/115.1.webp" }]
  };

  const activeProduct = product || fallbackProduct;

  const rawPrice = activeProduct.prices?.price || activeProduct.price || 0;
  const regularPrice = activeProduct.prices?.regular_price || activeProduct.regular_price || 0;
  const displayPrice = (parseFloat(rawPrice) / 100).toFixed(2);
  const displayRegPrice = (parseFloat(regularPrice) / 100).toFixed(2);
  const isOnSale = activeProduct.on_sale || parseFloat(rawPrice) < parseFloat(regularPrice);
  const currencySymbol = activeProduct.prices?.currency_symbol || '$';
  
  const imgUrl = activeProduct.images?.[0]?.src || 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&q=80';
  const categoryName = activeProduct.categories?.[0]?.name || 'Medicine';

  const handleQtyChange = (type) => {
    if (type === 'inc') setQuantity(q => q + 1);
    if (type === 'dec' && quantity > 1) setQuantity(q => q - 1);
  };

  const whatsappMessage = encodeURIComponent(`Hi Ameridrugs coordination support, I am interested in placing an order/inquiring about: \n- Product: ${activeProduct.name}\n- Quantity needed: ${quantity}\n- Delivery Country: please advise.`);

  if (loading) {
    return (
      <div className="container product-detail-loading">
        <div className="skeleton skeleton-img detail-sk-img"></div>
        <div className="detail-sk-content">
          <div className="skeleton sk-title"></div>
          <div className="skeleton sk-line"></div>
          <div className="skeleton sk-line"></div>
          <div className="skeleton sk-btn"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail-wrapper">
      <div className="container product-detail-container">
        {/* Gallery Pane */}
        <div className="product-gallery-pane">
          <div className="main-image-box card-premium">
            <img 
              src={imgUrl} 
              alt={activeProduct.name} 
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&q=80';
              }}
            />
          </div>
          <div className="gallery-thumbnails">
            <div className="thumb-item active card-premium">
              <img 
                src={imgUrl} 
                alt="Thumbnail 1" 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=100&q=80';
                }}
              />
            </div>
            <div className="thumb-item card-premium">
              <img 
                src="https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=100&q=80" 
                alt="Generic capsule thumbnail" 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=100&q=80';
                }}
              />
            </div>
          </div>
        </div>

        {/* Product Details Pane */}
        <div className="product-info-pane">
          <span className="product-detail-cat">{categoryName}</span>
          <h1 className="product-detail-title">{activeProduct.name}</h1>
          
          <div className="product-detail-rating">
            <div className="stars">
              <Star size={15} className="star-icon filled" />
              <Star size={15} className="star-icon filled" />
              <Star size={15} className="star-icon filled" />
              <Star size={15} className="star-icon filled" />
              <Star size={15} className="star-icon filled" />
            </div>
            <span className="rating-summary">5.0 (24 global reviews)</span>
          </div>

          <div className="product-detail-price-box">
            <span className="detail-sale-price">{currencySymbol}{displayPrice}</span>
            {isOnSale && <span className="detail-reg-price">{currencySymbol}{displayRegPrice}</span>}
            <span className="detail-unit-badge">WHO-GMP Sourced</span>
          </div>

          <div className="product-short-desc">
            <p>{activeProduct.short_description || activeProduct.description?.replace(/<[^>]*>/g, '').slice(0, 200) + '...'}</p>
          </div>

          {/* Compliance Safe Note */}
          <div className="compliance-banner-detail">
            <ShieldAlert size={18} className="icon-orange" />
            <div>
              <strong>Compliance Notice</strong>
              <p>Prescription may be required depending on your local regulations. Please consult a licensed healthcare professional before using any medication.</p>
            </div>
          </div>

          {/* Actions */}
          <div className="detail-actions-block">
            <div className="qty-selector-wrapper">
              <button onClick={() => handleQtyChange('dec')}>-</button>
              <span>{quantity}</span>
              <button onClick={() => handleQtyChange('inc')}>+</button>
            </div>

            <button 
              className="btn-modern btn-modern-navy btn-detail-add"
              onClick={() => addToCart(activeProduct, quantity)}
            >
              <ShoppingCart size={16} /> Add to Cart
            </button>

            <a 
              href={`https://wa.me/917573828688?text=${whatsappMessage}`}
              className="btn-modern btn-modern-green btn-detail-wa"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Phone size={16} /> WhatsApp Enquiry
            </a>
          </div>

          {/* Trust assurances */}
          <div className="detail-assurances-grid">
            <div className="assurance-box card-premium">
              <Award size={18} />
              <span>100% Genuine</span>
            </div>
            <div className="assurance-box card-premium">
              <FileText size={18} />
              <span>Discreet Packing</span>
            </div>
            <div className="assurance-box card-premium">
              <RefreshCw size={18} />
              <span>Tracked Delivery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <section className="product-tabs-section">
        <div className="container">
          <div className="tabs-nav card-premium">
            <button className={activeTab === 'description' ? 'active' : ''} onClick={() => setActiveTab('description')}>Description</button>
            <button className={activeTab === 'usage' ? 'active' : ''} onClick={() => setActiveTab('usage')}>Usage Guidelines</button>
            <button className={activeTab === 'safety' ? 'active' : ''} onClick={() => setActiveTab('safety')}>Safety Information</button>
            <button className={activeTab === 'shipping' ? 'active' : ''} onClick={() => setActiveTab('shipping')}>Shipping Policy</button>
          </div>

          <div className="tab-content card-premium">
            {activeTab === 'description' && (
              <div className="tab-pane" dangerouslySetInnerHTML={{ __html: activeProduct.description || activeProduct.short_description }}></div>
            )}
            {activeTab === 'usage' && (
              <div className="tab-pane">
                <h3>General Administration Guidance</h3>
                <p>Usage must be determined exclusively by a qualified healthcare prescriber. Apply or ingest only the exact dosage recommended by your practitioner.</p>
                <ul>
                  <li>Keep application area dry and clean before administration of topical ointments/gels.</li>
                  <li>Do not combine with other strong treatments on the same site unless approved by a physician.</li>
                  <li>Always wash hands immediately after application.</li>
                </ul>
              </div>
            )}
            {activeTab === 'safety' && (
              <div className="tab-pane safety-tab">
                <h3>Critical Patient Safety Information</h3>
                <p><strong>Warning:</strong> Refrain from self-diagnosing or self-medicating. Avoid purchasing therapeutic formulas without a valid clinical recommendation.</p>
                <p>If you experience signs of severe skin allergic reactions (such as severe swelling, redness, difficulty breathing), immediately stop usage and contact emergency medical help.</p>
                <p>Keep completely out of reach of children. Store safely away from direct sunlight in a dry place under 25°C.</p>
              </div>
            )}
            {activeTab === 'shipping' && (
              <div className="tab-pane">
                <h3>Global Delivery Support Timelines</h3>
                <p>All items are shipped via tracked international air courier networks. Plain double-layer secure envelopes are utilized to assure recipient privacy.</p>
                <ul>
                  <li><strong>United States:</strong> 7 to 14 business days (Fully tracked).</li>
                  <li><strong>United Kingdom:</strong> 5 to 10 business days (Tracked courier).</li>
                  <li><strong>Australia / Canada:</strong> 10 to 14 business days.</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
