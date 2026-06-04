import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

export default function QuoteSection() {
  const { ref, isInView } = useInView(0.3);

  return (
    <section ref={ref} className="section-padding flex flex-col items-center justify-center text-center relative floral-corner">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-xs"
      >
        <div className="gold-divider mb-8" />
        <blockquote className="font-heading text-text-primary text-base italic leading-relaxed">
          "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang."
        </blockquote>
        <p className="font-body text-text-light text-xs mt-4 tracking-wider">
          — QS. Ar-Rum: 21
        </p>
        <div className="gold-divider mt-8" />
      </motion.div>
    </section>
  );
}
