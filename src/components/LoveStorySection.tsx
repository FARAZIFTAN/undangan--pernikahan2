import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Heart } from 'lucide-react';

const stories = [
  {
    date: '2019',
    title: 'Pertama Bertemu',
    desc: 'Kami bertemu di sebuah acara kampus. Senyummu yang hangat membuat hari itu terasa istimewa.',
    image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    date: '2020',
    title: 'Mulai Dekat',
    desc: 'Obrolan ringan berubah menjadi percakapan panjang hingga larut malam. Kami mulai saling mengenal.',
    image: 'https://images.pexels.com/photos/1616403/pexels-photo-1616403.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    date: '2022',
    title: 'Lamaran',
    desc: 'Di bawah langit senja yang berwarna emas, pertanyaan itu akhirnya terucap dan jawabannya adalah ya.',
    image: 'https://images.pexels.com/photos/1724334/pexels-photo-1724334.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    date: '2025',
    title: 'Menuju Pelaminan',
    desc: 'Setelah perjalanan panjang, kami siap memulai babak baru bersama selamanya.',
    image: 'https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
];

export default function LoveStorySection() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section ref={ref} className="section-padding flex flex-col items-center relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <p className="font-body text-gold-500 text-xs tracking-[0.3em] uppercase mb-2">Our Journey</p>
        <h2 className="font-heading text-text-primary text-2xl">Cerita Cinta</h2>
        <div className="gold-divider mt-3" />
      </motion.div>

      <div className="relative w-full max-w-sm">
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gold-300/40" />

        {stories.map((story, i) => (
          <StoryItem key={story.date} story={story} index={i} isInView={isInView} />
        ))}
      </div>
    </section>
  );
}

function StoryItem({ story, index, isInView }: { story: typeof stories[0]; index: number; isInView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.2 + index * 0.15 }}
      className="relative pl-14 pb-8 last:pb-0"
    >
      <div className="absolute left-4 top-1 w-4 h-4 rounded-full bg-beige-100 border-2 border-gold-400 flex items-center justify-center z-10">
        <Heart size={6} className="text-gold-500 fill-gold-500" />
      </div>

      <div className="card-premium p-4 overflow-hidden">
        <div className="w-full h-32 rounded-lg overflow-hidden mb-3">
          <img
            src={story.image}
            alt={story.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <p className="font-body text-gold-500 text-[10px] tracking-[0.2em] uppercase mb-1">{story.date}</p>
        <h3 className="font-heading text-text-primary text-sm mb-1">{story.title}</h3>
        <p className="font-body text-text-light text-[11px] leading-relaxed">{story.desc}</p>
      </div>
    </motion.div>
  );
}
