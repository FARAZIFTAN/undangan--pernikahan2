import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { X, ZoomIn } from 'lucide-react';

const photos = [
  { src: 'https://images.pexels.com/photos/2956423/pexels-photo-2956423.jpeg?auto=compress&cs=tinysrgb&w=400', alt: 'Photo 1', span: 'row-span-2' },
  { src: 'https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg?auto=compress&cs=tinysrgb&w=400', alt: 'Photo 2', span: '' },
  { src: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=400', alt: 'Photo 3', span: '' },
  { src: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=400', alt: 'Photo 4', span: '' },
  { src: 'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=400', alt: 'Photo 5', span: 'row-span-2' },
  { src: 'https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=400', alt: 'Photo 6', span: '' },
  { src: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=400', alt: 'Photo 7', span: '' },
  { src: 'https://images.pexels.com/photos/1616403/pexels-photo-1616403.jpeg?auto=compress&cs=tinysrgb&w=400', alt: 'Photo 8', span: '' },
];

export default function GallerySection() {
  const { ref, isInView } = useInView(0.1);
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section ref={ref} className="section-padding flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-8"
      >
        <p className="font-body text-gold-500 text-xs tracking-[0.3em] uppercase mb-2">Our Moments</p>
        <h2 className="font-heading text-text-primary text-2xl">Galeri</h2>
        <div className="gold-divider mt-3" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="w-full max-w-sm columns-2 gap-2 space-y-2"
      >
        {photos.map((photo, i) => (
          <div
            key={i}
            className="relative group break-inside-avoid overflow-hidden rounded-xl cursor-pointer"
            onClick={() => setLightbox(i)}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              className="w-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-text-primary/0 group-hover:bg-text-primary/20 transition-colors duration-300 flex items-center justify-center rounded-xl">
              <ZoomIn size={20} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        ))}
      </motion.div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"
            >
              <X size={20} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={photos[lightbox].src.replace('w=400', 'w=800')}
              alt={photos[lightbox].alt}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
