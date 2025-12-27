import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import wheelCenterImage from '@/assets/wheel-center.png';
interface PrizeWheelProps {
  onComplete: (prize: string) => void;
}

const prizes = [
  { name: 'Smart TV', emoji: '📺', color: '#E53935' },
  { name: 'Mobile Phone', emoji: '📱', color: '#FF9800' },
  { name: 'Laptop', emoji: '💻', color: '#FDD835' },
  { name: 'Camera', emoji: '📷', color: '#43A047' },
  { name: 'Guitar', emoji: '🎸', color: '#1E88E5' },
  { name: 'Headphones', emoji: '🎧', color: '#7B1FA2' },
  { name: 'Smart Watch', emoji: '⌚', color: '#E91E63' },
  { name: 'Mystery Gift', emoji: '🎁', color: '#00ACC1' },
];

const PrizeWheel = ({ onComplete }: PrizeWheelProps) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winner, setWinner] = useState<typeof prizes[0] | null>(null);
  const [showResult, setShowResult] = useState(false);

  const playTickSound = useCallback(() => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.05);
  }, []);

  const playWinSound = useCallback(() => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    const frequencies = [523.25, 659.25, 783.99];
    
    frequencies.forEach((freq, i) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = freq;
      oscillator.type = 'sine';
      
      const startTime = audioContext.currentTime + i * 0.1;
      gainNode.gain.setValueAtTime(0.2, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.8);
      
      oscillator.start(startTime);
      oscillator.stop(startTime + 0.8);
    });
  }, []);

  const spinWheel = useCallback(() => {
    if (isSpinning) return;

    setIsSpinning(true);
    setShowResult(false);
    setWinner(null);

    const winnerIndex = Math.floor(Math.random() * prizes.length);
    const prize = prizes[winnerIndex];

    const segmentAngle = 360 / prizes.length;
    // Calculate rotation so the winning segment ends up at the top (pointer position)
    // Pointer is at top (270 degrees in standard coords, or -90)
    // Each segment starts at index * segmentAngle - 90 degrees
    // We want the middle of the winning segment to be at the top
    const prizeAngleCenter = winnerIndex * segmentAngle + segmentAngle / 2;
    // We need to rotate the wheel so prizeAngleCenter ends up at 0 (top/pointer)
    const targetAngle = 360 - prizeAngleCenter;
    const totalRotation = rotation + 360 * 5 + targetAngle;

    setRotation(totalRotation);

    let tickCount = 0;
    const maxTicks = 30;
    const tickInterval = setInterval(() => {
      playTickSound();
      tickCount++;
      if (tickCount >= maxTicks) {
        clearInterval(tickInterval);
      }
    }, 100);

    setTimeout(() => {
      setIsSpinning(false);
      setWinner(prize);
      setShowResult(true);
      playWinSound();

      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#FFD700', '#FFA500', '#FF6B6B'],
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#FFD700', '#FFA500', '#4ECDC4'],
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };

      frame();
      onComplete(prize.name);
    }, 5000);
  }, [isSpinning, rotation, playTickSound, playWinSound, onComplete]);

  const segmentAngle = 360 / prizes.length;

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center z-10 max-w-4xl mx-auto"
      >
        {/* Section title */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-4">
            <span className="text-sm font-medium text-primary">🎰 Prize Wheel</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            <span className="gold-text">Spin</span> & Win!
          </h2>
          <p className="text-muted-foreground">
            Test your luck and win an amazing prize!
          </p>
        </div>

        {/* Wheel container */}
        <div className="relative w-[320px] h-[320px] md:w-[450px] md:h-[450px] mx-auto mb-8">
          {/* Pointer */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20">
            <div className="w-0 h-0 border-l-[24px] border-r-[24px] border-t-[40px] border-l-transparent border-r-transparent border-t-primary drop-shadow-lg" />
          </div>

          {/* Outer glow ring */}
          <div className="absolute inset-[-20px] rounded-full bg-gradient-to-r from-primary/40 via-accent/40 to-primary/40 blur-2xl animate-pulse" />

          {/* Wheel border with lights */}
          <div className="absolute inset-[-12px] rounded-full border-[10px] border-primary shadow-[0_0_50px_hsl(45_100%_50%/0.5)]">
            {/* Light bulbs around the wheel */}
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 md:w-4 md:h-4 rounded-full bg-primary"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `rotate(${i * 18}deg) translateY(-170px) translateX(-50%)`,
                }}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.08 }}
              />
            ))}
          </div>

          {/* Wheel */}
          <motion.div
            className="relative w-full h-full rounded-full overflow-hidden shadow-2xl"
            animate={{ rotate: rotation }}
            transition={{ 
              duration: isSpinning ? 5 : 0, 
              ease: [0.32, 0.72, 0, 1] 
            }}
          >
            {/* SVG Wheel */}
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {prizes.map((prize, index) => {
                const startAngle = index * segmentAngle - 90;
                const endAngle = startAngle + segmentAngle;
                const startRad = (startAngle * Math.PI) / 180;
                const endRad = (endAngle * Math.PI) / 180;
                
                const x1 = 50 + 50 * Math.cos(startRad);
                const y1 = 50 + 50 * Math.sin(startRad);
                const x2 = 50 + 50 * Math.cos(endRad);
                const y2 = 50 + 50 * Math.sin(endRad);
                
                const largeArc = segmentAngle > 180 ? 1 : 0;
                
                const pathD = `M 50 50 L ${x1} ${y1} A 50 50 0 ${largeArc} 1 ${x2} ${y2} Z`;
                
                // Text position - moved closer to edge
                const midAngle = startAngle + segmentAngle / 2;
                const midRad = (midAngle * Math.PI) / 180;
                const emojiRadius = 38;
                const textRadius = 28;
                const emojiX = 50 + emojiRadius * Math.cos(midRad);
                const emojiY = 50 + emojiRadius * Math.sin(midRad);
                const textX = 50 + textRadius * Math.cos(midRad);
                const textY = 50 + textRadius * Math.sin(midRad);
                
                return (
                  <g key={prize.name}>
                    <path d={pathD} fill={prize.color} stroke="#1a1a2e" strokeWidth="0.3" />
                    {/* Emoji */}
                    <text
                      x={emojiX}
                      y={emojiY}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      transform={`rotate(${midAngle + 90}, ${emojiX}, ${emojiY})`}
                      style={{ fontSize: '6px' }}
                    >
                      {prize.emoji}
                    </text>
                    {/* Prize name */}
                    <text
                      x={textX}
                      y={textY}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      transform={`rotate(${midAngle + 90}, ${textX}, ${textY})`}
                      fill="white"
                      fontWeight="bold"
                      style={{ 
                        fontSize: '3.2px',
                        textShadow: '0 1px 3px rgba(0,0,0,0.9)',
                        filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.8))'
                      }}
                    >
                      {prize.name}
                    </text>
                  </g>
                );
              })}
              {/* Center circle with smiling person image */}
              <defs>
                <radialGradient id="centerGradient">
                  <stop offset="0%" stopColor="#3d3d54" />
                  <stop offset="100%" stopColor="#1a1a2e" />
                </radialGradient>
                <clipPath id="centerClip">
                  <circle cx="50" cy="50" r="13" />
                </clipPath>
              </defs>
              <circle cx="50" cy="50" r="14" fill="url(#centerGradient)" stroke="#FFD700" strokeWidth="1.5" />
              <image 
                href={wheelCenterImage}
                x="37"
                y="37"
                width="26"
                height="26"
                clipPath="url(#centerClip)"
                preserveAspectRatio="xMidYMid slice"
              />
            </svg>
          </motion.div>
        </div>

        {/* Spin button */}
        {!showResult && (
          <motion.button
            onClick={spinWheel}
            disabled={isSpinning}
            className={`px-12 py-5 rounded-full font-bold text-xl md:text-2xl transition-all duration-300 ${
              isSpinning
                ? 'bg-muted text-muted-foreground cursor-not-allowed'
                : 'bg-primary text-primary-foreground hover:scale-105 glow-gold animate-pulse-glow'
            }`}
            whileTap={!isSpinning ? { scale: 0.95 } : {}}
          >
            {isSpinning ? '🎰 Spinning...' : '🎯 SPIN NOW!'}
          </motion.button>
        )}

        {/* Winner announcement */}
        <AnimatePresence>
          {showResult && winner && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-8 md:p-10 rounded-2xl max-w-md mx-auto"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
                className="text-7xl md:text-8xl mb-4"
              >
                {winner.emoji}
              </motion.div>
              <h3 className="font-display text-3xl md:text-4xl font-bold mb-2">
                🎉 Congratulations! 🎉
              </h3>
              <p className="text-xl md:text-2xl">
                You won a <span className="gold-text font-bold">{winner.name}</span>!
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default PrizeWheel;
