import axios from 'axios';

const WORDPRESS_URL = import.meta.env.VITE_WORDPRESS_URL || 'https://eccomerce.keshav-enterprises.co.in';
const WP_API_URL = import.meta.env.VITE_WP_API_URL || `${WORDPRESS_URL}/wp-json/wp/v2`;
const WC_STORE_URL = import.meta.env.VITE_WC_STORE_URL || `${WORDPRESS_URL}/wp-json/wc/store/v1`;

export const fetchProducts = async () => {
  try {
    const response = await axios.get(`${WC_STORE_URL}/products?per_page=100`);
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

export const fetchProductById = async (id) => {
  try {
    const response = await axios.get(`${WC_STORE_URL}/products/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching product ${id}:`, error);
    return null;
  }
};

export const fetchBlogPosts = async () => {
  try {
    const response = await axios.get(`${WP_API_URL}/posts?_embed&per_page=6`);
    return response.data;
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
};
