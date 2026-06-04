import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, ArrowUp, MessageCircle } from 'lucide-react';

interface FloatingButtonsProps {
  musicPlaying: boolean;
  onToggleMusic: () => void;
}

export default function FloatingButtons({ musicPlaying, onToggleMusic }: FloatingButtonsProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3">
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full glass flex items-center justify-center shadow-lg"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} className="text-text-primary" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href="https://wa.me/6281234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="w-10 h-10 rounded-full glass flex items-center justify-center shadow-lg"
        aria-label="Contact via WhatsApp"
      >
        <MessageCircle size={18} className="text-green-600" />
      </a>

      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={onToggleMusic}
        className="w-10 h-10 rounded-full glass flex items-center justify-center shadow-lg"
        aria-label={musicPlaying ? 'Mute music' : 'Play music'}
      >
        {musicPlaying ? (
          <Volume2 size={18} className="text-gold-500" />
        ) : (
          <VolumeX size={18} className="text-text-light" />
        )}
      </motion.button>
    </div>
  );
}
