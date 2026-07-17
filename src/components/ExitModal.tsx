'use client';

import { useState, useEffect } from 'react';
import { X, Mail, Sparkles, Gift } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ExitModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    // Check if user has already seen or closed the popup in this session
    const hasSeenModal = sessionStorage.getItem('hbd_coupon_shown');
    if (hasSeenModal === 'true') return;

    // Trigger 1: Exit Intent (Mouse moves out of top viewport)
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 20) {
        triggerModal();
      }
    };

    // Trigger 2: Scroll Depth (50% of the page)
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollTop = window.scrollY;
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          if (docHeight > 0) {
            const scrollPercent = (scrollTop / docHeight) * 100;
            if (scrollPercent > 50) {
              triggerModal();
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    const triggerModal = () => {
      setIsOpen(true);
      sessionStorage.setItem('hbd_coupon_shown', 'true');
      cleanup();
    };

    const cleanup = () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('scroll', handleScroll);

    return () => {
      cleanup();
    };
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      console.log('Exit modal email subscription:', email);
      // TODO: wire to backend API
      setSubscribed(true);
      setTimeout(() => {
        setIsOpen(false);
      }, 2500);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="bg-white border border-brand-pink-medium rounded-3xl p-6 sm:p-10 shadow-2xl relative max-w-md w-full overflow-hidden text-center z-10 space-y-6"
          >
            {/* Top Pink decoration */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-pink via-brand-pink-dark to-brand-gold" />

            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-brand-charcoal-light/70 hover:text-brand-pink-dark p-2 transition-colors rounded-full"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Icon */}
            <div className="mx-auto w-16 h-16 bg-brand-pink-light text-brand-pink-dark rounded-full flex items-center justify-center shadow-inner">
              <Gift className="w-8 h-8 animate-bounce" />
            </div>

            {/* Heading & Sub */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-pink-dark flex items-center justify-center gap-1">
                <Sparkles className="w-3.5 h-3.5 fill-current" />
                Special Celebration Gift
              </span>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-brand-charcoal">
                Get 10% Off Your Pup&apos;s First Custom Cake!
              </h3>
              <p className="text-xs sm:text-sm text-brand-charcoal-light font-sans leading-relaxed">
                Join our newsletter club today. We will send a 10% discount code straight to your inbox for any 2D, 3D, or customized dog cake!
              </p>
            </div>

            {/* Form */}
            {subscribed ? (
              <div className="bg-brand-pink-light/50 border border-brand-pink text-brand-pink-dark text-xs sm:text-sm p-4 rounded-2xl text-center font-bold animate-fade-in space-y-1">
                <p>🎉 Woof! Welcome to the club!</p>
                <p className="font-sans font-normal text-xs opacity-90">
                  Your coupon code **BARKDAY10** has been sent to your inbox.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <div className="relative">
                  <Mail className="w-4 h-4 text-brand-pink-dark absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    aria-label="Email address for custom cake discount coupon"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-brand-cream-light border border-brand-pink focus:border-brand-pink-dark focus:ring-1 focus:ring-brand-pink-dark outline-none rounded-full pl-10 pr-4 py-3 text-xs sm:text-sm transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-brand-pink-dark hover:bg-brand-pink-dark/95 text-white py-3.5 rounded-full text-xs sm:text-sm font-bold shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                >
                  Claim My 10% Discount
                </button>
              </form>
            )}

            <button
              onClick={handleClose}
              className="text-[10px] sm:text-xs text-brand-charcoal-light hover:text-brand-pink-dark underline transition-colors"
            >
              No thanks, I will pay full price
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
