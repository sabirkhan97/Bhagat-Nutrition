import { motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';

export function LoadingScreen() {
  return (
    <motion.div className="loading-screen" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.45 } }}>
      <div className="loading-brand">
        <BrandLogo />
      </div>
      <motion.div className="loading-dumbbell" animate={{ rotate: [-9, 9, -9], y: [0, -7, 0] }} transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}>
        <span /><i /><b /><i /><span />
      </motion.div>
      <div className="loading-copy">LOADING YOUR NEXT LEVEL<span className="loading-dots">...</span></div>
      <div className="loading-progress"><motion.span initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 0.9, ease: 'easeInOut' }} /></div>
    </motion.div>
  );
}
