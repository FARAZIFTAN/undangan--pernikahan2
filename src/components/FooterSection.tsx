import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Heart } from 'lucide-react';

export default function FooterSection() {
  const { ref, isInView } = useInView(0.3);

  return (
    <footer ref={ref} className="section-padding flex flex-col items-center text-center relative floral-corner overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-beige-100 to-beige-200/50" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <p className="font-body text-text-light text-xs tracking-wider mb-4">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kami.
        </p>

        <p className="font-body text-text-light text-xs tracking-wider mb-6">
          Atas kehadiran dan doa restunya, kami mengucapkan terima kasih.
        </p>

        <div className="gold-divider-wide mb-6" />

        <h3 className="font-script text-gold-600 text-3xl mb-1">Neil & Gretta</h3>

        <div className="flex items-center justify-center gap-1 mt-3">
          <span className="font-body text-text-light text-[10px]">Made with</span>
          <Heart size={10} className="text-gold-500 fill-gold-500" />
        </div>

        <p className="font-body text-text-light/60 text-[10px] mt-1">
          &copy; 2025 Neil & Gretta Wedding
        </p>
      </motion.div>
    </footer>
  );
}
