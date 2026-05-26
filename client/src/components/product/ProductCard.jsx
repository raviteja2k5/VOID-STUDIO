import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import MagneticButton from '../animations/MagneticButton';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent navigating to the link
    addToCart(product, 1, product.sizes?.[0] || '', product.colors?.[0] || '');
  };

  return (
    <motion.div
      className="product-card"
      whileHover={{ y: -12, boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={{
        backgroundColor: 'var(--color-surface)',
        borderRadius: '12px',
        overflow: 'hidden',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Link to={`/products/${product.slug}`} style={{ position: 'relative', overflow: 'hidden', display: 'block', paddingTop: '120%' }}>
        <motion.img
          src={product.images[0]?.url}
          alt={product.images[0]?.alt || product.name}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
        <div
          style={{
            position: 'absolute',
            top: '1rem',
            left: '1rem',
            backgroundColor: 'var(--color-bg)',
            color: 'var(--color-text-primary)',
            padding: '0.25rem 0.75rem',
            borderRadius: '999px',
            fontSize: '0.75rem',
            fontWeight: '500',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
          }}
        >
          {product.category}
        </div>
      </Link>
      
      <div style={{ padding: 'var(--space-3)', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <Link to={`/products/${product.slug}`}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{product.name}</h3>
          </Link>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', fontWeight: 'bold' }}>
              ${product.price.toFixed(2)}
            </p>
            {product.compareAtPrice && (
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.75rem', textDecoration: 'line-through', opacity: 0.7 }}>
                ${product.compareAtPrice.toFixed(2)}
              </p>
            )}
          </div>
        </div>
        
        <div style={{ marginTop: 'var(--space-3)', overflow: 'hidden' }}>
          <MagneticButton
            onClick={handleAddToCart}
            style={{
              width: '100%',
              padding: '0.75rem',
              backgroundColor: 'var(--color-accent)',
              color: 'var(--color-bg)',
              fontWeight: '700',
              borderRadius: '8px',
            }}
            whileHover={{ y: 0, opacity: 1 }}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="add-to-cart-btn"
          >
            Add to Cart
          </MagneticButton>
        </div>
      </div>
      
      <style>{`
        .product-card .add-to-cart-btn {
          transform: translateY(100%);
          opacity: 0;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s ease;
        }
        .product-card:hover .add-to-cart-btn {
          transform: translateY(0);
          opacity: 1;
        }
      `}</style>
    </motion.div>
  );
};

export default ProductCard;
