import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Stamp, Sparkles, Heart, User } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabase';
import { promiseSchema } from '@/lib/validations';

const suggestions = [
  "Learn something new every month",
  "Be more grateful daily",
  "Take better care of my health",
  "Spend more time with loved ones",
  "Read 12 books this year",
  "Travel to a new place",
];

const PromiseSection = () => {
  const [name, setName] = useState('');
  const [promise, setPromise] = useState('');
  const [isSealed, setIsSealed] = useState(false);
  const [showStamp, setShowStamp] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const playSealSound = useCallback(() => {
    const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 150;
    oscillator.type = 'square';
    
    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
  }, []);

  const handleSeal = async () => {
    // Validate input
    const result = promiseSchema.safeParse({ name, promise });
    
    if (!result.success) {
      const firstError = result.error.errors[0];
      toast.error(firstError.message);
      return;
    }

    setIsSubmitting(true);
    setShowStamp(true);
    playSealSound();

    try {
      // Insert into Supabase
      const { error } = await supabase
        .from('promises')
        .insert({
          name: result.data.name,
          promise: result.data.promise,
        });

      if (error) {
        throw error;
      }

      setTimeout(() => {
        setIsSealed(true);
        toast.success('Your promise has been sealed! ✨');
      }, 600);

    } catch (error) {
      console.error('Error saving promise:', error);
      setShowStamp(false);
      toast.error('Failed to save your promise. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSuggestion = (suggestion: string) => {
    setPromise(`I promise to ${suggestion.toLowerCase()}`);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-4 py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center z-10 w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl mx-auto"
      >
        {/* Section title */}
        <div className="mb-6 md:mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-accent/10 border border-accent/30 mb-3 md:mb-4">
            <Heart className="w-3 h-3 md:w-4 md:h-4 text-accent" />
            <span className="text-xs md:text-sm font-medium text-accent">Make it Count</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-3 md:mb-4">
            <span className="gold-text">Seal</span> Your 2026 Promise
          </h2>
          <p className="text-sm md:text-base text-muted-foreground px-4">
            What meaningful commitment will you make for the new year?
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!isSealed ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Name input */}
              <div className="glass-card p-1 rounded-xl">
                <div className="relative">
                  <User className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-muted-foreground" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name *"
                    maxLength={100}
                    className="w-full p-3 md:p-4 pl-10 md:pl-12 bg-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground text-base md:text-lg"
                    required
                  />
                </div>
              </div>

              {/* Suggestion chips */}
              <div className="flex flex-wrap justify-center gap-1.5 md:gap-2">
                {suggestions.map((suggestion, index) => (
                  <motion.button
                    key={suggestion}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => handleSuggestion(suggestion)}
                    className="px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm bg-muted/50 border border-border hover:bg-primary/20 hover:border-primary/50 transition-all duration-300"
                  >
                    {suggestion}
                  </motion.button>
                ))}
              </div>

              {/* Promise input */}
              <div className="relative">
                <div className="glass-card p-1 rounded-2xl">
                  <textarea
                    value={promise}
                    onChange={(e) => setPromise(e.target.value)}
                    placeholder="I promise to... (e.g., learn guitar, travel more, stay healthy) *"
                    className="w-full h-32 md:h-40 p-4 md:p-6 bg-transparent rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground text-base md:text-lg"
                    maxLength={500}
                    required
                  />
                </div>
                <div className="absolute bottom-3 md:bottom-4 right-3 md:right-4 text-xs md:text-sm text-muted-foreground">
                  {promise.length}/500
                </div>

                {/* Stamp overlay */}
                <AnimatePresence>
                  {showStamp && (
                    <motion.div
                      initial={{ scale: 3, opacity: 0, rotate: -30 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                    >
                      <div className="w-32 h-32 rounded-full border-4 border-primary flex items-center justify-center bg-primary/10 backdrop-blur-sm">
                        <div className="text-center">
                          <Stamp className="w-10 h-10 text-primary mx-auto" />
                          <span className="text-primary font-bold text-sm">SEALED</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Seal button */}
              <motion.button
                onClick={handleSeal}
                disabled={!name.trim() || !promise.trim() || isSubmitting}
                className={`px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-base md:text-lg transition-all duration-300 inline-flex items-center gap-2 ${
                  name.trim() && promise.trim() && !isSubmitting
                    ? 'bg-primary text-primary-foreground hover:scale-105 glow-gold'
                    : 'bg-muted text-muted-foreground cursor-not-allowed'
                }`}
                whileTap={name.trim() && promise.trim() && !isSubmitting ? { scale: 0.95 } : {}}
              >
                {isSubmitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      ⏳
                    </motion.div>
                    Sealing...
                  </>
                ) : (
                  <>
                    <Stamp className="w-4 h-4 md:w-5 md:h-5" />
                    Seal My Promise
                  </>
                )}
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="sealed"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-6 md:p-8 rounded-2xl"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
                className="text-5xl md:text-6xl mb-3 md:mb-4"
              >
                ✨
              </motion.div>
              <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold mb-3 md:mb-4 gold-text">
                {name}'s Promise is Sealed!
              </h3>
              <div className="bg-muted/30 rounded-xl p-4 md:p-6 mb-3 md:mb-4">
                <p className="text-xs md:text-sm text-muted-foreground mb-2">From: {name}</p>
                <p className="text-lg md:text-xl italic">"{promise}"</p>
              </div>
              <p className="text-sm md:text-base text-muted-foreground flex items-center justify-center gap-2">
                <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-primary" />
                Make 2026 amazing, {name}!
                <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-primary" />
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default PromiseSection;
