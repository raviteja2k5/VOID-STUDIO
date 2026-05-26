import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import TextReveal from '../components/animations/TextReveal';
import MagneticButton from '../components/animations/MagneticButton';
import ProductCard from '../components/product/ProductCard';
import { getFeaturedProducts, getProducts } from '../api/productApi';

const CountingNumber = ({ endValue, suffix = '', duration = 1.5 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    const end = parseInt(endValue, 10);
    if (isNaN(end)) {
      setCount(endValue);
      return;
    }

    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [isInView, endValue, duration]);

  return <span ref={ref}>{isNaN(parseInt(endValue, 10)) ? endValue : `${count}${suffix}`}</span>;
};

const Home = () => {
  const horizontalScrollRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: horizontalScrollRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-65%']);

  const [featured, setFeatured] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);
  const [loadingNew, setLoadingNew] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [featuredRes, newRes] = await Promise.all([
          getFeaturedProducts(),
          getProducts({ sort: 'newest', limit: 6 })
        ]);
        setFeatured(featuredRes.data.data);
        setNewArrivals(newRes.data.data);
      } catch (err) {
        console.error(err);
        setError('Could not load products');
      } finally {
        setLoadingFeatured(false);
        setLoadingNew(false);
      }
    };
    fetchHomeData();
  }, []);

  return (
    <div style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text-primary)' }}>
      {/* Hero Section */}
      <section style={{ height: '90vh', display: 'flex', alignItems: 'center', padding: '0 var(--space-8)' }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ 
            fontSize: '10vw', 
            letterSpacing: '-0.04em', 
            textTransform: 'uppercase', 
            fontWeight: 800,
            lineHeight: 0.9,
            marginBottom: 'var(--space-4)'
          }}>
            <TextReveal text="WEAR" /><br/>
            <TextReveal text="THE" /><br/>
            <TextReveal text="VOID" />
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
          >
            <p style={{ color: 'var(--color-text-secondary)', maxWidth: '400px', marginBottom: 'var(--space-6)', fontSize: '1.125rem' }}>
              VØID STUDIO. High-end minimal silhouettes designed to define. Wear the void.
            </p>
            <Link to="/shop">
              <MagneticButton
                style={{
                  backgroundColor: 'var(--color-accent)',
                  color: 'var(--color-bg)',
                  padding: '1rem 2.5rem',
                  fontSize: '1.25rem',
                  fontWeight: 'bold',
                  borderRadius: '999px',
                  textTransform: 'uppercase',
                }}
              >
                Shop Now
              </MagneticButton>
            </Link>
          </motion.div>
        </div>
        <div style={{ flex: 1, height: '80%', position: 'relative', overflow: 'hidden', borderRadius: '24px' }}>
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop" 
            alt="Hero Fashion" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
          />
        </div>
      </section>

      {/* Marquee Section */}
      <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', padding: 'var(--space-4) 0', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ ease: 'linear', duration: 25, repeat: Infinity }}
          style={{ display: 'inline-block', fontSize: '2rem', fontWeight: 500, letterSpacing: '0.05em' }}
        >
          VØID STUDIO • WEAR THE VOID • SUSTAINABLY DESIGNED • SHIPPED GLOBALLY • VØID STUDIO • WEAR THE VOID • SUSTAINABLY DESIGNED • SHIPPED GLOBALLY •
        </motion.div>
      </div>

      {/* Horizontal Scroll Featured Section */}
      <section ref={horizontalScrollRef} style={{ height: '170vh', position: 'relative' }}>
        <div style={{ position: 'sticky', top: 0, height: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
          <motion.div style={{ x, display: 'flex', gap: 'var(--space-6)', padding: '0 var(--space-8)', alignItems: 'center' }}>
            <div style={{ width: '400px', flexShrink: 0, paddingRight: 'var(--space-8)' }}>
              <h2 style={{ fontSize: '4rem', marginBottom: '1rem', lineHeight: 1.1 }}><TextReveal text="FEATURED drops" /></h2>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.125rem' }}>Carefully curated essential silhouettes. Scroll to explore.</p>
            </div>
            
            {loadingFeatured ? (
              Array(3).fill(null).map((_, idx) => (
                <div key={idx} className="skeleton-card" />
              ))
            ) : error ? (
              <div style={{ fontSize: '1.5rem', color: 'var(--color-accent)' }}>{error}</div>
            ) : (
              featured.map((product) => (
                <div key={product._id} style={{ width: '350px', flexShrink: 0 }}>
                  <ProductCard product={product} />
                </div>
              ))
            )}
          </motion.div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section style={{ padding: 'var(--space-12) var(--space-8)' }}>
        <h2 style={{ fontSize: '3.5rem', marginBottom: 'var(--space-8)', letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
          <TextReveal text="NEW ARRIVALS" />
        </h2>
        {loadingNew ? (
          <div style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>
        ) : (
          <div className="arrivals-grid">
            {newArrivals.map((product, idx) => {
              const cardClass = idx === 0 ? 'card-large' : 'card-normal';
              return (
                <motion.div 
                  key={product._id}
                  className={`arrival-card ${cardClass}`}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.4 }}
                >
                  <Link to={`/products/${product.slug}`} style={{ display: 'block', height: '100%', position: 'relative' }}>
                    <img src={product.images[0]?.url} alt={product.name} />
                    <div className="card-overlay">
                      <div className="tag">{product.category}</div>
                      <div className="info">
                        <h3>{product.name}</h3>
                        <p>${product.price}</p>
                      </div>
                      <span className="view-btn">View Product</span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      {/* Stats Strip */}
      <section id="about-stats" style={{ backgroundColor: '#111', padding: 'var(--space-12) 0', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-around', alignItems: 'center', textAlign: 'center' }}>
          <div className="stat-item">
            <h3><CountingNumber endValue={20} suffix="+" /></h3>
            <p>PRODUCTS</p>
          </div>
          <div className="divider" />
          <div className="stat-item">
            <h3><CountingNumber endValue={4} /></h3>
            <p>CATEGORIES</p>
          </div>
          <div className="divider" />
          <div className="stat-item">
            <h3><CountingNumber endValue="FREE" /></h3>
            <p>WORLDWIDE SHIPPING</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: 'var(--space-12) var(--space-8)' }}>
        <h2 style={{ fontSize: '3.5rem', marginBottom: 'var(--space-8)', textAlign: 'center', textTransform: 'uppercase' }}>
          <TextReveal text="WHAT THEY SAY" />
        </h2>
        <div style={{ display: 'flex', gap: 'var(--space-6)', flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { quote: "The quality is unlike anything I've found at this price point.", author: "Alex K., New York" },
            { quote: "VØID STUDIO pieces are the backbone of my entire wardrobe.", author: "Mia T., London" },
            { quote: "Arrived faster than expected, packaging was immaculate.", author: "Jordan L., Tokyo" }
          ].map((t, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              style={{
                flex: '1 1 300px',
                maxWidth: '380px',
                backgroundColor: '#1a1a1a',
                padding: 'var(--space-6)',
                borderRadius: '16px',
                border: '1px solid var(--color-border)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '220px'
              }}
            >
              <span style={{ fontSize: '4rem', color: 'var(--color-accent)', lineHeight: 0.5, fontFamily: 'serif' }}>“</span>
              <p style={{ fontSize: '1.125rem', color: 'var(--color-text-primary)', marginBottom: 'var(--space-4)', fontStyle: 'italic' }}>{t.quote}</p>
              <h4 style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>— {t.author}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section style={{ backgroundColor: '#c8ff00', color: '#000', padding: 'var(--space-12) var(--space-8)', textAlign: 'center' }}>
        <h2 style={{ fontSize: '4.5rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: 'var(--space-2)' }}>JOIN THE VOID</h2>
        <p style={{ fontSize: '1.25rem', marginBottom: 'var(--space-6)', fontWeight: 500 }}>New drops, editorial lookbooks, zero spam.</p>
        <form style={{ display: 'flex', justifyContent: 'center', gap: '1rem', maxWidth: '500px', margin: '0 auto' }} onSubmit={e => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="your@email.com" 
            style={{
              flex: 1,
              padding: '1rem 1.5rem',
              borderRadius: '999px',
              border: 'none',
              backgroundColor: '#000',
              color: '#fff',
              outline: 'none',
              fontSize: '1rem'
            }}
          />
          <button 
            type="submit" 
            style={{
              padding: '1rem 2rem',
              borderRadius: '999px',
              border: 'none',
              backgroundColor: '#fff',
              color: '#000',
              fontWeight: 'bold',
              cursor: 'pointer',
              textTransform: 'uppercase',
              fontSize: '1rem'
            }}
          >
            Subscribe
          </button>
        </form>
      </section>

      <style>{`
        .skeleton-card {
          width: 350px;
          height: 480px;
          background-color: var(--color-surface);
          border-radius: 12px;
          animation: pulse 1.5s infinite ease-in-out;
          flex-shrink: 0;
        }
        @keyframes pulse {
          0% { opacity: 0.6; }
          50% { opacity: 0.3; }
          100% { opacity: 0.6; }
        }
        .arrivals-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-gap: var(--space-6);
          grid-auto-flow: dense;
        }
        .arrival-card {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          background-color: var(--color-surface);
          border: 1px solid var(--color-border);
        }
        .card-large {
          grid-column: span 2;
          grid-row: span 2;
          height: 600px;
        }
        .card-normal {
          height: 288px;
        }
        .arrival-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .arrival-card:hover img {
          transform: scale(1.03);
        }
        .card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(0deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 60%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: var(--space-4);
          opacity: 0.9;
        }
        .card-overlay .tag {
          position: absolute;
          top: var(--space-4);
          left: var(--space-4);
          background-color: rgba(255,255,255,0.1);
          backdrop-filter: blur(4px);
          padding: 0.25rem 0.75rem;
          border-radius: 999px;
          font-size: 0.75rem;
          text-transform: uppercase;
        }
        .card-overlay .info h3 {
          font-size: 1.5rem;
          margin-bottom: 0.25rem;
          color: #fff;
        }
        .card-overlay .info p {
          color: var(--color-accent);
          font-weight: bold;
        }
        .card-overlay .view-btn {
          position: absolute;
          right: var(--space-4);
          bottom: var(--space-4);
          background-color: var(--color-accent);
          color: #000;
          padding: 0.5rem 1rem;
          border-radius: 999px;
          font-size: 0.875rem;
          font-weight: bold;
          opacity: 0;
          transform: translateY(10px);
          transition: all 0.3s ease;
        }
        .arrival-card:hover .view-btn {
          opacity: 1;
          transform: translateY(0);
        }
        .stat-item h3 {
          font-size: 4rem;
          font-family: var(--font-mono);
          color: var(--color-accent);
          line-height: 1;
          margin-bottom: 0.5rem;
        }
        .stat-item p {
          color: var(--color-text-secondary);
          font-size: 0.875rem;
          letter-spacing: 0.1em;
        }
        .divider {
          width: 1px;
          height: 60px;
          background-color: var(--color-border);
        }
        @media (max-width: 900px) {
          .arrivals-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .card-large {
            grid-column: span 2;
            height: 400px;
          }
          .divider {
            display: none;
          }
          #about-stats div {
            flex-direction: column;
            gap: 2rem;
          }
        }
        @media (max-width: 600px) {
          .arrivals-grid {
            grid-template-columns: 1fr;
          }
          .card-large {
            grid-column: span 1;
            height: 300px;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
