import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DynamicBackground from '@/components/DynamicBackground';
import HeroSection from '@/components/HeroSection';
import ClickChallenge from '@/components/ClickChallenge';
import PrizeWheel from '@/components/PrizeWheel';
import PromiseSection from '@/components/PromiseSection';
import MessageSection from '@/components/MessageSection';
import Footer from '@/components/Footer';

const Index = () => {
  const [challengeComplete, setChallengeComplete] = useState(false);
  const [wonPrize, setWonPrize] = useState<string | null>(null);
  
  const challengeRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);

  const scrollToChallenge = useCallback(() => {
    challengeRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleChallengeComplete = useCallback(() => {
    setChallengeComplete(true);
    setTimeout(() => {
      wheelRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 500);
  }, []);

  const handleWheelComplete = useCallback((prize: string) => {
    setWonPrize(prize);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Dynamic animated background */}
      <DynamicBackground />

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <HeroSection onScrollToChallenge={scrollToChallenge} />

        {/* Click Challenge Section */}
        <div ref={challengeRef}>
          <ClickChallenge onComplete={handleChallengeComplete} />
        </div>

        {/* Prize Wheel Section */}
        <AnimatePresence>
          {challengeComplete && (
            <motion.div
              ref={wheelRef}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <PrizeWheel onComplete={handleWheelComplete} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Promise Section */}
        <AnimatePresence>
          {wonPrize && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <PromiseSection />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Message Section */}
        <AnimatePresence>
          {wonPrize && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <MessageSection />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default Index;
