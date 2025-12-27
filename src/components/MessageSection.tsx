import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MessageCircle, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/lib/supabase';
import { messageSchema } from '@/lib/validations';

const MessageSection = () => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const playSendSound = useCallback(() => {
    const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.1);
    oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.3);
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
  }, []);

  const handleSend = async () => {
    // Validate input
    const result = messageSchema.safeParse({ name, message });
    
    if (!result.success) {
      const firstError = result.error.errors[0];
      toast.error(firstError.message);
      return;
    }
    
    setIsSending(true);
    playSendSound();

    try {
      // Insert into Supabase
      const { error } = await supabase
        .from('messages')
        .insert({
          name: result.data.name,
          message: result.data.message,
        });

      if (error) {
        throw error;
      }

      setIsSent(true);
      toast.success('Message sent! Thanks for connecting! 💌');

    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send your message. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  const emojis = ['🎉', '❤️', '🌟', '🎊', '✨', '🥳', '💫', '🎆'];

  const addEmoji = (emoji: string) => {
    setMessage(prev => prev + emoji);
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
          <div className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-primary/10 border border-primary/30 mb-3 md:mb-4">
            <MessageCircle className="w-3 h-3 md:w-4 md:h-4 text-primary" />
            <span className="text-xs md:text-sm font-medium text-primary">Connect</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-3 md:mb-4">
            <span className="gold-text">Send</span> Me a Message
          </h2>
          <p className="text-sm md:text-base text-muted-foreground px-4">
            Share your New Year wishes, thoughts, or just say hello!
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!isSent ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {/* Name input */}
              <div className="glass-card p-1 rounded-xl">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name *"
                  maxLength={100}
                  className="w-full p-3 md:p-4 bg-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground text-sm md:text-base"
                  required
                />
              </div>

              {/* Message input */}
              <div className="glass-card p-1 rounded-xl relative">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your New Year message here... *"
                  className="w-full h-32 md:h-40 p-3 md:p-4 bg-transparent rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground text-sm md:text-base"
                  maxLength={500}
                  required
                />
                <div className="absolute bottom-3 md:bottom-4 right-3 md:right-4 text-xs md:text-sm text-muted-foreground">
                  {message.length}/500
                </div>
              </div>

              {/* Emoji picker */}
              <div className="flex justify-center gap-1.5 md:gap-2 flex-wrap">
                {emojis.map((emoji) => (
                  <motion.button
                    key={emoji}
                    onClick={() => addEmoji(emoji)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-muted/30 hover:bg-muted/50 flex items-center justify-center text-lg md:text-xl transition-colors"
                  >
                    {emoji}
                  </motion.button>
                ))}
              </div>

              {/* Send button */}
              <motion.button
                onClick={handleSend}
                disabled={!name.trim() || !message.trim() || isSending}
                className={`px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-base md:text-lg transition-all duration-300 inline-flex items-center gap-2 ${
                  name.trim() && message.trim() && !isSending
                    ? 'bg-primary text-primary-foreground hover:scale-105 glow-gold'
                    : 'bg-muted text-muted-foreground cursor-not-allowed'
                }`}
                whileTap={name.trim() && message.trim() && !isSending ? { scale: 0.95 } : {}}
              >
                {isSending ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      ⏳
                    </motion.div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 md:w-5 md:h-5" />
                    Send Message
                  </>
                )}
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="sent"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-6 md:p-8 rounded-2xl"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-3 md:mb-4"
              >
                <CheckCircle className="w-8 h-8 md:w-10 md:h-10 text-green-500" />
              </motion.div>
              <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold mb-2 gold-text">
                Message Sent!
              </h3>
              <p className="text-muted-foreground text-base md:text-lg">
                Thanks for connecting, {name}! 💌
              </p>
              <p className="text-xs md:text-sm text-muted-foreground mt-3 md:mt-4">
                Wishing you an amazing 2026!
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default MessageSection;
