import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { MapPin, Calendar, Clock, Church, PartyPopper } from 'lucide-react';

export default function EventSection() {
  const { ref, isInView } = useInView(0.2);

  const events = [
    {
      icon: <Church size={20} className="text-gold-500" />,
      title: 'Akad Nikah',
      date: 'Sabtu, 28 Juni 2025',
      time: '08:00 - 10:00 WIB',
      venue: 'Masjid Al-Ikhlas',
      address: 'Jl. Kebon Jeruk No. 12, Jakarta Barat',
    },
    {
      icon: <PartyPopper size={20} className="text-gold-500" />,
      title: 'Resepsi',
      date: 'Sabtu, 28 Juni 2025',
      time: '11:00 - 14:00 WIB',
      venue: 'Hotel Grand Ballroom',
      address: 'Jl. Sudirman No. 52, Jakarta Selatan',
    },
  ];

  return (
    <section ref={ref} className="section-padding flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-8"
      >
        <p className="font-body text-gold-500 text-xs tracking-[0.3em] uppercase mb-2">Save The Date</p>
        <h2 className="font-heading text-text-primary text-2xl">Acara</h2>
        <div className="gold-divider mt-3" />
      </motion.div>

      <div className="flex flex-col gap-5 w-full max-w-sm">
        {events.map((evt, i) => (
          <motion.div
            key={evt.title}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 + i * 0.2 }}
            className="card-premium p-5"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gold-300/20 flex items-center justify-center">
                {evt.icon}
              </div>
              <h3 className="font-heading text-text-primary text-lg">{evt.title}</h3>
            </div>

            <div className="space-y-2 ml-1">
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-gold-500" />
                <p className="font-body text-text-secondary text-xs">{evt.date}</p>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-gold-500" />
                <p className="font-body text-text-secondary text-xs">{evt.time}</p>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={14} className="text-gold-500 mt-0.5" />
                <div>
                  <p className="font-heading text-text-primary text-sm">{evt.venue}</p>
                  <p className="font-body text-text-light text-[11px]">{evt.address}</p>
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=-6.2088,106.8456"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gold-400/10 border border-gold-300/30 text-gold-600 font-body text-xs tracking-wider hover:bg-gold-400/20 transition-colors"
            >
              <MapPin size={14} />
              Lihat Lokasi
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
