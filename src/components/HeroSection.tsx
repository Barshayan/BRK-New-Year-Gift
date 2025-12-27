import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronDown } from 'lucide-react';
import profilePhoto from '@/assets/profile-photo.jpg';
import AnimatedBanner from './AnimatedBanner';

interface HeroSectionProps {
  onScrollToChallenge: () => void;
}

const HeroSection = ({ onScrollToChallenge }: HeroSectionProps) => {
  const [isGlowing, setIsGlowing] = useState(false);

  const playMagicSound = useCallback(() => {
    setIsGlowing(true);
    setTimeout(() => setIsGlowing(false), 600);
    
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    // Play a magical chime sequence
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    
    notes.forEach((freq, i) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = freq;
      oscillator.type = 'sine';
      
      const startTime = audioContext.currentTime + i * 0.12;
      gainNode.gain.setValueAtTime(0.15, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.5);
      
      oscillator.start(startTime);
      oscillator.stop(startTime + 0.5);
    });
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-4 py-20">
      {/* BRK Branding - Top Left */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="absolute top-4 left-4 md:top-6 md:left-6 z-20"
      >
        <span 
          className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary"
          style={{
            textShadow: '0 0 20px rgba(255, 215, 0, 0.4)'
          }}
        >
          BRK
        </span>
      </motion.div>

      {/* Animated Banner */}
      <div className="absolute top-16 md:top-20 left-0 right-0 z-10">
        <AnimatedBanner text="Wishing you a Happy New Year 2026 from BRK" />
      </div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 mt-20 md:mt-16 px-4"
      >
        {/* Profile photo - BIGGER for mobile, consistent across devices */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1, y: [0, -10, 0] }}
          transition={{ 
            scale: { duration: 0.6, delay: 0.2, type: "spring" },
            y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
          }}
          className="relative mx-auto mb-6"
        >
          {/* Outer glow ring */}
          <div className="absolute inset-0 w-60 h-60 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full bg-gradient-to-r from-primary via-accent to-primary opacity-60 blur-xl animate-pulse mx-auto" 
               style={{ left: '50%', transform: 'translateX(-50%)' }} />
          
          {/* Photo container - Bigger for desktop/tablet */}
          <div className="relative w-56 h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full p-1.5 mx-auto"
               style={{ background: 'linear-gradient(135deg, hsl(45, 100%, 50%), hsl(350, 60%, 65%), hsl(45, 100%, 50%))' }}>
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-background">
              <img 
                src={profilePhoto} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          {/* Sparkle decorations */}
          <motion.span
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute -top-2 -right-2 text-3xl"
          >
            ✨
          </motion.span>
          <motion.span
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            className="absolute -bottom-1 -left-3 text-2xl"
          >
            ⭐
          </motion.span>
        </motion.div>

        {/* Year badge - positioned above the glowing heading */}
        <div className="w-full flex justify-center mb-4 relative z-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 backdrop-blur-sm"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Happy New Year 2026</span>
            <Sparkles className="w-4 h-4 text-primary" />
          </motion.div>
        </div>
        {/* Main heading with multicolor moving glowing BORDER only */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative inline-block mb-4 md:mb-6 p-4 md:p-6"
        >
          {/* Multicolor moving glowing border - ONLY ON EDGES, inner is empty */}
          <div 
            className="absolute inset-0 rounded-2xl pointer-events-none animate-border-glow"
            style={{
              background: 'linear-gradient(90deg, #FFD700, #FF6B6B, #4ECDC4, #9B59B6, #FF6B6B, #FFD700)',
              backgroundSize: '300% 100%',
              padding: '4px',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude'
            }}
          />
          {/* Outer glow effect following the border */}
          <div 
            className="absolute -inset-1 rounded-2xl blur-xl opacity-60 pointer-events-none -z-10 animate-border-glow"
            style={{
              background: 'linear-gradient(90deg, #FFD700, #FF6B6B, #4ECDC4, #9B59B6, #FF6B6B, #FFD700)',
              backgroundSize: '300% 100%'
            }}
          />
          
          <h1
            onClick={playMagicSound}
            className="font-display text-4xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl font-bold cursor-pointer select-none relative z-10"
          >
            <motion.span 
              className="gold-text inline-block"
              animate={isGlowing ? {
                textShadow: '0 0 60px hsl(45, 100%, 70%), 0 0 100px hsl(45, 100%, 60%), 0 0 140px hsl(45, 80%, 50%)',
                scale: 1.1
              } : {}}
              transition={{ duration: 0.3 }}
            >
              Happy
            </motion.span>
            <br />
            <motion.span 
              className="gold-text inline-block"
              animate={isGlowing ? {
                textShadow: '0 0 60px hsl(45, 100%, 70%), 0 0 100px hsl(45, 100%, 60%), 0 0 140px hsl(45, 80%, 50%)',
                scale: 1.1
              } : {}}
              transition={{ duration: 0.3 }}
            >
              New Year!
            </motion.span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-md md:max-w-lg mx-auto mb-6 md:mb-8 px-4"
        >
          Celebrate the start of 2026 with an exciting gift reveal experience! 
          Complete challenges, spin the wheel, and win amazing prizes!
        </motion.p>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          onClick={onScrollToChallenge}
          className="group relative inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full overflow-hidden transition-all duration-300 hover:scale-105 glow-gold"
        >
          <span className="relative z-10">Start Your Journey</span>
          <span className="relative z-10 text-xl">🎁</span>
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-gold-light to-primary bg-[length:200%_100%] animate-shimmer" />
        </motion.button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-muted-foreground cursor-pointer"
          onClick={onScrollToChallenge}
        >
          <span className="text-sm">Scroll to begin</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
