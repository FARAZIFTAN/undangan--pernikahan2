import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Mail } from 'lucide-react';
import FloralParticles from './FloralParticles';

interface OpeningCoverProps {
  guestName: string;
  onOpen: () => void;
}

export default function OpeningCover({ guestName, onOpen }: OpeningCoverProps) {
  const [show, setShow] = useState(true);

  const handleOpen = () => {
    setShow(false);
    setTimeout(onOpen, 800);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          <div className="absolute inset-0">
            <img
              src="https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Prewedding"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-text-primary/40 backdrop-blur-[2px]" />
          </div>

          <FloralParticles />

          <div className="relative z-20 flex flex-col items-center px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <p className="font-body text-beige-100/90 text-sm tracking-widest uppercase mb-2">
                The Wedding of
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.6, ease: 'easeOut' }}
            >
              <h1 className="font-script text-beige-50 text-5xl mb-1">Neil</h1>
              <p className="font-heading text-gold-300 text-lg">&</p>
              <h1 className="font-script text-beige-50 text-5xl mb-6">Gretta</h1>
            </motion.div>

            {guestName && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="mb-8"
              >
                <p className="font-body text-beige-100/80 text-xs tracking-wider uppercase mb-1">
                  Kepada Yth.
                </p>
                <p className="font-heading text-beige-50 text-lg italic">{guestName}</p>
              </motion.div>
            )}

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.8 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleOpen}
              className="glass px-8 py-3 rounded-full flex items-center gap-2 text-beige-50 font-body text-sm tracking-wider hover:bg-white/20 transition-all duration-300"
            >
              <Mail size={16} />
              Buka Undangan
            </motion.button>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5, duration: 1 }}
              className="mt-8"
            >
              <ChevronDown className="text-beige-100/50 animate-bounce" size={20} />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
