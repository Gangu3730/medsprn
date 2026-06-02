import axios from 'axios';

const WORDPRESS_URL = import.meta.env.VITE_WORDPRESS_URL || 'https://eccomerce.keshav-enterprises.co.in';
const WP_API_URL = import.meta.env.VITE_WP_API_URL || `${WORDPRESS_URL}/wp-json/wp/v2`;
const WC_STORE_URL = import.meta.env.VITE_WC_STORE_URL || `${WORDPRESS_URL}/wp-json/wc/store/v1`;

// Fallback dummy products matching required pharmaceutical categories
export const dummyProducts = [
  {
    id: 1001,
    name: "Cenforce Sildenafil Citrate 100mg",
    price: "1200",
    regular_price: "1800",
    on_sale: true,
    categories: [{ id: 101, name: "ED & Men's Health", slug: "ed-mens-health" }],
    images: [{ src: "https://images.unsplash.com/photo-1607619056574-7b8f304b3c83?w=300&q=80" }],
    prices: { price: "1200", regular_price: "1800", currency_symbol: "$" },
    stock_status: "instock",
    permalink: "/product/1001"
  },
  {
    id: 1002,
    name: "Vidalista Tadalafil Tablets 20mg",
    price: "1400",
    regular_price: "2200",
    on_sale: true,
    categories: [{ id: 101, name: "ED & Men's Health", slug: "ed-mens-health" }],
    images: [{ src: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=300&q=80" }],
    prices: { price: "1400", regular_price: "2200", currency_symbol: "$" },
    stock_status: "instock",
    permalink: "/product/1002"
  },
  {
    id: 1003,
    name: "Kamagra Gold 100mg Tablets",
    price: "1600",
    regular_price: "2500",
    on_sale: true,
    categories: [{ id: 101, name: "ED & Men's Health", slug: "ed-mens-health" }],
    images: [{ src: "https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=300&q=80" }],
    prices: { price: "1600", regular_price: "2500", currency_symbol: "$" },
    stock_status: "instock",
    permalink: "/product/1003"
  },
  {
    id: 2001,
    name: "Tapentadol Prolonged Release 100mg",
    price: "2400",
    regular_price: "3500",
    on_sale: true,
    categories: [{ id: 102, name: "Pain Relief", slug: "pain-relief" }],
    images: [{ src: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=300&q=80" }],
    prices: { price: "2400", regular_price: "3500", currency_symbol: "$" },
    stock_status: "instock",
    permalink: "/product/2001"
  },
  {
    id: 2002,
    name: "Aspadol Tapentadol Tablets 100mg",
    price: "2200",
    regular_price: "3200",
    on_sale: true,
    categories: [{ id: 102, name: "Pain Relief", slug: "pain-relief" }],
    images: [{ src: "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?w=300&q=80" }],
    prices: { price: "2200", regular_price: "3200", currency_symbol: "$" },
    stock_status: "instock",
    permalink: "/product/2002"
  },
  {
    id: 3001,
    name: "Azithromycin Tablets 500mg USP",
    price: "1800",
    regular_price: "2800",
    on_sale: true,
    categories: [{ id: 103, name: "Antibiotics", slug: "antibiotics" }],
    images: [{ src: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80" }],
    prices: { price: "1800", regular_price: "2800", currency_symbol: "$" },
    stock_status: "instock",
    permalink: "/product/3001"
  },
  {
    id: 3002,
    name: "Doxycycline Hyclate 100mg Capsules",
    price: "1500",
    regular_price: "2400",
    on_sale: true,
    categories: [{ id: 103, name: "Antibiotics", slug: "antibiotics" }],
    images: [{ src: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=300&q=80" }],
    prices: { price: "1500", regular_price: "2400", currency_symbol: "$" },
    stock_status: "instock",
    permalink: "/product/3002"
  }
];

// Fallback dummy posts
export const dummyPosts = [
  {
    id: 101,
    title: { rendered: "Understanding Topical Retinoids: Tretinoin Guidelines" },
    slug: "understanding-topical-retinoids",
    date: "2026-05-15T12:00:00",
    excerpt: { rendered: "<p>Learn how topical retinoids and tretinoin are sourced, and their clinical safety standards in dermatology.</p>" },
    _embedded: {
      "wp:featuredmedia": [{ source_url: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&q=80" }],
      "wp:term": [[{ name: "Skincare" }]]
    }
  },
  {
    id: 102,
    title: { rendered: "How Doctors Settle Parasitic Infections Sourcing" },
    slug: "how-doctors-settle-parasitics",
    date: "2026-05-24T12:00:00",
    excerpt: { rendered: "<p>An exploration of clinical protocols for selecting broad-spectrum anti-parasitic medications safely.</p>" },
    _embedded: {
      "wp:featuredmedia": [{ source_url: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&q=80" }],
      "wp:term": [[{ name: "Healthcare" }]]
    }
  },
  {
    id: 103,
    title: { rendered: "Cancer Care Sourcing & Oncology Support Lines" },
    slug: "cancer-care-sourcing",
    date: "2026-05-28T12:00:00",
    excerpt: { rendered: "<p>Understanding high-quality sourcing from WHO-GMP manufacturers to support auxiliary cancer therapy.</p>" },
    _embedded: {
      "wp:featuredmedia": [{ source_url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&q=80" }],
      "wp:term": [[{ name: "Oncology" }]]
    }
  }
];

// Helper: fetch all products (WooCommerce API merged with fallbacks)
export const getProducts = async (params = {}) => {
  try {
    const response = await axios.get(`${WC_STORE_URL}/products?per_page=100`);
    const apiProducts = response.data || [];
    // Merge WooCommerce products with fallbacks for completeness of rows
    const merged = [...apiProducts];
    
    // Add dummy products that don't duplicate existing IDs or names
    dummyProducts.forEach(dummy => {
      if (!merged.some(p => p.id === dummy.id || p.name.toLowerCase() === dummy.name.toLowerCase())) {
        merged.push(dummy);
      }
    });

    return merged;
  } catch (error) {
    console.error('Error fetching products:', error);
    return dummyProducts;
  }
};

// Helper: fetch products by category slug
export const getProductsByCategory = async (categorySlug) => {
  const allProducts = await getProducts();
  if (!categorySlug || categorySlug === 'all') return allProducts;
  
  return allProducts.filter(product => {
    return product.categories?.some(cat => 
      cat.slug?.toLowerCase() === categorySlug.toLowerCase() || 
      cat.name?.toLowerCase() === categorySlug.toLowerCase()
    );
  });
};

// Helper: fetch product categories
export const getProductCategories = async () => {
  try {
    const response = await axios.get(`${WC_STORE_URL}/products/categories`);
    const apiCategories = response.data || [];
    
    // Supplement with dummy categories if empty or incomplete
    const requiredSlugs = ['skincare', 'ed-mens-health', 'pain-relief', 'antibiotics'];
    const mergedCategories = [...apiCategories];
    
    const defaultCats = [
      { id: 48, name: "Skincare", slug: "skincare", count: 4 },
      { id: 101, name: "ED & Men's Health", slug: "ed-mens-health", count: 3 },
      { id: 102, name: "Pain Relief", slug: "pain-relief", count: 2 },
      { id: 103, name: "Antibiotics", slug: "antibiotics", count: 2 }
    ];

    defaultCats.forEach(cat => {
      if (!mergedCategories.some(c => c.slug?.toLowerCase() === cat.slug.toLowerCase())) {
        mergedCategories.push(cat);
      }
    });

    return mergedCategories;
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [
      { id: 48, name: "Skincare", slug: "skincare", count: 4 },
      { id: 101, name: "ED & Men's Health", slug: "ed-mens-health", count: 3 },
      { id: 102, name: "Pain Relief", slug: "pain-relief", count: 2 },
      { id: 103, name: "Antibiotics", slug: "antibiotics", count: 2 }
    ];
  }
};

// Helper: fetch blog posts
export const getPosts = async () => {
  try {
    const response = await axios.get(`${WP_API_URL}/posts?_embed&per_page=10`);
    const apiPosts = response.data || [];
    
    // Merge or fallback to dummy posts if API posts are limited (e.g. only 1 post)
    const merged = [...apiPosts];
    dummyPosts.forEach(post => {
      if (!merged.some(p => p.title?.rendered === post.title.rendered)) {
        merged.push(post);
      }
    });
    return merged;
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return dummyPosts;
  }
};

// Maintain compatibility with existing code
export const fetchProducts = getProducts;
export const fetchProductById = async (id) => {
  const allProducts = await getProducts();
  const found = allProducts.find(p => p.id === parseInt(id) || p.id === id);
  if (found) return found;
  
  try {
    const response = await axios.get(`${WC_STORE_URL}/products/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching product ${id}:`, error);
    return null;
  }
};
export const fetchBlogPosts = getPosts;
