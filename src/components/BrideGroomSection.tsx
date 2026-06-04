import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Heart } from 'lucide-react';

export default function BrideGroomSection() {
  const { ref, isInView } = useInView(0.2);

  return (
    <section ref={ref} className="section-padding flex flex-col items-center relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <p className="font-body text-gold-500 text-xs tracking-[0.3em] uppercase mb-2">The Happy Couple</p>
        <h2 className="font-heading text-text-primary text-2xl">Mempelai</h2>
        <div className="gold-divider mt-3" />
      </motion.div>

      <div className="flex flex-col gap-8 w-full max-w-sm">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="card-premium p-6 flex flex-col items-center text-center"
        >
          <div className="w-24 h-24 rounded-full overflow-hidden mb-4 ring-2 ring-gold-300/40 ring-offset-2 ring-offset-beige-100">
            <img
              src="https://images.pexels.com/photos/3130055/pexels-photo-3130055.jpeg?auto=compress&cs=tinysrgb&w=300"
              alt="Groom"
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="font-script text-gold-600 text-3xl mb-1">Neil</h3>
          <p className="font-heading text-text-primary text-sm mb-2">Neil Armstrong Wijaya</p>
          <div className="gold-divider mb-2" />
          <p className="font-body text-text-light text-xs leading-relaxed">
            Putra dari<br />
            Bapak Anton Wijaya &<br />
            Ibu Susanti Wijaya
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex justify-center -my-4 z-10"
        >
          <div className="w-10 h-10 rounded-full bg-gold-400 flex items-center justify-center shadow-md">
            <Heart size={18} className="text-white fill-white" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="card-premium p-6 flex flex-col items-center text-center"
        >
          <div className="w-24 h-24 rounded-full overflow-hidden mb-4 ring-2 ring-gold-300/40 ring-offset-2 ring-offset-beige-100">
            <img
              src="https://images.pexels.com/photos/2923205/pexels-photo-2923205.jpeg?auto=compress&cs=tinysrgb&w=300"
              alt="Bride"
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="font-script text-gold-600 text-3xl mb-1">Gretta</h3>
          <p className="font-heading text-text-primary text-sm mb-2">Gretta Adelia Putri</p>
          <div className="gold-divider mb-2" />
          <p className="font-body text-text-light text-xs leading-relaxed">
            Putri dari<br />
            Bapak Hendra Putra &<br />
            Ibu Diana Putri
          </p>
        </motion.div>
      </div>
    </section>
  );
}
