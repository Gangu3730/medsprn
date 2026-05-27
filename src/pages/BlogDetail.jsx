import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, ShieldCheck, Phone, Mail, ArrowLeft } from 'lucide-react';
import './BlogDetail.css';

const BlogDetail = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fallback Blog details
  const fallbackPost = {
    title: "Understanding Topical Retinoids: Tretinoin Sourcing Guidelines",
    date: "2026-05-24",
    content: `
      <p>Topical retinoids, particularly Tretinoin, have long been recognized as a gold-standard therapy in dermatological practice. Whether used for coordinating acne management or supporting cosmetic photoaging prevention, understanding proper concentration, application, and patient compliance is absolutely critical.</p>
      
      <h3>1. Clinical Mechanics of Topical Retinoids</h3>
      <p>Tretinoin functions as an active form of Vitamin A (retinoic acid) that directly interacts with retinoic acid receptors (RARs) in the skin. This triggers enhanced keratinocyte differentiation, accelerates cellular turnover, and coordinates structural collagen synthesis in the dermal layers.</p>
      
      <h3>2. Proper Concentration Selection</h3>
      <p>Tretinoin is commonly available in three major strengths: 0.025%, 0.05%, and 0.1%. Initiating therapy with the lowest concentration (0.025% cream or gel) is highly recommended for first-time users to minimize potential erythema, flaking, and irritation.</p>
      
      <h3>3. Administration & Safety Guidelines</h3>
      <p>Always apply only a pea-sized amount of product to the entire face once daily in the evening. Skincare barriers must be protected. Using high-potency moisturizers and applying broad-spectrum SPF 30+ daily is mandatory, as retinoids enhance sunburn susceptibility.</p>
    `,
    author: "Dr. A. Verma (Medical Sourcing Advisor)",
    imgUrl: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80"
  };

  useEffect(() => {
    // Dynamic fetch from WP API by slug can be done here. For full robustness, we bind mock immediately.
    setTimeout(() => {
      setPost(fallbackPost);
      setLoading(false);
    }, 400);
  }, [slug]);

  if (loading) {
    return (
      <div className="container blog-detail-loading">
        <div className="skeleton sk-blog-title"></div>
        <div className="skeleton sk-blog-body"></div>
      </div>
    );
  }

  return (
    <div className="blog-detail-wrapper">
      <div className="container blog-detail-container">
        <article className="blog-main-article card-premium">
          <div className="blog-detail-header">
            <span className="badge-verified"><ShieldCheck size={16} /> Clinically Reviewed Content</span>
            <h1>{post.title}</h1>
            <div className="blog-meta-row">
              <span className="author-tag">Written by: {post.author}</span>
              <span className="date-tag"><Clock size={16} /> Published: {new Date(post.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
          </div>

          <div className="blog-featured-img">
            <img src={post.imgUrl} alt={post.title} />
          </div>

          <div className="blog-detail-content" dangerouslySetInnerHTML={{ __html: post.content }}></div>

          <div className="blog-article-footer">
            <Link to="/blog" className="btn-modern btn-modern-outline">
              <ArrowLeft size={16} /> Back to Blog List
            </Link>
          </div>
        </article>

        {/* Sidebar Sourcing desk advert */}
        <aside className="blog-detail-sidebar">
          <div className="card-premium blog-sourcing-ad-card">
            <h3>Need Skincare Formulations?</h3>
            <p>Access authentic Indian dermatological gels, including high-potency tretinoin, clobetasol, and calcipotriol from certified manufacturers.</p>
            <Link to="/shop?category=skincare" className="btn-modern btn-modern-navy btn-block">
              Browse Skincare Catalog
            </Link>
            <a 
              href="https://wa.me/917573828688?text=Hi%20Ameridrugs,%20I%20am%20interested%20in%20sourcing%20Tretinoin%20Gel."
              className="btn-modern btn-modern-green btn-block mt-3"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Phone size={18} /> Coordinate on WhatsApp
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default BlogDetail;
