import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Clock } from 'lucide-react';

const WEDDING_DATE = new Date('2025-06-28T10:00:00+07:00').getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calcTimeLeft(): TimeLeft {
  const diff = WEDDING_DATE - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownSection() {
  const { ref, isInView } = useInView(0.3);
  const [time, setTime] = useState<TimeLeft>(calcTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => setTime(calcTimeLeft()), 1000);
    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: 'Hari', value: time.days },
    { label: 'Jam', value: time.hours },
    { label: 'Menit', value: time.minutes },
    { label: 'Detik', value: time.seconds },
  ];

  return (
    <section ref={ref} className="section-padding flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-8"
      >
        <Clock className="mx-auto text-gold-500 mb-2" size={24} />
        <h2 className="font-heading text-text-primary text-2xl">Hitung Mundur</h2>
        <div className="gold-divider mt-3" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="glass-dark rounded-2xl p-6 w-full max-w-sm"
      >
        <div className="grid grid-cols-4 gap-3">
          {units.map((u) => (
            <div key={u.label} className="flex flex-col items-center">
              <div className="glass rounded-xl w-full aspect-square flex items-center justify-center mb-2">
                <span className="font-heading text-text-primary text-2xl">
                  {String(u.value).padStart(2, '0')}
                </span>
              </div>
              <span className="font-body text-text-light text-[10px] tracking-wider uppercase">
                {u.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
