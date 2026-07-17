'use client';

import { ShieldCheck, Award, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TrustStrip() {
  const credentials = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-brand-gold" aria-hidden="true" />,
      title: 'Municipality Approved',
      description: 'Fully approved by Dubai Municipality Veterinary Department.',
    },
    {
      icon: <Award className="w-6 h-6 text-brand-gold" aria-hidden="true" />,
      title: '100% Licensed Salon',
      description: 'Strict hygiene controls, organic products, and veterinary safety.',
    },
    {
      icon: <Heart className="w-6 h-6 text-brand-pink-dark fill-current" aria-hidden="true" />,
      title: 'Women-Owned Business',
      description: 'Handcrafted with absolute love, care, and family-first passion.',
    },
  ];

  return (
    <section className="bg-brand-cream-light py-10 relative z-30 border-y border-brand-pink-light/30" aria-label="Credentials & Trust Approvals">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {credentials.map((cred, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card gold-border rounded-2xl p-6 flex items-center gap-4 text-left shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="bg-brand-cream p-3.5 rounded-full flex items-center justify-center shadow-inner shrink-0 border border-brand-pink/35">
                {cred.icon}
              </div>
              <div className="space-y-1">
                <h3 className="font-display font-extrabold text-sm sm:text-base text-brand-charcoal leading-snug">
                  {cred.title}
                </h3>
                <p className="text-xs text-brand-charcoal-light leading-relaxed font-sans font-medium">
                  {cred.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
