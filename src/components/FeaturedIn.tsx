'use client';

import { motion } from 'framer-motion';

export default function FeaturedIn() {
  const mediaOutlets = [
    { name: 'The National', subtitle: 'UAE News' },
    { name: 'Time Out Dubai', subtitle: 'Lifestyle' },
    { name: 'Gulf News', subtitle: 'Feature Story' },
    { name: 'What\'s On Dubai', subtitle: 'Hotspot Review' },
  ];

  return (
    <section className="py-10 bg-brand-cream/35 border-t border-brand-pink-light/30 relative z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-brand-charcoal-light/60">
          As Featured In & Recommended By
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-16 pt-2">
          {mediaOutlets.map((outlet, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 0.75, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ opacity: 1, scale: 1.05 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="flex flex-col items-center select-none cursor-default"
            >
              <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-brand-charcoal">
                {outlet.name}
              </span>
              <span className="text-[9px] text-brand-pink-dark font-sans font-bold uppercase tracking-wider">
                {outlet.subtitle}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
