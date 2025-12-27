import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Lock, Unlock, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ClickChallengeProps {
  onComplete: () => void;
}

const messages = [
  { emoji: "🎁", text: "Great start! Keep going..." },
  { emoji: "✨", text: "You're doing amazing!" },
  { emoji: "🎉", text: "Halfway there!" },
  { emoji: "🎊", text: "Almost unlocked!" },
  { emoji: "🎆", text: "UNLOCKED! Spin the wheel!" },
];

const ClickChallenge = ({ onComplete }: ClickChallengeProps) => {
  const [clickCount, setClickCount] = useState(0);
  const [isShaking, setIsShaking] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);

  const playSound = useCallback((index: number) => {
    // Create audio context for sound effects
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Different frequencies for each click
    const frequencies = [400, 500, 600, 700, 880];
    oscillator.frequency.value = frequencies[index];
    oscillator.type = index === 4 ? 'sine' : 'triangle';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + (index === 4 ? 0.5 : 0.15));
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + (index === 4 ? 0.5 : 0.15));
  }, []);

  const createHearts = useCallback((buttonRect: DOMRect) => {
    // Create heart particles from the boundary edges of the button
    for (let i = 0; i < 12; i++) {
      const heart = document.createElement('div');
      heart.innerHTML = '❤️';
      heart.style.position = 'fixed';
      heart.style.fontSize = `${20 + Math.random() * 12}px`;
      heart.style.pointerEvents = 'none';
      heart.style.zIndex = '9999';
      
      // Start from the boundary/edge of the button
      const angle = (i / 12) * Math.PI * 2;
      const halfWidth = buttonRect.width / 2;
      const halfHeight = buttonRect.height / 2;
      const centerX = buttonRect.left + halfWidth;
      const centerY = buttonRect.top + halfHeight;
      
      // Calculate starting position on the boundary
      const startX = centerX + Math.cos(angle) * halfWidth;
      const startY = centerY + Math.sin(angle) * halfHeight;
      
      heart.style.left = `${startX}px`;
      heart.style.top = `${startY}px`;
      heart.style.transition = 'all 1.2s ease-out';
      heart.style.opacity = '1';
      
      document.body.appendChild(heart);
      
      // Animate outward from the boundary
      const distance = 100 + Math.random() * 60;
      requestAnimationFrame(() => {
        heart.style.left = `${startX + Math.cos(angle) * distance}px`;
        heart.style.top = `${startY + Math.sin(angle) * distance - 40}px`;
        heart.style.opacity = '0';
        heart.style.transform = 'scale(1.8) rotate(20deg)';
      });
      
      // Remove after animation
      setTimeout(() => heart.remove(), 1200);
    }
  }, []);

  const handleClick = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    if (isUnlocked) return;

    const buttonRect = e.currentTarget.getBoundingClientRect();
    const newCount = clickCount + 1;
    setClickCount(newCount);
    setIsShaking(true);
    
    playSound(newCount - 1);
    createHearts(buttonRect);

    setTimeout(() => setIsShaking(false), 500);

    if (newCount === 5) {
      setIsUnlocked(true);
      
      // Celebration confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FFD700', '#FFA500', '#FF6B6B', '#4ECDC4', '#9B59B6'],
      });

      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#FFD700', '#FFA500'],
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#FFD700', '#FFA500'],
        });
      }, 200);

      setTimeout(onComplete, 1500);
    }
  }, [clickCount, isUnlocked, playSound, createHearts, onComplete]);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center z-10 max-w-2xl mx-auto"
      >
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 mb-4">
            <span className="text-sm font-medium text-accent">Challenge #1</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            <span className="gold-text">Unlock</span> Your Gift
          </h2>
          <p className="text-muted-foreground">
            Click the gift box 5 times to unlock the prize wheel!
          </p>
        </motion.div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2 text-sm text-muted-foreground">
            <span>Progress</span>
            <span>{clickCount}/5</span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(clickCount / 5) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Gift box button */}
        <motion.button
          onClick={handleClick}
          disabled={isUnlocked}
          className={`relative w-48 h-48 md:w-56 md:h-56 mx-auto mb-8 rounded-2xl transition-all duration-300 ${
            isShaking ? 'animate-shake' : ''
          } ${isUnlocked ? 'cursor-default' : 'cursor-pointer hover:scale-105'}`}
          whileTap={!isUnlocked ? { scale: 0.95 } : {}}
        >
          {/* Glow effect */}
          <div className={`absolute inset-0 rounded-2xl transition-all duration-500 ${
            isUnlocked 
              ? 'bg-primary/30 shadow-[0_0_60px_hsl(45_100%_50%/0.6)]' 
              : 'bg-primary/10 shadow-[0_0_30px_hsl(45_100%_50%/0.3)]'
          }`} />
          
          {/* Box content */}
          <div className={`relative z-10 w-full h-full rounded-2xl border-2 flex flex-col items-center justify-center transition-all duration-300 ${
            isUnlocked 
              ? 'border-primary bg-gradient-to-br from-primary/20 to-accent/20' 
              : 'border-primary/50 bg-card/80 backdrop-blur'
          }`}>
            <AnimatePresence mode="wait">
              {isUnlocked ? (
                <motion.div
                  key="unlocked"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  className="flex flex-col items-center gap-2"
                >
                  <Unlock className="w-16 h-16 text-primary" />
                  <span className="text-lg font-semibold text-primary">Unlocked!</span>
                </motion.div>
              ) : (
                <motion.div
                  key="locked"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex flex-col items-center gap-2"
                >
                  <Gift className={`w-16 h-16 transition-colors ${clickCount > 0 ? 'text-primary' : 'text-muted-foreground'}`} />
                  <Lock className={`w-6 h-6 transition-colors ${clickCount > 0 ? 'text-primary/60' : 'text-muted-foreground/60'}`} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Click ripple indicators */}
            <div className="absolute -bottom-2 flex gap-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i < clickCount ? 'bg-primary' : 'bg-muted'
                  }`}
                  animate={i < clickCount ? { scale: [1, 1.3, 1] } : {}}
                />
              ))}
            </div>
          </div>
        </motion.button>

        {/* Message display */}
        <AnimatePresence mode="wait">
          {clickCount > 0 && (
            <motion.div
              key={clickCount}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center justify-center gap-2 text-lg"
            >
              <span className="text-2xl">{messages[clickCount - 1].emoji}</span>
              <span className={isUnlocked ? 'gold-text font-semibold' : 'text-foreground'}>
                {messages[clickCount - 1].text}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {!isUnlocked && clickCount === 0 && (
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-muted-foreground flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Tap the gift to begin
            <Sparkles className="w-4 h-4" />
          </motion.p>
        )}
      </motion.div>
    </section>
  );
};

export default ClickChallenge;
