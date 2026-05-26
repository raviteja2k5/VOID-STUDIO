import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import MagneticButton from '../components/animations/MagneticButton';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [address1, setAddress1] = useState('');
  const [address2, setAddress2] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');
  const [country, setCountry] = useState('US');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const tax = cartTotal * 0.08;
  const grandTotal = cartTotal + tax;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!cart?.items?.length) {
      toast.error("Your cart is empty.");
      return;
    }
    toast.success("Order placed! We'll be in touch.");
    setTimeout(() => {
      clearCart();
      navigate('/');
    }, 2000);
  };

  if (!cart?.items?.length) {
    return (
      <div style={{ height: '70vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', backgroundColor: 'var(--color-bg)' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--color-text-secondary)' }}>Your cart is empty</h2>
        <Link to="/shop">
          <button 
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
            Go to Shop
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <form onSubmit={handleSubmit} className="checkout-form">
        {/* Contact Section */}
        <section className="form-section">
          <h2>CONTACT</h2>
          <div className="input-group">
            <input 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required 
              placeholder=" "
              className="floating-input"
            />
            <label className="floating-label">Email Address</label>
          </div>
        </section>

        {/* Shipping Section */}
        <section className="form-section">
          <h2>SHIPPING ADDRESS</h2>
          <div className="input-group">
            <input 
              type="text" 
              value={fullName} 
              onChange={e => setFullName(e.target.value)} 
              required 
              placeholder=" "
              className="floating-input"
            />
            <label className="floating-label">Full Name</label>
          </div>

          <div className="input-group">
            <input 
              type="text" 
              value={address1} 
              onChange={e => setAddress1(e.target.value)} 
              required 
              placeholder=" "
              className="floating-input"
            />
            <label className="floating-label">Address Line 1</label>
          </div>

          <div className="input-group">
            <input 
              type="text" 
              value={address2} 
              onChange={e => setAddress2(e.target.value)} 
              placeholder=" "
              className="floating-input"
            />
            <label className="floating-label">Address Line 2 (Optional)</label>
          </div>

          <div className="form-row">
            <div className="input-group flex-1">
              <input 
                type="text" 
                value={city} 
                onChange={e => setCity(e.target.value)} 
                required 
                placeholder=" "
                className="floating-input"
              />
              <label className="floating-label">City</label>
            </div>

            <div className="input-group flex-1">
              <input 
                type="text" 
                value={state} 
                onChange={e => setState(e.target.value)} 
                required 
                placeholder=" "
                className="floating-input"
              />
              <label className="floating-label">State / Province</label>
            </div>
          </div>

          <div className="form-row">
            <div className="input-group flex-1">
              <input 
                type="text" 
                value={zip} 
                onChange={e => setZip(e.target.value)} 
                required 
                placeholder=" "
                className="floating-input"
              />
              <label className="floating-label">Postal Code</label>
            </div>

            <div className="input-group flex-1">
              <select 
                value={country} 
                onChange={e => setCountry(e.target.value)} 
                className="floating-input select-input"
                required
              >
                <option value="US">United States</option>
                <option value="CA">Canada</option>
                <option value="GB">United Kingdom</option>
                <option value="AU">Australia</option>
                <option value="JP">Japan</option>
                <option value="DE">Germany</option>
                <option value="FR">France</option>
              </select>
              <label className="floating-label">Country</label>
            </div>
          </div>
        </section>

        {/* Payment Section */}
        <section className="form-section">
          <h2>PAYMENT</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--color-text-primary)' }}>
            <span>💳 Secure payment via Stripe</span>
          </div>

          <div className="input-group">
            <input 
              type="text" 
              value={cardNumber} 
              onChange={e => setCardNumber(e.target.value)} 
              required 
              placeholder="1234 5678 9012 3456"
              className="floating-input"
              maxLength="19"
            />
            <label className="floating-label">Card Number</label>
          </div>

          <div className="form-row">
            <div className="input-group flex-1">
              <input 
                type="text" 
                value={expiry} 
                onChange={e => setExpiry(e.target.value)} 
                required 
                placeholder="MM/YY"
                className="floating-input"
                maxLength="5"
              />
              <label className="floating-label">Expiry Date</label>
            </div>

            <div className="input-group flex-1">
              <input 
                type="password" 
                value={cvv} 
                onChange={e => setCvv(e.target.value)} 
                required 
                placeholder="CVV"
                className="floating-input"
                maxLength="4"
              />
              <label className="floating-label">CVV</label>
            </div>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
            This is a demo — no real charges will be made.
          </p>
        </section>

        <MagneticButton
          type="submit"
          style={{
            width: '100%',
            padding: '1.25rem',
            backgroundColor: 'var(--color-accent)',
            color: 'var(--color-bg)',
            fontWeight: 'bold',
            fontSize: '1.125rem',
            textTransform: 'uppercase',
            borderRadius: '8px',
            marginTop: '2rem',
          }}
        >
          Place Order →
        </MagneticButton>
      </form>

      {/* Right Column: Order Summary */}
      <aside className="order-summary">
        <h2>ORDER SUMMARY</h2>
        <div className="summary-items">
          {cart.items.map((item, index) => (
            <div key={index} className="summary-item">
              <img src={item.productDetails?.images?.[0]?.url || ''} alt={item.productDetails?.name || 'Product'} />
              <div className="item-details">
                <h4>{item.productDetails?.name || 'Product Name'}</h4>
                <p>Size: {item.size} | Qty: {item.quantity}</p>
              </div>
              <span className="item-price">${(item.priceAtAdd * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="summary-totals">
          <div className="totals-row">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="totals-row">
            <span>Shipping</span>
            <span style={{ color: 'var(--color-accent)' }}>FREE</span>
          </div>
          <div className="totals-row">
            <span>Tax (8%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="divider-line" />
          <div className="totals-row total-grand">
            <span>Total</span>
            <span>${grandTotal.toFixed(2)}</span>
          </div>
        </div>
      </aside>

      <style>{`
        .checkout-container {
          display: flex;
          max-width: 1200px;
          margin: 0 auto;
          padding: var(--space-12) var(--space-8);
          gap: var(--space-12);
        }
        .checkout-form {
          flex: 3;
          display: flex;
          flex-direction: column;
          gap: var(--space-8);
        }
        .order-summary {
          flex: 2;
          background-color: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 16px;
          padding: var(--space-6);
          height: fit-content;
          position: sticky;
          top: 100px;
        }
        .form-section {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }
        .form-section h2, .order-summary h2 {
          font-size: 1.25rem;
          letter-spacing: 0.1em;
          border-bottom: 1px solid var(--color-border);
          padding-bottom: 0.5rem;
          margin-bottom: 1rem;
        }
        .form-row {
          display: flex;
          gap: var(--space-4);
        }
        .flex-1 {
          flex: 1;
        }
        .input-group {
          position: relative;
        }
        .floating-input {
          width: 100%;
          padding: 1.5rem 1rem 0.5rem;
          background-color: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 8px;
          color: var(--color-text-primary);
          font-family: inherit;
          font-size: 1rem;
          outline: none;
          transition: border-color 0.2s;
        }
        .floating-input:focus {
          border-color: var(--color-accent);
        }
        .floating-label {
          position: absolute;
          left: 1rem;
          top: 1rem;
          color: var(--color-text-secondary);
          transition: 0.2s ease all;
          pointer-events: none;
        }
        .floating-input:focus ~ .floating-label,
        .floating-input:not(:placeholder-shown) ~ .floating-label,
        .select-input ~ .floating-label {
          top: 0.25rem;
          font-size: 0.75rem;
          color: var(--color-accent);
        }
        .select-input {
          padding-top: 1.5rem;
          cursor: pointer;
        }
        .summary-items {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          max-height: 400px;
          overflow-y: auto;
          margin-bottom: var(--space-6);
        }
        .summary-item {
          display: flex;
          gap: 1rem;
          align-items: center;
        }
        .summary-item img {
          width: 50px;
          height: 50px;
          object-fit: cover;
          border-radius: 8px;
        }
        .item-details {
          flex: 1;
        }
        .item-details h4 {
          font-size: 0.95rem;
          margin-bottom: 0.15rem;
        }
        .item-details p {
          font-size: 0.8rem;
          color: var(--color-text-secondary);
        }
        .item-price {
          font-family: var(--font-mono);
          font-weight: bold;
        }
        .summary-totals {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          border-top: 1px solid var(--color-border);
          padding-top: var(--space-4);
        }
        .totals-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.95rem;
          color: var(--color-text-secondary);
        }
        .divider-line {
          height: 1px;
          background-color: var(--color-border);
          margin: 0.5rem 0;
        }
        .total-grand {
          font-size: 1.25rem;
          font-weight: bold;
          color: var(--color-text-primary);
        }
        @media (max-width: 900px) {
          .checkout-container {
            flex-direction: column;
          }
          .order-summary {
            position: static;
          }
        }
      `}</style>
    </div>
  );
};

export default Checkout;
