import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Send, MessageCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Wish {
  id: string;
  name: string;
  message: string;
  created_at: string;
}

export default function WishesSection() {
  const { ref, isInView } = useInView(0.1);
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchWishes = useCallback(async () => {
    try {
      const { data } = await supabase
        .from('wishes')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);
      if (data) setWishes(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWishes();
  }, [fetchWishes]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setSubmitting(true);
    try {
      const { data, error } = await supabase
        .from('wishes')
        .insert({ name: name.trim(), message: message.trim() })
        .select()
        .single();

      if (error) throw error;
      if (data) {
        setWishes((prev) => [data, ...prev]);
        setName('');
        setMessage('');
      }
    } catch {
      // silently fail
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <section ref={ref} className="section-padding flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-8"
      >
        <p className="font-body text-gold-500 text-xs tracking-[0.3em] uppercase mb-2">Send Your Wishes</p>
        <h2 className="font-heading text-text-primary text-2xl">Ucapan</h2>
        <div className="gold-divider mt-3" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="card-premium p-5 w-full max-w-sm mb-6"
      >
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama Anda"
            className="w-full px-4 py-2.5 rounded-xl bg-beige-50 border border-gold-300/30 font-body text-text-primary text-sm placeholder:text-text-light/50 focus:outline-none focus:ring-2 focus:ring-gold-400/40"
            required
          />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tulis ucapan Anda..."
            rows={3}
            className="w-full px-4 py-2.5 rounded-xl bg-beige-50 border border-gold-300/30 font-body text-text-primary text-sm placeholder:text-text-light/50 focus:outline-none focus:ring-2 focus:ring-gold-400/40 resize-none"
            required
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded-xl bg-gold-400 text-white font-body text-sm tracking-wider flex items-center justify-center gap-2 shadow-md hover:bg-gold-500 transition-colors disabled:opacity-60"
          >
            <Send size={14} />
            {submitting ? 'Mengirim...' : 'Kirim Ucapan'}
          </button>
        </form>
      </motion.div>

      <div className="w-full max-w-sm space-y-3">
        {loading ? (
          <div className="flex justify-center py-8">
            <div className="w-6 h-6 border-2 border-gold-300 border-t-gold-500 rounded-full animate-spin" />
          </div>
        ) : wishes.length === 0 ? (
          <div className="text-center py-8">
            <MessageCircle size={24} className="text-gold-300 mx-auto mb-2" />
            <p className="font-body text-text-light text-xs">Belum ada ucapan. Jadilah yang pertama!</p>
          </div>
        ) : (
          wishes.map((wish) => (
            <div key={wish.id} className="card-premium p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-full bg-gold-400/10 flex items-center justify-center">
                  <span className="font-heading text-gold-500 text-xs">{wish.name[0]}</span>
                </div>
                <div>
                  <p className="font-heading text-text-primary text-xs">{wish.name}</p>
                  <p className="font-body text-text-light text-[10px]">{formatDate(wish.created_at)}</p>
                </div>
              </div>
              <p className="font-body text-text-secondary text-xs leading-relaxed pl-9">{wish.message}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
