import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import AnimatedBanner from './AnimatedBanner';

const Footer = () => {
  return (
    <footer className="py-8 md:py-12 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center max-w-2xl mx-auto px-4"
      >
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-primary" />
          <span className="font-display text-xl md:text-2xl gold-text">Happy New Year 2026</span>
          <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-primary" />
        </div>
        
        <p className="text-muted-foreground text-base md:text-lg flex items-center justify-center gap-2">
          Made with <Heart className="w-4 h-4 md:w-5 md:h-5 text-accent fill-accent animate-pulse" /> from{' '}
          <span className="font-display font-bold text-lg md:text-xl text-primary">
            BRK
          </span>
        </p>
        
        <div className="mt-4 md:mt-6 flex justify-center gap-3 md:gap-4 text-xl md:text-2xl">
          <motion.span
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🎊
          </motion.span>
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
          >
            ✨
          </motion.span>
          <motion.span
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
          >
            🎉
          </motion.span>
        </div>
      </motion.div>

      {/* Animated Banner at the very bottom */}
      <div className="mt-6 md:mt-8">
        <AnimatedBanner text="Wishing you a Happy New Year 2026 from BRK" />
      </div>
    </footer>
  );
};

export default Footer;
