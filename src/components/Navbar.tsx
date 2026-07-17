'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Phone, Heart } from 'lucide-react';
import Instagram from '@/components/icons/Instagram';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 20) {
            setIsScrolled(true);
          } else {
            setIsScrolled(false);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Our Story', href: '#story' },
    { name: 'Signature Gallery', href: '#gallery' },
    { name: 'Happy Pups', href: '#reviews' },
    { name: 'Book & Inquire', href: '#booking' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-brand-cream/80 backdrop-blur-md shadow-md py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a href="#" className="flex items-center space-x-2 group">
              <span className="bg-brand-pink text-brand-pink-dark p-2 rounded-full shadow-inner flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <Heart className="w-5 h-5 fill-current" />
              </span>
              <span className="font-display text-2xl font-bold tracking-tight text-brand-charcoal">
                Happy <span className="text-brand-pink-dark">Bark</span> Day
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="font-sans text-sm font-medium text-brand-charcoal-light hover:text-brand-pink-dark transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* CTAs */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href="https://wa.me/971506761031"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1 border border-brand-pink text-brand-charcoal hover:bg-brand-pink-light px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200"
              >
                <Phone className="w-4 h-4 text-brand-pink-dark" />
                <span>WhatsApp</span>
              </a>
              <a
                href="#booking"
                onClick={(e) => handleScrollTo(e, '#booking')}
                className="bg-brand-pink-dark hover:bg-brand-pink-dark/90 text-white shadow-lg shadow-brand-pink-dark/20 px-5 py-2 rounded-full text-sm font-semibold hover:-translate-y-0.5 transition-all duration-200"
              >
                Book Now
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-brand-charcoal p-2 rounded-md focus:outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden bg-brand-cream border-b border-brand-pink-light overflow-hidden shadow-lg"
            >
              <div className="px-4 pt-2 pb-6 space-y-3">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className="block font-sans text-base font-semibold text-brand-charcoal-light hover:text-brand-pink-dark py-2 px-3 rounded-lg hover:bg-brand-pink-light transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-4 border-t border-brand-pink-light flex flex-col space-y-3 px-3">
                  <a
                    href="https://wa.me/971506761031"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex justify-center items-center space-x-2 border border-brand-pink text-brand-charcoal py-3 rounded-full text-sm font-semibold"
                  >
                    <Phone className="w-4 h-4 text-brand-pink-dark" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <a
                    href="#booking"
                    onClick={(e) => handleScrollTo(e, '#booking')}
                    className="flex justify-center items-center bg-brand-pink-dark text-white py-3 rounded-full text-sm font-semibold shadow-md"
                  >
                    Book a Party
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
