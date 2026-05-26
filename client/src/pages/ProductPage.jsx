import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import TextReveal from '../components/animations/TextReveal';
import MagneticButton from '../components/animations/MagneticButton';
import { getProductBySlug } from '../api/productApi';
import { useCart } from '../context/CartContext';

const ProductPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await getProductBySlug(slug);
        if (data.data) {
          setProduct(data.data);
          if (data.data.sizes?.length) setSelectedSize(data.data.sizes[0]);
          if (data.data.colors?.length) setSelectedColor(data.data.colors[0]);
        } else {
          setError('Product not found');
        }
      } catch (err) {
        console.error(err);
        setError('Product not found');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--color-bg)' }} className="product-layout">
        <div style={{ flex: 1, backgroundColor: 'var(--color-surface)', height: '100vh' }} className="skeleton-pulse" />
        <div style={{ flex: 1, padding: 'var(--space-12) var(--space-8)', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div style={{ height: '80px', width: '80%', backgroundColor: 'var(--color-surface)' }} className="skeleton-pulse" />
          <div style={{ height: '40px', width: '30%', backgroundColor: 'var(--color-surface)' }} className="skeleton-pulse" />
          <div style={{ height: '120px', width: '100%', backgroundColor: 'var(--color-surface)' }} className="skeleton-pulse" />
          <div style={{ height: '60px', width: '60%', backgroundColor: 'var(--color-surface)' }} className="skeleton-pulse" />
        </div>
        <style>{`
          .skeleton-pulse {
            animation: pulse 1.5s infinite ease-in-out;
          }
          @keyframes pulse {
            0% { opacity: 0.6; }
            50% { opacity: 0.3; }
            100% { opacity: 0.6; }
          }
        `}</style>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div style={{ height: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundColor: 'var(--color-bg)' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--color-text-secondary)' }}>Product not found</h2>
        <button 
          onClick={() => navigate(-1)}
          style={{
            padding: '0.75rem 2rem',
            backgroundColor: 'var(--color-accent)',
            color: 'var(--color-bg)',
            border: 'none',
            borderRadius: '999px',
            fontWeight: 'bold',
            cursor: 'pointer',
            textTransform: 'uppercase'
          }}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--color-bg)' }} className="product-layout">
      {/* Left: Image Gallery */}
      <div style={{ flex: 1, backgroundColor: 'var(--color-surface)' }} className="product-image-container">
        <motion.img 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          src={product.images[0]?.url} 
          alt={product.name} 
          style={{ width: '100%', height: '100vh', objectFit: 'cover', position: 'sticky', top: 0 }}
        />
      </div>

      {/* Right: Product Details */}
      <div style={{ flex: 1, padding: 'var(--space-12) var(--space-8)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '1rem', lineHeight: 1.1 }}><TextReveal text={product.name} /></h1>
        
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: 'var(--space-4)' }}>
          <p style={{ fontSize: '2rem', fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>${product.price.toFixed(2)}</p>
          {product.compareAtPrice && (
            <p style={{ fontSize: '1.5rem', fontFamily: 'var(--font-mono)', color: 'var(--color-text-secondary)', textDecoration: 'line-through' }}>
              ${product.compareAtPrice.toFixed(2)}
            </p>
          )}
        </div>

        {/* Stock status */}
        {product.stock < 5 && product.stock > 0 && (
          <p style={{ color: 'var(--color-accent)', fontWeight: 'bold', marginBottom: 'var(--space-4)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Only {product.stock} left!
          </p>
        )}

        <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-6)', fontSize: '1.125rem', lineHeight: 1.6 }}>
          {product.description}
        </p>

        {/* Colors (mapped to text buttons) */}
        {product.colors?.length > 0 && (
          <div style={{ marginBottom: 'var(--space-4)' }}>
            <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Color</h4>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {product.colors.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  style={{
                    padding: '0.5rem 1rem',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px',
                    backgroundColor: selectedColor === color ? 'var(--color-text-primary)' : 'transparent',
                    color: selectedColor === color ? 'var(--color-bg)' : 'var(--color-text-primary)',
                    fontWeight: selectedColor === color ? 'bold' : 'normal',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    fontFamily: 'inherit'
                  }}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Sizes (pill buttons, default first, required) */}
        {product.sizes?.length > 0 && (
          <div style={{ marginBottom: 'var(--space-6)' }}>
            <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Size</h4>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  style={{
                    padding: '0.5rem 1rem',
                    border: '1px solid var(--color-border)',
                    borderRadius: '999px',
                    backgroundColor: selectedSize === size ? 'var(--color-text-primary)' : 'transparent',
                    color: selectedSize === size ? 'var(--color-bg)' : 'var(--color-text-primary)',
                    fontWeight: selectedSize === size ? 'bold' : 'normal',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    fontFamily: 'inherit'
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quantity and CTA */}
        <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
          <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--color-border)', borderRadius: '999px', padding: '0.5rem' }}>
            <button 
              style={{ padding: '0 1rem', color: 'var(--color-text-primary)', cursor: 'pointer', fontSize: '1.25rem' }} 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >
              -
            </button>
            <span style={{ minWidth: '2ch', textAlign: 'center', fontWeight: 'bold' }}>{quantity}</span>
            <button 
              style={{ padding: '0 1rem', color: 'var(--color-text-primary)', cursor: 'pointer', fontSize: '1.25rem' }} 
              onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
            >
              +
            </button>
          </div>
          
          <MagneticButton
            onClick={() => {
              if (!selectedSize) return; // Prevent adding if size is somehow empty
              addToCart(product, quantity, selectedSize, selectedColor);
            }}
            style={{
              flex: 1,
              backgroundColor: 'var(--color-accent)',
              color: 'var(--color-bg)',
              fontWeight: 'bold',
              fontSize: '1.125rem',
              borderRadius: '999px',
              textTransform: 'uppercase',
            }}
          >
            Add to Cart
          </MagneticButton>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .product-layout {
            flex-direction: column !important;
          }
          .product-image-container img {
            height: 60vh !important;
            position: static !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ProductPage;
