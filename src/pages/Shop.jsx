import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, ArrowUpDown, ChevronRight } from 'lucide-react';
import { fetchProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || '';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [sortBy, setSortBy] = useState('latest');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        setProducts(data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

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

  const categoriesList = ['All', ...new Set(activeProducts.map(p => p.categories?.[0]?.name || 'Medicine'))];

  const filteredProducts = activeProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const productCat = product.categories?.[0]?.name || 'Medicine';
    const matchesCategory = selectedCategory === 'All' || selectedCategory === '' || productCat.toLowerCase() === selectedCategory.toLowerCase();
    
    const priceDollars = parseFloat(product.prices?.price || product.price || 0) / 100;
    const matchesPrice = priceDollars <= maxPrice;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const priceA = parseFloat(a.prices?.price || a.price || 0);
    const priceB = parseFloat(b.prices?.price || b.price || 0);
    
    if (sortBy === 'price-low') return priceA - priceB;
    if (sortBy === 'price-high') return priceB - priceA;
    if (sortBy === 'popularity') return b.id - a.id;
    return a.id - b.id;
  });

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    setSearchParams(cat === 'All' ? {} : { category: cat.toLowerCase() });
  };

  return (
    <div className="shop-page-wrapper">
      <div className="shop-banner gradient-bg">
        <div className="container">
          <h1>Dermatology & Global Sourcing Catalog</h1>
          <p>Browse genuine products verified for export logistics and safe procurement from licensed sources.</p>
        </div>
      </div>

      <div className="container shop-body-container">
        {/* Boxy Sidebar (Desktop) */}
        <aside className="shop-sidebar">
          <div className="filter-group card-premium filter-box-padding">
            <h3>Search Catalog</h3>
            <div className="search-box-wrapper">
              <input 
                type="text" 
                placeholder="Search medications..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search size={16} className="search-icon-field" />
            </div>
          </div>

          <div className="filter-group card-premium filter-box-padding">
            <h3>Filter by Category</h3>
            <ul className="category-filter-list">
              {categoriesList.map((cat, idx) => (
                <li key={idx}>
                  <button 
                    className={selectedCategory.toLowerCase() === (cat === 'All' ? '' : cat.toLowerCase()) ? 'active' : ''}
                    onClick={() => handleCategorySelect(cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="filter-group card-premium filter-box-padding">
            <h3>Max Price (₹)</h3>
            <div className="price-slider-wrapper">
              <input 
                type="range" 
                min="0" 
                max="10000" 
                step="100" 
                value={maxPrice * 100}
                onChange={(e) => setMaxPrice(parseFloat(e.target.value) / 100)}
                className="price-slider"
              />
              <div className="price-values">
                <span>₹0</span>
                <span>Max: ₹{(maxPrice * 100).toFixed(0)}</span>
              </div>
            </div>
          </div>

          <div className="sidebar-compliance-badge card-premium">
            <h4>🔒 Export Compliance</h4>
            <p>All prescription shipments are verified for import compliance and customs safety before dispatch.</p>
          </div>
        </aside>

        {/* Product Grid & Controls */}
        <main className="shop-main-content">
          <div className="shop-controls-bar card-premium">
            <span className="results-count">
              Showing <strong>{sortedProducts.length}</strong> products
            </span>
            
            <div className="controls-actions">
              <button 
                className="btn-filter-mobile"
                onClick={() => setMobileFiltersOpen(true)}
              >
                <SlidersHorizontal size={16} /> Filters
              </button>

              <div className="sort-selector">
                <ArrowUpDown size={14} />
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="latest">Latest Arrivals</option>
                  <option value="popularity">Popularity</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="grid-3">
              {[1, 2, 3, 6].map(idx => (
                <div key={idx} className="card-premium skeleton-product">
                  <div className="skeleton skeleton-img"></div>
                  <div className="skeleton skeleton-text skeleton-title"></div>
                  <div className="skeleton skeleton-text skeleton-desc"></div>
                </div>
              ))}
            </div>
          ) : sortedProducts.length === 0 ? (
            <div className="empty-catalog card-premium">
              <h3>No medications found matching filters.</h3>
              <p>Please clear filters or contact our support team for product sourcing requests.</p>
              <button className="btn-modern btn-modern-navy" onClick={() => { setSearchQuery(''); setSelectedCategory(''); setMaxPrice(10000); setSearchParams({}); }}>
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {sortedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filter Drawer */}
      <div className={`mobile-filter-drawer ${mobileFiltersOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <h3>Filter Catalog</h3>
          <button className="btn-close-drawer" onClick={() => setMobileFiltersOpen(false)}>×</button>
        </div>
        <div className="drawer-body">
          <div className="filter-group">
            <h3>Search</h3>
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <h3>Categories</h3>
            <ul className="category-filter-list">
              {categoriesList.map((cat, idx) => (
                <li key={idx}>
                  <button 
                    className={selectedCategory.toLowerCase() === (cat === 'All' ? '' : cat.toLowerCase()) ? 'active' : ''}
                    onClick={() => { handleCategorySelect(cat); setMobileFiltersOpen(false); }}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
