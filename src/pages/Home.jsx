import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, Award, Star, Globe, Truck, Lock, 
  MessageSquare, Calendar, ArrowRight, Mail, MapPin, 
  Phone, Activity, ChevronDown, ChevronUp, CheckCircle, Clock 
} from 'lucide-react';
import { fetchProducts, fetchBlogPosts } from '../services/api';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [blogPosts, setBlogPosts] = useState([]);
  const [loadingBlogs, setLoadingBlogs] = useState(true);
  const [faqOpen, setFaqOpen] = useState({});

  useEffect(() => {
    const loadData = async () => {
      try {
        const prodData = await fetchProducts();
        setProducts(prodData || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoadingProducts(false);
      }

      try {
        const blogData = await fetchBlogPosts();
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

  // Curated premium e-commerce database fallbacks
  const fallbackProducts = [
    {
      id: 176,
      name: "Calcipotriol Betamethasone Ointment",
      prices: { price: "260000", regular_price: "620000", currency_symbol: "₹" },
      on_sale: true,
      categories: [{ name: "Skincare" }],
      images: [{ src: "https://eccomerce.keshav-enterprises.co.in/wp-content/uploads/2026/05/115.1.webp" }]
    },
    {
      id: 175,
      name: "A Ret Tretinoin Gel 0.05%",
      prices: { price: "80000", regular_price: "100000", currency_symbol: "₹" },
      on_sale: true,
      categories: [{ name: "Skincare" }],
      images: [{ src: "https://eccomerce.keshav-enterprises.co.in/wp-content/uploads/2026/05/119.2.webp" }]
    },
    {
      id: 173,
      name: "Aklief 50mcg Trifarotene Cream",
      prices: { price: "380000", regular_price: "520000", currency_symbol: "₹" },
      on_sale: true,
      categories: [{ name: "Skincare" }],
      images: [{ src: "https://eccomerce.keshav-enterprises.co.in/wp-content/uploads/2026/05/120.2.webp" }]
    },
    {
      id: 177,
      name: "Clobetasol Shampoo 0.05% w/w",
      prices: { price: "140000", regular_price: "320000", currency_symbol: "₹" },
      on_sale: true,
      categories: [{ name: "Skincare" }],
      images: [{ src: "https://eccomerce.keshav-enterprises.co.in/wp-content/uploads/2026/05/114.1.webp" }]
    }
  ];

  const activeProducts = products.length > 0 ? products : fallbackProducts;

  const getCategoryProducts = (slugName) => {
    return activeProducts.slice(0, 4);
  };

  // High Quality Curated Clinical Categories with Unsplash Images & Sizing
  const categories = [
    { 
      title: "Erectile Dysfunction", 
      desc: "Advanced therapeutic formulations and combined dosage packages.", 
      icon: <Activity size={20} />,
      img: "https://images.unsplash.com/photo-1607619056574-7b8f304b3c83?w=400&q=80",
      slug: "erectile-dysfunction"
    },
    { 
      title: "Cancer Care", 
      desc: "Advanced oncology supporting therapeutics from licensed makers.", 
      icon: <Award size={20} />,
      img: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&q=80",
      slug: "cancer-care"
    },
    { 
      title: "Diabetes Medicines", 
      desc: "Essential glucose regulators, insulin therapies, and control charts.", 
      icon: <ShieldCheck size={20} />,
      img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400&q=80",
      slug: "diabetes"
    },
    { 
      title: "Anti-Parasitic Medicines", 
      desc: "Broad-spectrum anti-parasitic formulations and infection aids.", 
      icon: <Globe size={20} />,
      img: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=400&q=80",
      slug: "anti-parasitic"
    },
    { 
      title: "Testosterone Therapy", 
      desc: "Clinical hormone replacements and sterile laboratory therapy aids.", 
      icon: <Activity size={20} />,
      img: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=400&q=80",
      slug: "testosterone"
    },
    { 
      title: "Skin Care", 
      desc: "Topical retinoids, clinical tretinoins, and skin health creams.", 
      icon: <ShieldCheck size={20} />,
      img: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&q=80",
      slug: "skincare"
    }
  ];

  const faqs = [
    { q: "Are the medicines genuine?", a: "Yes. All products are sourced from verified Indian pharmaceutical manufacturers and selected licensed suppliers. Customers should always use medicines under the guidance of a licensed healthcare professional." },
    { q: "Do I need a prescription?", a: "Some medicines may require a valid prescription depending on your country's laws and the product category. Please follow your local regulations and consult a healthcare professional before ordering or using any medication." },
    { q: "How long does delivery take?", a: "Estimated delivery time is usually 7–14 days for the USA and 5–10 days for the UK, depending on customs clearance and courier availability." },
    { q: "Is packaging discreet?", a: "Yes, orders are packed securely in plain packaging to protect customer privacy and ensure safe handling during transit." },
    { q: "Can I order through WhatsApp?", a: "Yes, customers can contact our support team through WhatsApp for product enquiries, order assistance, and shipping information." },
    { q: "Are products safe to use?", a: "Medicine safety depends on the correct product, dosage, medical history, and professional advice. Always consult a qualified healthcare provider before using any medication." }
  ];

  const blogMock = [
    { 
      id: 1, 
      title: "How Doctors Diagnose Parasitic Infections", 
      date: "May 24, 2026", 
      excerpt: "Learn about the diagnostic procedures and safety standards for managing parasitic infections...",
      img: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&q=80"
    },
    { 
      id: 2, 
      title: "Adjuvant vs Neoadjuvant Therapy in Cancer Care", 
      date: "May 20, 2026", 
      excerpt: "Understanding the crucial terminologies and therapeutic methods in modern oncology regimens...",
      img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&q=80"
    },
    { 
      id: 3, 
      title: "Understanding Topical Retinoids: Tretinoin Sourcing Guidelines", 
      date: "May 15, 2026", 
      excerpt: "An expert analysis on diagnosing the psychological and physiological aspects of health...",
      img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&q=80"
    }
  ];

  return (
    <div className="homepage-wrapper">
      {/* 1. Hero Section */}
      <section className="hero-section gradient-bg">
        <div className="container hero-container">
          <div className="hero-content">
            <span className="badge-verified hero-badge">
              <ShieldCheck size={14} /> Verified Pharmaceutical Exporter · Est. 2018
            </span>
            <h1 className="hero-title">
              Trusted Pharmaceutical Sourcing for <span>Global Healthcare</span> Needs
            </h1>
            <p className="hero-subtitle">
              Source high-quality medicines from verified Indian manufacturers with secure packaging, reliable support, and fast global delivery.
            </p>
            <p className="hero-supporting-text">
              Serving customers, clinics, and healthcare buyers across the USA, UK, Australia, Canada, and worldwide with professional order assistance and discreet, fully tracked delivery.
            </p>
            
            <div className="hero-cta-wrapper">
              <Link to="/shop" className="btn-modern btn-modern-navy">
                View All Products <ArrowRight size={16} />
              </Link>
              <a 
                href="https://wa.me/917573828688" 
                className="btn-modern btn-modern-green"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Phone size={16} /> Order on WhatsApp
              </a>
            </div>

            <div className="hero-trust-points">
              <div className="trust-point"><CheckCircle size={15} className="icon-green" /> <span>Genuine Medicines</span></div>
              <div className="trust-point"><CheckCircle size={15} className="icon-green" /> <span>Secure Packaging</span></div>
              <div className="trust-point"><Star size={15} className="icon-orange" fill="#F59E0B" /> <span>4.9★ Customer Rating</span></div>
            </div>
          </div>
          <div className="hero-image-pane">
            <div className="hero-badge-overlay">
              <div className="pulse-badge"></div>
              <span>Ready for Sourcing</span>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=800&q=80" 
              alt="Pharmacist Sourcing Sourced Medicines" 
              className="hero-main-img" 
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=800&q=80';
              }}
            />
          </div>
        </div>
      </section>

      {/* 2. Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <h3>1,200+</h3>
              <p>Global Customers</p>
            </div>
            <div className="stat-card">
              <h3>50+</h3>
              <p>Countries Sourced</p>
            </div>
            <div className="stat-card">
              <h3>500+</h3>
              <p>Formulations Sourced</p>
            </div>
            <div className="stat-card">
              <h3>24/7 Desk</h3>
              <p>WhatsApp Sourcing Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Service Highlights Section */}
      <section className="services-section section-padding">
        <div className="container">
          <div className="section-header">
            <h2>Our Sourcing & Supply Standards</h2>
            <p>We ensure premium standards at every step of your pharmaceutical export logistics.</p>
          </div>
          <div className="grid-4">
            <div className="service-card card-premium">
              <div className="service-icon"><Truck size={24} /></div>
              <h3>Fast Global Shipping</h3>
              <p className="shipping-timeline">USA 7–14 days · UK 5–10 days</p>
              <p className="service-desc">Fully tracked and insured shipping support with major air couriers.</p>
            </div>
            <div className="service-card card-premium">
              <div className="service-icon"><ShieldCheck size={24} /></div>
              <h3>Genuine Medicines</h3>
              <p className="shipping-timeline">WHO-GMP Sourced</p>
              <p className="service-desc">Sourced exclusively from verified and licensed Indian manufacturers.</p>
            </div>
            <div className="service-card card-premium">
              <div className="service-icon"><Lock size={24} /></div>
              <h3>Discreet Packaging</h3>
              <p className="shipping-timeline">Privacy Assured</p>
              <p className="service-desc">Plain and secure double-walled packaging for complete safety and confidentiality.</p>
            </div>
            <div className="service-card card-premium">
              <div className="service-icon"><MessageSquare size={24} /></div>
              <h3>WhatsApp Support</h3>
              <p className="shipping-timeline">Instant Enquiries</p>
              <p className="service-desc">Quick, specialized order assistance and product enquiry support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Curated Category Cards Section (Boxy equal height with images & view buttons) */}
      <section className="categories-section section-padding gradient-bg">
        <div className="container">
          <div className="section-header">
            <h2>Shop by Healthcare Category</h2>
            <p>Browse medications classified by medical therapeutic area.</p>
          </div>
          <div className="grid-3">
            {categories.map((cat, idx) => (
              <div key={idx} className="category-card card-premium">
                <div className="category-image-wrapper">
                  <img 
                    src={cat.img} 
                    alt={cat.title} 
                    className="category-image" 
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80';
                    }}
                  />
                  <div className="category-icon-overlay">{cat.icon}</div>
                </div>
                <div className="category-card-body">
                  <h3>{cat.title}</h3>
                  <p>{cat.desc}</p>
                  <Link to={`/shop?category=${cat.slug}`} className="btn-modern btn-modern-outline btn-block">
                    View Category
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Top Selling Products Section */}
      <section className="products-section section-padding">
        <div className="container">
          <div className="section-header">
            <h2>Top Selling Products</h2>
            <p>Our most requested pharmaceutical formulations, ready for international dispatch support.</p>
          </div>

          {loadingProducts ? (
            <div className="grid-4">
              {[1, 2, 3, 4].map(idx => (
                <div key={idx} className="card-premium skeleton-product">
                  <div className="skeleton skeleton-img"></div>
                  <div className="skeleton skeleton-text skeleton-title"></div>
                  <div className="skeleton skeleton-text skeleton-desc"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid-4">
              {activeProducts.slice(0, 8).map(prod => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. Medical Compliant Showcase Segment */}
      <section className="showcase-section section-padding gradient-bg">
        <div className="container">
          <div className="showcase-block mb-16">
            <div className="showcase-header">
              <h2>Erectile Dysfunction Treatment Support</h2>
              <Link to="/shop?category=erectile-dysfunction" className="btn-modern btn-modern-outline">View All</Link>
            </div>
            <div className="grid-4">
              {getCategoryProducts("erectile-dysfunction").map(prod => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>

          <div className="showcase-block">
            <div className="showcase-header">
              <h2>Skincare & Dermatological Formulations</h2>
              <Link to="/shop?category=skincare" className="btn-modern btn-modern-outline">View All</Link>
            </div>
            <div className="grid-4">
              {getCategoryProducts("skincare").map(prod => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. About Section (Boxy layouts and clear checkers) */}
      <section className="about-section section-padding">
        <div className="container grid-2 items-center">
          <div className="about-content">
            <span className="badge-verified"><ShieldCheck size={14} /> Secure Global Exporter</span>
            <h2 className="section-title-left">About Our Sourcing Sourcing Services</h2>
            <p className="about-desc">
              We are a trusted pharmaceutical sourcing and export support company based in India, helping global customers access a wide range of medicines from verified Indian manufacturers. Our absolute focus is quality, safety regulations, delivery reliability, and customer service.
            </p>
            <p className="about-desc">
              We coordinate plain double-layer packaging, courier documents, and clearance handling for customers across the USA, UK, Australia, Canada, and 50+ countries.
            </p>
            
            <div className="about-features">
              <div className="feat-item card-premium">
                <CheckCircle size={20} className="icon-green" />
                <div>
                  <h4>Wide Product Range</h4>
                  <p>500+ medicines across skin care, oncology, anti-parasitic, and health wellness.</p>
                </div>
              </div>
              <div className="feat-item card-premium">
                <CheckCircle size={20} className="icon-green" />
                <div>
                  <h4>Certified Quality Sourcing</h4>
                  <p>All items sourced from WHO-GMP certified facilities matching global benchmarks.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="about-visual">
            <img 
              src="https://images.unsplash.com/photo-1587854692152-cbe660dbbc88?w=600&q=80" 
              alt="Medical Quality Sourcing" 
              className="about-img card-premium" 
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=600&q=80';
              }}
            />
          </div>
        </div>
      </section>

      {/* 8. Blog Section */}
      <section className="blog-section section-padding gradient-bg">
        <div className="container">
          <div className="section-header">
            <h2>Latest Health & Medicine Articles</h2>
            <p>Verified information, healthcare guidelines, and pharmaceutical insights from medical writers.</p>
          </div>

          <div className="grid-3">
            {loadingBlogs ? (
              blogMock.map(post => (
                <div key={post.id} className="card-premium blog-card">
                  <div className="blog-card-img skeleton"></div>
                  <div className="blog-card-body">
                    <span className="blog-date"><Clock size={13} /> {post.date}</span>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <span className="btn-text">Read Article <ArrowRight size={15} /></span>
                  </div>
                </div>
              ))
            ) : (
              blogPosts.map(post => {
                const titleText = post.title?.rendered || '';
                const excerptText = post.excerpt?.rendered?.replace(/<[^>]*>/g, '') || '';
                const imgSource = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&q=80';
                
                return (
                  <div key={post.id} className="card-premium blog-card">
                    <div className="blog-card-img">
                      <img 
                        src={imgSource} 
                        alt={titleText} 
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&q=80';
                        }}
                      />
                    </div>
                    <div className="blog-card-body">
                      <span className="blog-date">
                        <Clock size={13} /> {new Date(post.date).toLocaleDateString()}
                      </span>
                      <h3 dangerouslySetInnerHTML={{ __html: titleText }}></h3>
                      <p dangerouslySetInnerHTML={{ __html: excerptText.slice(0, 110) + '...' }}></p>
                      <Link to={`/blog/${post.slug}`} className="btn-text">
                        Read Article <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* 9. FAQ Section */}
      <section className="faq-section section-padding">
        <div className="container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p>Find quick, compliant answers to our global supply process and safety standards.</p>
          </div>

          <div className="faq-accordion-list">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className={`faq-item card-premium ${faqOpen[idx] ? 'active' : ''}`}
                onClick={() => toggleFaq(idx)}
              >
                <div className="faq-question">
                  <h3>{faq.q}</h3>
                  <button className="faq-toggle-btn">
                    {faqOpen[idx] ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                </div>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Contact / Support Section */}
      <section className="contact-section section-padding gradient-bg">
        <div className="container grid-2">
          <div className="contact-info-pane">
            <span className="badge-verified">24/7 Dedicated Support</span>
            <h2>Need Help With Your Sourcing Enquiry?</h2>
            <p className="contact-sub">
              Contact our international coordination desk for queries on medicine availability, wholesale supply, or dispatch tracking status.
            </p>

            <div className="contact-details-list">
              <div className="contact-detail-item card-premium">
                <MapPin size={22} className="icon-blue" />
                <div>
                  <h4>Registered Location</h4>
                  <p>22, Kuber Nadar Soc, Simada Gam, Surat - 395006, Gujarat, India</p>
                </div>
              </div>
              <div className="contact-detail-item card-premium">
                <Phone size={22} className="icon-green" />
                <div>
                  <h4>Phone / WhatsApp Desk</h4>
                  <p>+91 75738 28688</p>
                </div>
              </div>
              <div className="contact-detail-item card-premium">
                <Mail size={22} className="icon-blue" />
                <div>
                  <h4>Corporate Email Support</h4>
                  <p>sales@ameridrugs.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-pane card-premium">
            <div className="contact-form-header-img">
              <img 
                src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&q=80" 
                alt="Medical Support Team Desk" 
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80';
                }}
              />
            </div>
            <div className="contact-form-body">
              <h3>Start an Sourcing Enquiry</h3>
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="form-group">
                  <label>Your Name</label>
                  <input type="text" placeholder="John Doe" required />
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" placeholder="john@example.com" required />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input type="tel" placeholder="+1 (555) 000-0000" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Country of Delivery</label>
                  <input type="text" placeholder="United States" required />
                </div>
                <div className="form-group">
                  <label>Medicine / Product Enquiry</label>
                  <input type="text" placeholder="e.g. Tretinoin Gel" required />
                </div>
                <div className="form-group">
                  <label>Enquiry Message</label>
                  <textarea rows="3" placeholder="Please outline packaging demands or general order requests..."></textarea>
                </div>
                
                <button type="submit" className="btn-modern btn-modern-navy btn-block">
                  Submit Secure Enquiry
                </button>
                
                <p className="form-compliance-note">
                  🔒 Security encrypted. Prescription may be required for regulated medicines depending on destination law.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
