import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Send, Check, User, Users, CalendarCheck } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function RSVPSection() {
  const { ref, isInView } = useInView(0.2);
  const [name, setName] = useState('');
  const [guestCount, setGuestCount] = useState('1');
  const [attendance, setAttendance] = useState('hadir');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setSubmitting(true);
    setError('');

    try {
      const { error: dbError } = await supabase.from('rsvp').insert({
        name: name.trim(),
        guest_count: parseInt(guestCount),
        attendance,
      });

      if (dbError) throw dbError;
      setSubmitted(true);
    } catch {
      setError('Gagal mengirim. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section ref={ref} className="section-padding flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-8"
      >
        <p className="font-body text-gold-500 text-xs tracking-[0.3em] uppercase mb-2">Confirm Your Attendance</p>
        <h2 className="font-heading text-text-primary text-2xl">RSVP</h2>
        <div className="gold-divider mt-3" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="card-premium p-6 w-full max-w-sm"
      >
        {submitted ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center py-6 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-gold-400/10 flex items-center justify-center mb-4">
              <Check size={28} className="text-gold-500" />
            </div>
            <h3 className="font-heading text-text-primary text-lg mb-1">Terima Kasih!</h3>
            <p className="font-body text-text-light text-xs">Konfirmasi kehadiran Anda telah diterima.</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="flex items-center gap-1.5 font-body text-text-secondary text-xs mb-1.5">
                <User size={12} /> Nama
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan nama Anda"
                className="w-full px-4 py-2.5 rounded-xl bg-beige-50 border border-gold-300/30 font-body text-text-primary text-sm placeholder:text-text-light/50 focus:outline-none focus:ring-2 focus:ring-gold-400/40 transition-all"
                required
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 font-body text-text-secondary text-xs mb-1.5">
                <Users size={12} /> Jumlah Tamu
              </label>
              <select
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-beige-50 border border-gold-300/30 font-body text-text-primary text-sm focus:outline-none focus:ring-2 focus:ring-gold-400/40 transition-all appearance-none"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>{n} orang</option>
                ))}
              </select>
            </div>

            <div>
              <label className="flex items-center gap-1.5 font-body text-text-secondary text-xs mb-1.5">
                <CalendarCheck size={12} /> Kehadiran
              </label>
              <div className="flex gap-2">
                {[
                  { value: 'hadir', label: 'Hadir' },
                  { value: 'ragu', label: 'Masih Ragu' },
                  { value: 'tidak_hadir', label: 'Tidak Hadir' },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setAttendance(opt.value)}
                    className={`flex-1 py-2 rounded-xl font-body text-xs transition-all ${
                      attendance === opt.value
                        ? 'bg-gold-400 text-white shadow-md'
                        : 'bg-beige-50 border border-gold-300/30 text-text-secondary'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p className="font-body text-red-500 text-xs text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-gold-400 text-white font-body text-sm tracking-wider flex items-center justify-center gap-2 shadow-md hover:bg-gold-500 transition-colors disabled:opacity-60"
            >
              <Send size={16} />
              {submitting ? 'Mengirim...' : 'Kirim Konfirmasi'}
            </button>
          </form>
        )}
      </motion.div>
    </section>
  );
}
