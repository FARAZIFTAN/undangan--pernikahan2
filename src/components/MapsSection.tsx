import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Navigation } from 'lucide-react';

export default function MapsSection() {
  const { ref, isInView } = useInView(0.2);

  return (
    <section ref={ref} className="section-padding flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-8"
      >
        <h2 className="font-heading text-text-primary text-2xl">Lokasi</h2>
        <div className="gold-divider mt-3" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="w-full max-w-sm"
      >
        <div className="rounded-2xl overflow-hidden shadow-lg shadow-beige-300/30 border border-gold-300/20">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8456!3d-6.2088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMzEuNyJTIDEwNsKwNTAnNDQuMiJF!5e0!3m2!1sid!2sid!4v1"
            width="100%"
            height="220"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Wedding Location"
          />
        </div>

        <a
          href="https://maps.google.com/?q=-6.2088,106.8456"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gold-400 text-white font-body text-sm tracking-wider shadow-md hover:bg-gold-500 transition-colors"
        >
          <Navigation size={16} />
          Buka di Google Maps
        </a>
      </motion.div>
    </section>
  );
}
