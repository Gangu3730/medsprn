import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import { fetchBlogPosts } from '../services/api';
import './Blog.css';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true);
        const data = await fetchBlogPosts();
        setPosts(data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadPosts();
  }, []);

  const fallbackPosts = [
    {
      id: 1,
      title: { rendered: "Understanding Topical Retinoids: Tretinoin Guidelines" },
      date: "2026-05-24T10:00:00",
      excerpt: { rendered: "Get expert advice on how to integrate topical retinoids safely into your skincare routine, manage dry skin, and select correct concentrations under supervision." },
      slug: "understanding-topical-retinoids-tretinoin",
      _embedded: {
        'wp:featuredmedia': [{ source_url: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&q=80" }]
      }
    },
    {
      id: 2,
      title: { rendered: "Therapeutic Standards in Oncology: Adjuvant vs Neoadjuvant" },
      date: "2026-05-20T10:00:00",
      excerpt: { rendered: "A clear overview of the clinical differences, timing, and objectives of standard adjuvant and neoadjuvant treatments in modern oncology." },
      slug: "therapeutic-standards-oncology-adjuvant",
      _embedded: {
        'wp:featuredmedia': [{ source_url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&q=80" }]
      }
    },
    {
      id: 3,
      title: { rendered: "Broad Spectrum Anti-Parasitics: Modern Sourcing and Safety" },
      date: "2026-05-15T10:00:00",
      excerpt: { rendered: "An analysis of the mechanism of action of broad-spectrum anti-parasitic formulations, proper dosage controls, and WHO sourcing standards." },
      slug: "broad-spectrum-anti-parasitics-safety",
      _embedded: {
        'wp:featuredmedia': [{ source_url: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&q=80" }]
      }
    }
  ];

  const activePosts = posts.length > 0 ? posts : fallbackPosts;

  return (
    <div className="blog-page-wrapper">
      <div className="blog-banner gradient-bg">
        <div className="container">
          <span className="badge-verified"><ShieldCheck size={16} /> Verified Medical Content</span>
          <h1>Health & Medical Sourcing News</h1>
          <p>Scientific articles, usage guidelines, and supply chain insights written by pharmaceutical export experts.</p>
        </div>
      </div>

      <div className="container section-padding">
        {loading ? (
          <div className="grid-3">
            {[1, 2, 3].map(idx => (
              <div key={idx} className="card-premium blog-card-sk">
                <div className="skeleton sk-blog-img"></div>
                <div className="sk-blog-body">
                  <div className="skeleton sk-blog-title"></div>
                  <div className="skeleton sk-blog-desc"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid-3">
            {activePosts.map((post) => {
              const imgUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&q=80';
              return (
                <article key={post.id} className="card-premium blog-card-item">
                  <div className="blog-card-img-container">
                    <img src={imgUrl} alt={post.title?.rendered} loading="lazy" />
                  </div>
                  <div className="blog-card-body-padding">
                    <span className="blog-card-date">
                      <Clock size={13} /> {new Date(post.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                    </span>
                    
                    <h3 dangerouslySetInnerHTML={{ __html: post.title?.rendered }}></h3>
                    
                    <p dangerouslySetInnerHTML={{ __html: post.excerpt?.rendered?.replace(/<[^>]*>/g, '').slice(0, 130) + '...' }}></p>
                    
                    <Link to={`/blog/${post.slug}`} className="btn-modern btn-modern-outline btn-block mt-3">
                      Read Guidelines <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
