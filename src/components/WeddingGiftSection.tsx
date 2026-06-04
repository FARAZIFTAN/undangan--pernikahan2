import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Copy, Check, Gift, QrCode } from 'lucide-react';

const accounts = [
  {
    bank: 'BCA',
    number: '1234567890',
    name: 'Neil Armstrong Wijaya',
  },
  {
    bank: 'Mandiri',
    number: '0987654321',
    name: 'Gretta Adelia Putri',
  },
];

export default function WeddingGiftSection() {
  const { ref, isInView } = useInView(0.2);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = async (number: string, index: number) => {
    try {
      await navigator.clipboard.writeText(number);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch {
      // fallback
      const input = document.createElement('input');
      input.value = number;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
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
        <p className="font-body text-gold-500 text-xs tracking-[0.3em] uppercase mb-2">Wedding Gift</p>
        <h2 className="font-heading text-text-primary text-2xl">Hadiah Pernikahan</h2>
        <div className="gold-divider mt-3" />
        <p className="font-body text-text-light text-xs mt-4 max-w-xs mx-auto leading-relaxed">
          Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika Anda ingin memberikan tanda kasih, kami menyediakan informasi berikut.
        </p>
      </motion.div>

      <div className="flex flex-col gap-4 w-full max-w-sm">
        {accounts.map((acc, i) => (
          <motion.div
            key={acc.bank}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
            className="card-premium p-5"
          >
            <div className="flex items-center gap-2 mb-3">
              <Gift size={16} className="text-gold-500" />
              <span className="font-heading text-text-primary text-sm">{acc.bank}</span>
            </div>
            <p className="font-body text-text-primary text-lg tracking-wider mb-0.5">{acc.number}</p>
            <p className="font-body text-text-light text-xs mb-3">a.n. {acc.name}</p>

            <button
              onClick={() => handleCopy(acc.number, i)}
              className="w-full py-2 rounded-xl bg-gold-400/10 border border-gold-300/30 flex items-center justify-center gap-2 font-body text-xs tracking-wider text-gold-600 hover:bg-gold-400/20 transition-colors"
            >
              {copiedIndex === i ? (
                <>
                  <Check size={14} /> Tersalin!
                </>
              ) : (
                <>
                  <Copy size={14} /> Salin Nomor Rekening
                </>
              )}
            </button>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="card-premium p-5 flex flex-col items-center"
        >
          <QrCode size={20} className="text-gold-500 mb-2" />
          <p className="font-heading text-text-primary text-sm mb-3">Scan QRIS</p>
          <div className="w-40 h-40 bg-beige-200 rounded-xl flex items-center justify-center border-2 border-dashed border-gold-300/40">
            <div className="text-center">
              <QrCode size={48} className="text-gold-400 mx-auto mb-1" />
              <p className="font-body text-text-light text-[10px]">QRIS Code</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
