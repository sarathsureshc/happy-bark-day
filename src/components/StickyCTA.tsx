'use client';

import { useState, useEffect } from 'react';
import { Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 400) {
            setIsVisible(true);
          } else {
            setIsVisible(false);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToBooking = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed bottom-0 left-0 right-0 z-40 bg-brand-cream/90 backdrop-blur-md border-t border-brand-pink-light shadow-xl px-4 py-3 md:hidden flex items-center justify-between gap-3"
        >
          <a
            href="https://wa.me/971506761031"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex justify-center items-center gap-2 border border-brand-pink text-brand-charcoal py-3 rounded-full text-xs font-bold bg-white"
          >
            <Phone className="w-4 h-4 text-brand-pink-dark fill-current" />
            <span>WhatsApp Us</span>
          </a>
          <a
            href="#booking"
            onClick={handleScrollToBooking}
            className="flex-1 flex justify-center items-center gap-2 bg-brand-pink-dark text-white py-3 rounded-full text-xs font-bold shadow-md shadow-brand-pink-dark/20"
          >
            <Calendar className="w-4 h-4" />
            <span>Book a Bark Day</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
