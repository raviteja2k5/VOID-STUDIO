import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import MagneticButton from '../components/animations/MagneticButton';
import TextReveal from '../components/animations/TextReveal';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Left: Geometric/Gradient panel */}
      <motion.div 
        initial={{ x: '-100%' }}
        animate={{ x: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ flex: 1, background: 'linear-gradient(135deg, var(--color-bg), var(--color-surface-2))', position: 'relative', overflow: 'hidden' }}
      >
        <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'radial-gradient(circle at center, var(--color-accent) 0%, transparent 70%)', transform: 'scale(1.5)' }} />
      </motion.div>
      
      {/* Right: Form */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 'var(--space-12)' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}><TextReveal text="Welcome Back" /></h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-8)' }}>Please enter your details to sign in.</p>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', maxWidth: '400px' }}>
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
          
          <div className="input-group">
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
              placeholder=" "
              className="floating-input"
            />
            <label className="floating-label">Password</label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Link to="/forgot-password" style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>Forgot password?</Link>
          </div>

          <MagneticButton
            type="submit"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: 'var(--color-bg)',
              padding: '1rem',
              fontWeight: 'bold',
              borderRadius: '8px',
              textTransform: 'uppercase',
              marginTop: '1rem'
            }}
          >
            Sign In
          </MagneticButton>
        </form>
        
        <p style={{ marginTop: 'var(--space-6)', color: 'var(--color-text-secondary)' }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--color-text-primary)' }}>Sign up</Link>
        </p>
      </div>

      <style>{`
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
        .floating-input:not(:placeholder-shown) ~ .floating-label {
          top: 0.25rem;
          font-size: 0.75rem;
          color: var(--color-accent);
        }
      `}</style>
    </div>
  );
};

export default Login;
