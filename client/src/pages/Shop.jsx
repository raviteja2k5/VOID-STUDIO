import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/product/ProductCard';
import TextReveal from '../components/animations/TextReveal';
import { getProducts } from '../api/productApi';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('default');

  const fetchFilteredProducts = async () => {
    setLoading(true);
    try {
      const params = {};
      if (category !== 'all') params.category = category;
      if (sort !== 'default') params.sort = sort;
      
      const { data } = await getProducts(params);
      setProducts(data.data);
    } catch (error) {
      console.error('Failed to fetch products', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFilteredProducts();
  }, [category, sort]);

  const clearFilters = () => {
    setCategory('all');
    setSort('default');
  };

  return (
    <div style={{ padding: 'var(--space-12) var(--space-8)' }}>
      <header style={{ marginBottom: 'var(--space-8)' }}>
        <h1 style={{ fontSize: '5rem', marginBottom: '1rem' }}><TextReveal text="VØID COLLECTION" /></h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.25rem' }}>Timeless, structural garments designed to endure.</p>
      </header>
      
      <div style={{ display: 'flex', gap: 'var(--space-8)', flexDirection: 'row' }} className="shop-layout">
        {/* Sidebar Filters */}
        <aside style={{ width: '250px', flexShrink: 0, position: 'sticky', top: '100px', height: 'fit-content' }}>
          <div style={{ marginBottom: 'var(--space-6)' }}>
            <h3 style={{ marginBottom: '1rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '0.875rem' }}>Categories</h3>
            <ul style={{ color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.75rem', listStyle: 'none', padding: 0 }}>
              {['all', 'Outerwear', 'Footwear', 'Accessories', 'Essentials'].map((cat) => (
                <li 
                  key={cat}
                  onClick={() => setCategory(cat)}
                  style={{ 
                    cursor: 'pointer', 
                    color: category === cat ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                    fontWeight: category === cat ? 'bold' : 'normal',
                    textTransform: 'uppercase',
                    fontSize: '0.875rem',
                    letterSpacing: '0.05em'
                  }}
                >
                  {cat === 'all' ? 'All' : cat}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 style={{ marginBottom: '1rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '0.875rem' }}>Sort By</h3>
            <select 
              value={sort} 
              onChange={(e) => setSort(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-primary)',
                borderRadius: '8px',
                outline: 'none',
                fontFamily: 'inherit'
              }}
            >
              <option value="default">Default Sort</option>
              <option value="newest">Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </aside>

        {/* Product Grid */}
        <main style={{ flex: 1 }}>
          {loading ? (
            <div className="product-grid">
              {Array(12).fill(null).map((_, idx) => (
                <div key={idx} className="skeleton-card" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 'var(--space-12) 0' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--color-text-secondary)' }}>No products found in this category.</h3>
              <button 
                onClick={clearFilters}
                style={{
                  padding: '0.75rem 1.5rem',
                  backgroundColor: 'var(--color-accent)',
                  color: 'var(--color-bg)',
                  border: 'none',
                  borderRadius: '999px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  textTransform: 'uppercase'
                }}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {products.map((product, index) => (
                <motion.div 
                  key={product._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (index % 3) * 0.1, duration: 0.4 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          )}
        </main>
      </div>

      <style>{`
        .product-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: var(--space-6);
        }
        .skeleton-card {
          height: 400px;
          background-color: var(--color-surface);
          border-radius: 12px;
          animation: pulse 1.5s infinite ease-in-out;
        }
        @keyframes pulse {
          0% { opacity: 0.6; }
          50% { opacity: 0.3; }
          100% { opacity: 0.6; }
        }
        @media (min-width: 600px) {
          .product-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 900px) {
          .product-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (min-width: 1200px) {
          .product-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        @media (max-width: 768px) {
          .shop-layout {
            flex-direction: column !important;
          }
          aside {
            width: 100% !important;
            position: static !important;
            margin-bottom: var(--space-6);
          }
          aside ul {
            flex-direction: row !important;
            flex-wrap: wrap;
            gap: 1rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Shop;
