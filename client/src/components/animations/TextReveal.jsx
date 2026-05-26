import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const TextReveal = ({ text, className }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  const words = text.split(' ');

  return (
    <span ref={ref} className={className} style={{ display: 'inline-flex', flexWrap: 'wrap' }}>
      {words.map((word, i) => (
        <span
          key={i}
          style={{
            overflow: 'hidden',
            display: 'inline-block',
            marginRight: '0.25em',
            paddingBottom: '0.1em'
          }}
        >
          <motion.span
            style={{ display: 'inline-block' }}
            initial={{ y: '100%' }}
            animate={isInView ? { y: 0 } : { y: '100%' }}
            transition={{
              duration: 0.5,
              ease: [0.16, 1, 0.3, 1], // ease-out-expo
              delay: i * 0.05,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

export default TextReveal;
