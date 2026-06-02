import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShieldCheck, Award, Star, Globe, Truck, Lock, 
  MessageSquare, Calendar, ArrowRight, Phone, Activity, 
  ChevronDown, ChevronUp, CheckCircle, Clock 
} from 'lucide-react';
import { getProducts, getPosts, getProductCategories } from '../services/api';
import ProductCard from '../components/ProductCard';
import '../styles/pharma-layout.css';

const Home = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [blogPosts, setBlogPosts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingBlogs, setLoadingBlogs] = useState(true);
  const [faqOpen, setFaqOpen] = useState({});

  useEffect(() => {
    const loadData = async () => {
      try {
        const prodData = await getProducts();
        setProducts(prodData || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoadingProducts(false);
      }

      try {
        const catData = await getProductCategories();
        setCategories(catData || []);
      } catch (e) {
        console.error(e);
      }

      try {
        const blogData = await getPosts();
        setBlogPosts(blogData || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoadingBlogs(false);
      }
    };
    loadData();
  }, []);

  const toggleFaq = (index) => {
    setFaqOpen(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const getCategoryProducts = (slugName, limit = 6) => {
    return products.filter(p => 
      p.categories?.some(cat => cat.slug?.toLowerCase() === slugName.toLowerCase())
    ).slice(0, limit);
  };

  const faqs = [
    { q: "Are the medicines genuine and safe?", a: "Yes. All medications are procured from certified Indian pharmaceutical manufacturers meeting WHO-GMP standards. Customers should consult a licensed healthcare professional before administration." },
    { q: "Do I need a prescription to order?", a: "Regulated medicines may require a valid prescription depending on your local regulations. Please check destination laws and share requirements with our WhatsApp support desk." },
    { q: "How long does shipping and delivery take?", a: "Global tracked courier deliveries average 7–14 days for the USA and 5–10 days for the United Kingdom, subject to customs clearance." },
    { q: "Is the packaging discreet for privacy?", a: "Absolutely. All shipments are packed securely in plain, double-walled boxes with no external medication markings to guarantee privacy and safe delivery." },
    { q: "Can I coordinate custom or bulk orders?", a: "Yes, you can contact our sourcing desk directly on WhatsApp. We accommodate wholesale procurement, clinic orders, and custom packaging queries." }
  ];

  // Visual Category Card fallback details (with high-quality clinical images)
  const categoryVisuals = {
    'skincare': {
      img: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&q=80',
      label: 'Dermal Care',
      desc: 'Topical retinoids, clinical tretinoins & skin health creams.'
    },
    'ed-mens-health': {
      img: 'https://images.unsplash.com/photo-1607619056574-7b8f304b3c83?w=400&q=80',
      label: 'Men\'s Health',
      desc: 'Sildenafil, Tadalafil, and combined dosage support packs.'
    },
    'pain-relief': {
      img: 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&q=80',
      label: 'Analgesics',
      desc: 'Tapentadol, Tramadol & clinical anti-inflammatory aids.'
    },
    'antibiotics': {
      img: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&q=80',
      label: 'Antibacterial',
      desc: 'Broad spectrum amoxicillin, azithromycin & infection control.'
    }
  };

  // Split blog posts for the structured layout (1 large left, rest right)
  const featuredPost = blogPosts[0];
  const listPosts = blogPosts.slice(1, 4);

  return (
    <div className="pharma-layout-wrapper">
      
      {/* 2. Hero Section */}
      <section className="pharma-layout-hero">
        <div className="pharma-layout-container pharma-layout-hero-grid">
          {/* Hero Left Side */}
          <div>
            <span className="pharma-layout-hero-badge">
              <ShieldCheck size={12} /> Verified Sourcing Exporter · Est. 2018
            </span>
            <h1 className="pharma-layout-hero-title">
              Trusted Pharmaceutical Sourcing & Logistics
            </h1>
            <p className="pharma-layout-hero-desc">
              Coordinate global wholesale and individual procurement of genuine medicines directly from licensed WHO-GMP certified facilities in India. Tracked delivery, customs handling, and plain packaging.
            </p>
            <div className="pharma-layout-hero-ctas">
              <button 
                onClick={() => navigate('/shop')} 
                className="pharma-layout-btn-primary"
              >
                Shop Products <ArrowRight size={16} />
              </button>
              <a 
                href="https://wa.me/917573828688" 
                className="pharma-layout-btn-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Phone size={16} /> Order on WhatsApp
              </a>
            </div>
          </div>

          {/* Hero Right Side: Category Card Stack */}
          <div className="pharma-layout-hero-stack">
            <div className="pharma-layout-hero-card">
              <div className="pharma-layout-hero-card-icon">
                <Award size={20} />
              </div>
              <div className="pharma-layout-hero-card-content">
                <h4 className="pharma-layout-hero-card-title">WHO-GMP Sourced</h4>
                <span className="pharma-layout-hero-card-label">100% Genuine Certified Manufacturers</span>
              </div>
            </div>
            
            <div className="pharma-layout-hero-card">
              <div className="pharma-layout-hero-card-icon">
                <Truck size={20} />
              </div>
              <div className="pharma-layout-hero-card-content">
                <h4 className="pharma-layout-hero-card-title">Discreet Shipping</h4>
                <span className="pharma-layout-hero-card-label">Double-layer Plain Bubble Packaging</span>
              </div>
            </div>

            <div className="pharma-layout-hero-card">
              <div className="pharma-layout-hero-card-icon">
                <Globe size={20} />
              </div>
              <div className="pharma-layout-hero-card-content">
                <h4 className="pharma-layout-hero-card-title">Global Air Freight</h4>
                <span className="pharma-layout-hero-card-label">USA, UK & Australia Custom Clearances</span>
              </div>
            </div>

            <div className="pharma-layout-hero-card">
              <div className="pharma-layout-hero-card-icon">
                <MessageSquare size={20} />
              </div>
              <div className="pharma-layout-hero-card-content">
                <h4 className="pharma-layout-hero-card-title">WhatsApp Order Desk</h4>
                <span className="pharma-layout-hero-card-label">Real-time Tracking & Sourcing Assistance</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Trust Feature Strip */}
      <section className="pharma-layout-trust-strip">
        <div className="pharma-layout-container pharma-layout-trust-row">
          <div className="pharma-layout-trust-item">
            <div className="pharma-layout-trust-icon"><CheckCircle size={18} /></div>
            <div className="pharma-layout-trust-text">
              <span className="pharma-layout-trust-title">Genuine Medicines</span>
              <span className="pharma-layout-trust-label">WHO-GMP Sourced</span>
            </div>
          </div>
          <div className="pharma-layout-trust-item">
            <div className="pharma-layout-trust-icon"><Lock size={18} /></div>
            <div className="pharma-layout-trust-text">
              <span className="pharma-layout-trust-title">Discreet Packaging</span>
              <span className="pharma-layout-trust-label">Privacy Guaranteed</span>
            </div>
          </div>
          <div className="pharma-layout-trust-item">
            <div className="pharma-layout-trust-icon"><Truck size={18} /></div>
            <div className="pharma-layout-trust-text">
              <span className="pharma-layout-trust-title">Fast Global Delivery</span>
              <span className="pharma-layout-trust-label">Fully Tracked EMS/DHL</span>
            </div>
          </div>
          <div className="pharma-layout-trust-item">
            <div className="pharma-layout-trust-icon"><MessageSquare size={18} /></div>
            <div className="pharma-layout-trust-text">
              <span className="pharma-layout-trust-title">Trusted Support</span>
              <span className="pharma-layout-trust-label">24/7 WhatsApp Chat</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Categories Section */}
      <section className="pharma-layout-section">
        <div className="pharma-layout-container">
          <div className="pharma-layout-section-header">
            <h2 className="pharma-layout-section-title">Shop by Category</h2>
            <button onClick={() => navigate('/shop')} className="pharma-layout-view-all-btn">
              View All <ArrowRight size={14} />
            </button>
          </div>

          <div className="pharma-layout-category-grid">
            {categories.slice(0, 4).map((cat) => {
              const info = categoryVisuals[cat.slug?.toLowerCase()] || {
                img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80',
                label: 'Medications',
                desc: 'Access certified global pharmaceutical formulations.'
              };
              return (
                <div key={cat.id || cat.slug} className="pharma-layout-category-card">
                  <div className="pharma-layout-category-img-container">
                    <img src={info.img} alt={cat.name} />
                    <span className="pharma-layout-discount-badge">{info.label}</span>
                  </div>
                  <div className="pharma-layout-category-body">
                    <h3 className="pharma-layout-category-title">{cat.name}</h3>
                    <p className="pharma-layout-category-metadata">{info.desc}</p>
                    <Link 
                      to={`/shop?category=${cat.slug}`} 
                      className="pharma-layout-category-btn"
                    >
                      Browse Category
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Top Selling Products Section */}
      <section className="pharma-layout-section">
        <div className="pharma-layout-container">
          <div className="pharma-layout-section-header">
            <h2 className="pharma-layout-section-title">Top Selling Products</h2>
            <button onClick={() => navigate('/shop')} className="pharma-layout-view-all-btn">
              View All <ArrowRight size={14} />
            </button>
          </div>

          {loadingProducts ? (
            <div className="pharma-layout-product-grid">
              {[1, 2, 3, 4, 5, 6].map(idx => (
                <div key={idx} className="pharma-layout-skeleton-card">
                  <div className="pharma-layout-skeleton-image"></div>
                  <div className="pharma-layout-skeleton-title"></div>
                  <div className="pharma-layout-skeleton-price"></div>
                  <div className="pharma-layout-skeleton-button"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="pharma-layout-product-grid">
              {products.slice(0, 6).map(prod => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. Dark Stats Banner */}
      <section className="pharma-layout-stats-banner">
        <div className="pharma-layout-container pharma-layout-stats-grid">
          <div className="pharma-layout-stat-item">
            <div className="pharma-layout-stat-number">1200+</div>
            <div className="pharma-layout-stat-desc">Global Customers</div>
          </div>
          <div className="pharma-layout-stat-item">
            <div className="pharma-layout-stat-number">50+</div>
            <div className="pharma-layout-stat-desc">Countries Served</div>
          </div>
          <div className="pharma-layout-stat-item">
            <div className="pharma-layout-stat-number">500+</div>
            <div className="pharma-layout-stat-desc">Products</div>
          </div>
          <div className="pharma-layout-stat-item">
            <div className="pharma-layout-stat-number">4.9★</div>
            <div className="pharma-layout-stat-desc">Rating Score</div>
          </div>
        </div>
      </section>

      {/* 7. More Product Rows */}
      {/* Featured Products */}
      <section className="pharma-layout-section">
        <div className="pharma-layout-container">
          <div className="pharma-layout-section-header">
            <h2 className="pharma-layout-section-title">Featured Formulations</h2>
            <button onClick={() => navigate('/shop')} className="pharma-layout-view-all-btn">
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="pharma-layout-product-grid">
            {products.slice(0, 6).map(prod => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* ED & Men’s Health */}
      <section className="pharma-layout-section">
        <div className="pharma-layout-container">
          <div className="pharma-layout-section-header">
            <h2 className="pharma-layout-section-title">ED & Men’s Health</h2>
            <button onClick={() => navigate('/shop?category=ed-mens-health')} className="pharma-layout-view-all-btn">
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="pharma-layout-product-grid">
            {getCategoryProducts("ed-mens-health", 6).map(prod => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* Pain Relief */}
      <section className="pharma-layout-section">
        <div className="pharma-layout-container">
          <div className="pharma-layout-section-header">
            <h2 className="pharma-layout-section-title">Pain Relief Solutions</h2>
            <button onClick={() => navigate('/shop?category=pain-relief')} className="pharma-layout-view-all-btn">
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="pharma-layout-product-grid">
            {getCategoryProducts("pain-relief", 6).map(prod => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* Antibiotics */}
      <section className="pharma-layout-section">
        <div className="pharma-layout-container">
          <div className="pharma-layout-section-header">
            <h2 className="pharma-layout-section-title">Antibiotics & Infection Control</h2>
            <button onClick={() => navigate('/shop?category=antibiotics')} className="pharma-layout-view-all-btn">
              View All <ArrowRight size={14} />
            </button>
          </div>
          <div className="pharma-layout-product-grid">
            {getCategoryProducts("antibiotics", 6).map(prod => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Blog / Articles Section */}
      <section className="pharma-layout-section">
        <div className="pharma-layout-container">
          <div className="pharma-layout-section-header">
            <h2 className="pharma-layout-section-title">Latest Healthcare Blog</h2>
            <Link to="/blog" className="pharma-layout-view-all-btn">
              View All Articles <ArrowRight size={14} />
            </Link>
          </div>

          {loadingBlogs ? (
            <div className="pharma-layout-blog-layout">
              <div className="pharma-layout-skeleton-card" style={{ height: '380px' }}></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="pharma-layout-skeleton-card" style={{ height: '110px' }}></div>
                <div className="pharma-layout-skeleton-card" style={{ height: '110px' }}></div>
              </div>
            </div>
          ) : (
            <div className="pharma-layout-blog-layout">
              {/* Featured Post (Left) */}
              {featuredPost && (
                <div className="pharma-layout-blog-featured-card">
                  <div className="pharma-layout-blog-featured-img">
                    <img 
                      src={featuredPost._embedded?.['wp:featuredmedia']?.[0]?.source_url || 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&q=80'} 
                      alt={featuredPost.title?.rendered}
                    />
                  </div>
                  <div className="pharma-layout-blog-featured-body">
                    <div className="pharma-layout-blog-meta">
                      <Clock size={12} /> {new Date(featuredPost.date).toLocaleDateString()}
                    </div>
                    <h3 className="pharma-layout-blog-featured-title" dangerouslySetInnerHTML={{ __html: featuredPost.title?.rendered }}></h3>
                    <p className="pharma-layout-blog-featured-excerpt" dangerouslySetInnerHTML={{ __html: featuredPost.excerpt?.rendered?.replace(/<[^>]*>/g, '').slice(0, 150) + '...' }}></p>
                    <Link to={`/blog/${featuredPost.slug}`} className="pharma-layout-blog-readmore">
                      Read Article <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              )}

              {/* Smaller List Posts (Right) */}
              <div className="pharma-layout-blog-list">
                {listPosts.map((post) => (
                  <div key={post.id} className="pharma-layout-blog-row-card">
                    <div className="pharma-layout-blog-row-img">
                      <img 
                        src={post._embedded?.['wp:featuredmedia']?.[0]?.source_url || 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&q=80'} 
                        alt={post.title?.rendered}
                      />
                    </div>
                    <div className="pharma-layout-blog-row-body">
                      <div className="pharma-layout-blog-meta">
                        <Clock size={10} /> {new Date(post.date).toLocaleDateString()}
                      </div>
                      <Link to={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
                        <h4 className="pharma-layout-blog-row-title" dangerouslySetInnerHTML={{ __html: post.title?.rendered }}></h4>
                      </Link>
                      <Link to={`/blog/${post.slug}`} className="pharma-layout-blog-readmore" style={{ marginTop: '0.25rem', fontSize: '0.75rem' }}>
                        Read More <ArrowRight size={10} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 9. FAQ Section */}
      <section className="pharma-layout-section pharma-layout-section-compact">
        <div className="pharma-layout-container">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 className="pharma-layout-section-title" style={{ fontSize: '1.75rem' }}>Frequently Asked Questions</h2>
            <p style={{ color: 'var(--pharma-text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>Find answers about our shipping logistics and quality certifications.</p>
          </div>

          <div className="pharma-layout-faq-accordion">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className={`pharma-layout-faq-card ${faqOpen[idx] ? 'pharma-layout-faq-card-active' : ''}`}
              >
                <div 
                  className="pharma-layout-faq-header" 
                  onClick={() => toggleFaq(idx)}
                >
                  <h3 className="pharma-layout-faq-question">{faq.q}</h3>
                  <ChevronDown size={16} className="pharma-layout-faq-icon" />
                </div>
                <div className="pharma-layout-faq-answer">
                  <p style={{ margin: 0 }}>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
