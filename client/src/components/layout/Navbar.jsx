import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useState, useEffect } from 'react';
import CartDrawer from '../cart/CartDrawer';

const Navbar = () => {
  const { cartCount } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav 
        style={{
          position: 'sticky',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: 'var(--space-4) var(--space-8)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          transition: 'all 0.3s ease',
          backgroundColor: isScrolled ? 'rgba(0, 0, 0, 0.75)' : 'transparent',
          backdropFilter: isScrolled ? 'blur(12px)' : 'none',
          borderBottom: isScrolled ? '1px solid var(--color-border)' : '1px solid transparent',
        }}
      >
        <Link 
          to="/" 
          style={{ 
            fontSize: '1.5rem', 
            fontWeight: '900', 
            letterSpacing: '0.05em', 
            textTransform: 'uppercase',
            color: 'var(--color-text-primary)'
          }}
        >
          VØID STUDIO
        </Link>
        <div style={{ display: 'flex', gap: 'var(--space-6)', alignItems: 'center' }}>
          <Link 
            to="/shop" 
            style={{ 
              color: 'var(--color-text-primary)', 
              textTransform: 'uppercase', 
              fontSize: '0.875rem', 
              fontWeight: '500',
              letterSpacing: '0.1em'
            }}
          >
            Shop
          </Link>
          <button 
            onClick={() => setIsCartOpen(true)} 
            style={{ 
              color: 'var(--color-text-primary)', 
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              textTransform: 'uppercase',
              fontSize: '0.875rem',
              fontWeight: '500',
              letterSpacing: '0.1em',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            Cart 
            <span 
              style={{ 
                backgroundColor: 'var(--color-accent)', 
                color: 'var(--color-bg)', 
                borderRadius: '999px', 
                padding: '0.1rem 0.5rem', 
                fontSize: '0.75rem',
                fontWeight: 'bold'
              }}
            >
              {cartCount}
            </span>
          </button>
        </div>
      </nav>
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Navbar;
