'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Heart, Send } from 'lucide-react';
import Instagram from '@/components/icons/Instagram';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      console.log('Newsletter subscription email:', email);
      // TODO: wire to backend API
      setSubscribed(true);
      setEmail('');
    }
  };

  const quickLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Our Story', href: '#story' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Book Now', href: '#booking' },
  ];

  return (
    <footer className="bg-brand-cream border-t border-brand-pink-light pt-16 pb-24 md:pb-16 text-brand-charcoal-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Logo and Tagline */}
          <div className="space-y-4 col-span-1 md:col-span-1">
            <a href="#" className="flex items-center space-x-2">
              <span className="bg-brand-pink text-brand-pink-dark p-2 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 fill-current" />
              </span>
              <span className="font-display text-2xl font-bold text-brand-charcoal">
                Happy <span className="text-brand-pink-dark">Bark</span> Day
              </span>
            </a>
            <p className="text-sm font-semibold text-brand-pink-dark">
              UAE&apos;s 1st Dog Restaurant since 2021
            </p>
            <p className="text-xs text-brand-charcoal-light leading-relaxed">
              Dubai&apos;s award-winning pet cafe, bakery, gentle grooming spa, and bespoke dog birthday party planner. Approved by Dubai Municipality Veterinary Department.
            </p>
            <div className="flex space-x-4 pt-2">
              <a
                href="https://www.instagram.com/happybarkday_uae"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-brand-pink hover:bg-brand-pink hover:text-white transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 text-brand-pink-dark" />
              </a>
            </div>
          </div>

          {/* Opening Hours & Details */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold text-brand-charcoal">Opening Hours</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between border-b border-brand-pink-light/40 pb-1">
                <span>Mon, Wed - Sun:</span>
                <span className="font-medium text-brand-charcoal">12:00 PM - 10:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-brand-pink-light/40 pb-1 text-red-500 font-medium">
                <span>Tuesday:</span>
                <span>Closed</span>
              </li>
              <li className="text-xs text-brand-pink-dark italic">
                * Booking recommended for weekend dine-in & groom appointments.
              </li>
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold text-brand-charcoal">Find Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-brand-pink-dark shrink-0" />
                <span className="text-xs leading-normal">
                  Madison Residences by DAMAC, Sheikh Mohammed Bin Zayed Rd, Astor, Majan, Dubai, UAE.
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-pink-dark shrink-0" />
                <a href="tel:+971506761031" className="hover:text-brand-pink-dark transition-colors">
                  +971 50 676 1031
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-pink-dark shrink-0" />
                <a href="mailto:info@happybarkday.ae" className="hover:text-brand-pink-dark transition-colors">
                  info@happybarkday.ae
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold text-brand-charcoal">Join the Club</h3>
            <p className="text-xs leading-normal text-brand-charcoal-light">
              Subscribe to get exclusive dog nutrition tips, bark-day event invites, and a special 10% discount on your first custom cake!
            </p>
            {subscribed ? (
              <div className="bg-brand-pink-light/50 border border-brand-pink text-brand-pink-dark text-xs p-3 rounded-lg text-center font-medium animate-fade-in">
                🎉 Woof! Thanks for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  aria-label="Email address for newsletter subscription"
                  placeholder="Your email address"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white border border-brand-pink focus:border-brand-pink-dark outline-none rounded-full px-4 py-2 text-xs flex-grow transition-colors"
                />
                <button
                  type="submit"
                  className="w-10 h-10 rounded-full bg-brand-pink-dark text-white flex items-center justify-center shadow-md hover:bg-brand-pink-dark/95 transition-transform hover:scale-105 active:scale-95"
                  aria-label="Subscribe"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-brand-pink-light/60 my-10" />

        {/* Bottom footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-brand-charcoal-light gap-4">
          <p>© {new Date().getFullYear()} Happy Bark Day. All rights reserved.</p>
          <div className="flex gap-6">
            {quickLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-brand-pink-dark transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500 fill-current" /> in Dubai
          </p>
        </div>
      </div>
    </footer>
  );
}
