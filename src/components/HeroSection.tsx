import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

export default function HeroSection() {
  const { ref, isInView } = useInView(0.2);

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=800"
          alt="Couple"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-text-primary/30 via-text-primary/50 to-beige-100" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-body text-beige-200/90 text-xs tracking-[0.3em] uppercase mb-6">
            We Are Getting Married
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          className="font-script text-beige-50 text-6xl leading-none"
        >
          Neil
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="my-3"
        >
          <span className="font-heading text-gold-300 text-2xl">&</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.9, ease: 'easeOut' }}
          className="font-script text-beige-50 text-6xl leading-none mb-8"
        >
          Gretta
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.3 }}
        >
          <div className="gold-divider-wide mb-4" />
          <p className="font-heading text-beige-200/90 text-base tracking-wider">
            Sabtu, 28 Juni 2025
          </p>
          <p className="font-body text-beige-300/70 text-xs mt-1 tracking-wider">
            Hotel Grand Ballroom, Jakarta
          </p>
        </motion.div>
      </div>
    </section>
  );
}
