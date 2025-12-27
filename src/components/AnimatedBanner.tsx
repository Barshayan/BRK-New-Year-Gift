import { motion } from 'framer-motion';

interface AnimatedBannerProps {
  text: string;
}

const AnimatedBanner = ({ text }: AnimatedBannerProps) => {
  return (
    <div className="overflow-hidden py-2 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 backdrop-blur-sm">
      <motion.div
        animate={{ x: ['100%', '-100%'] }}
        transition={{ 
          duration: 15, 
          repeat: Infinity, 
          ease: 'linear' 
        }}
        className="whitespace-nowrap flex items-center gap-4"
      >
        {[...Array(3)].map((_, i) => (
          <span 
            key={i}
            className="inline-flex items-center gap-3 px-8 text-lg md:text-xl font-semibold"
            style={{
              background: 'linear-gradient(90deg, #FFD700, #FF6B6B, #4ECDC4, #9B59B6, #FFD700)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              animation: 'gradient-shift 3s linear infinite'
            }}
          >
            ✨ {text} ✨
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default AnimatedBanner;
