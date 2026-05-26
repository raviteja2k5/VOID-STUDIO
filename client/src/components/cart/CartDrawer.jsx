import { motion, AnimatePresence } from 'framer-motion';
import MagneticButton from '../animations/MagneticButton';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cart, cartTotal, removeFromCart } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'var(--color-bg)',
              backdropFilter: 'blur(10px)',
              zIndex: 9000,
            }}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              maxWidth: '400px',
              backgroundColor: 'var(--color-surface)',
              borderLeft: '1px solid var(--color-border)',
              zIndex: 9001,
              padding: 'var(--space-6)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
              <h2 style={{ fontSize: '2rem' }}>Your Cart ({cart?.items?.length || 0})</h2>
              <button 
                onClick={onClose} 
                style={{ fontSize: '1.5rem', color: 'var(--color-text-secondary)', padding: '0.5rem' }}
              >
                ✕
              </button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {!cart?.items?.length ? (
                <p style={{ color: 'var(--color-text-secondary)' }}>Your cart is currently empty.</p>
              ) : (
                cart.items.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1rem' }}
                  >
                    <img 
                      src={item.productDetails?.images?.[0]?.url || ''} 
                      alt={item.productDetails?.name || 'Product'} 
                      style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }}
                    />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{item.productDetails?.name || 'Product Name'}</h4>
                      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                        {item.color} / {item.size} <br/>
                        Qty: {item.quantity}
                      </p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                        <span style={{ fontWeight: 'bold' }}>${(item.priceAtAdd * item.quantity).toFixed(2)}</span>
                        <button 
                          onClick={() => removeFromCart(index)}
                          style={{ color: 'var(--color-text-secondary)', fontSize: '0.75rem', textDecoration: 'underline' }}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            <div style={{ marginTop: 'auto', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-4)', fontSize: '1.25rem' }}>
                <span>Subtotal</span>
                <span>${(cartTotal || 0).toFixed(2)}</span>
              </div>
              <Link to="/checkout" onClick={onClose} style={{ display: 'block', width: '100%' }}>
                <MagneticButton
                  style={{
                    width: '100%',
                    padding: '1.25rem',
                    backgroundColor: 'var(--color-accent)',
                    color: 'var(--color-bg)',
                    fontWeight: 'bold',
                    fontSize: '1.125rem',
                    textTransform: 'uppercase',
                    borderRadius: '8px',
                    display: 'flex',
                  }}
                >
                  Proceed to Checkout
                </MagneticButton>
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
