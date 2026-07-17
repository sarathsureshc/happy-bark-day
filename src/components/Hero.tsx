'use client';

import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, MessageCircle, Star, Heart } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

export default function Hero() {
  const handleScrollToBooking = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Floating decoration objects coordinates
  const floatingItems = [
    { type: 'paw', size: 24, top: '15%', left: '10%', delay: 0 },
    { type: 'star', size: 18, top: '25%', left: '85%', delay: 1.5 },
    { type: 'heart', size: 20, top: '75%', left: '12%', delay: 0.8 },
    { type: 'paw', size: 28, top: '80%', left: '78%', delay: 2.2 },
    { type: 'bone', size: 28, top: '12%', left: '68%', delay: 1.1 },
    { type: 'cupcake', size: 26, top: '45%', left: '4%', delay: 1.7 },
  ];

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center justify-center bg-brand-cream-light overflow-hidden z-20">
      
      {/* Premium Backdrop Glow Blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-brand-pink/35 blur-3xl glow-blob -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-brand-gold-light/40 blur-3xl glow-blob -z-10" />
      <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-brand-pink-medium/20 blur-3xl glow-blob -z-10" />

      {/* Subtle Pattern Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-25 bg-[radial-gradient(#F7CAD0_1.5px,transparent_1.5px)] [background-size:32px_32px]" />

      {/* Floating Elements (Micro-interactions) */}
      {floatingItems.map((item, idx) => (
        <motion.div
          key={idx}
          className="absolute z-10 pointer-events-none text-brand-pink/80 hidden md:block"
          style={{ top: item.top, left: item.left }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: 6 + idx % 3,
            repeat: Infinity,
            delay: item.delay,
            ease: 'easeInOut',
          }}
        >
          {item.type === 'paw' && (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 14c-1.66 0-3 1.34-3 3 0 2 2 3 3 3s3-1 3-3c0-1.66-1.34-3-3-3zm-4.5-3c-.83 0-1.5-.67-1.5-1.5S6.67 8 7.5 8 9 8.67 9 9.5s-.67 1.5-1.5 1.5zm9 0c-.83 0-1.5-.67-1.5-1.5S15.67 8 16.5 8s1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM12 7.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
            </svg>
          )}
          {item.type === 'star' && <Sparkles className="text-brand-gold fill-current" style={{ width: item.size, height: item.size }} />}
          {item.type === 'heart' && <Heart className="text-brand-pink-dark fill-current" style={{ width: item.size, height: item.size }} />}
          {item.type === 'bone' && (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill="currentColor" className="rotate-45">
              <path d="M17 5c.83 0 1.5-.67 1.5-1.5S17.83 2 17 2s-1.5.67-1.5 1.5S16.17 5 17 5zm-10 0c.83 0 1.5-.67 1.5-1.5S7.83 2 7 2s-1.5.67-1.5 1.5S6.17 5 7 5zm10 14c.83 0 1.5-.67 1.5-1.5S17.83 16 17 16s-1.5.67-1.5 1.5.67 1.5 1.5 1.5zm-10 0c.83 0 1.5-.67 1.5-1.5S7.83 16 7 16s-1.5.67-1.5 1.5.67 1.5 1.5 1.5zm12-10.5C19 6.57 17.43 5 15.5 5c-.75 0-1.44.24-2 .64V8.5h-3V5.64c-.56-.4-1.25-.64-2-.64C6.57 5 5 6.57 5 8.5c0 .75.24 1.44.64 2H5.5c-.28 0-.5.22-.5.5v2c0 .28.22.5.5.5h.64c-.4.56-.64 1.25-.64 2 0 1.93 1.57 3.5 3.5 3.5.75 0 1.44-.24 2-.64v2.86h3v-2.86c.56.4 1.25.64 2 .64 1.93 0 3.5-1.57 3.5-3.5 0-.75-.24-1.44-.64-2h.64c.28 0 .5-.22.5-.5v-2c0-.28-.22-.5-.5-.5h-.64c.4-.56.64-1.25.64-2z" />
            </svg>
          )}
          {item.type === 'cupcake' && (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill="currentColor" className="text-brand-pink-dark">
              <path d="M12 2C9.5 2 7.5 4 7.5 6.5c0 1.1.4 2.1 1 2.8C5 9.7 2.5 12.5 2.5 16c0 1.5.8 2.8 2 3.5l1.5 2.5h12l1.5-2.5c1.2-.7 2-2 2-3.5 0-3.5-2.5-6.3-6-6.7.6-.7 1-1.7 1-2.8C16.5 4 14.5 2 12 2zm0 18c-3 0-5.5-2.5-5.5-5.5S9 9 12 9s5.5 2.5 5.5 5.5S15 20 12 20z" />
            </svg>
          )}
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Info Column */}
        <div className="lg:col-span-7 text-center lg:text-left space-y-8">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-pink/30 border border-brand-pink/70 rounded-full text-brand-charcoal text-xs sm:text-sm font-bold shadow-sm"
          >
            <span className="flex h-2 w-2 rounded-full bg-brand-pink-dark animate-pulse" />
            UAE&apos;s 1st Dog Restaurant since 2021
          </motion.div>

          {/* Heading */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-charcoal leading-[1.12]"
            >
              Celebrate Your Dog&apos;s{' '}
              <span className="text-brand-pink-dark relative inline-block">
                Happiest Days
                <span className="absolute bottom-2 left-0 w-full h-3 bg-brand-pink/30 -z-10 rounded-lg transform -rotate-1" />
              </span>
            </motion.h1>
            
            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-brand-charcoal-light max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans"
            >
              Treat your best friend to customized 2D/3D birthday cakes, organic treats, gentle scissor grooming, and private pup-party catering at Madison Residences, Majan, Dubai.
            </motion.p>
          </div>

          {/* Trust / Social Proof Badging */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs sm:text-sm text-brand-charcoal-light font-medium"
          >
            <div className="flex items-center gap-1 border-r border-brand-pink/40 pr-5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-brand-gold fill-current" />
              ))}
              <span className="ml-1.5 font-bold text-brand-charcoal">4.8</span>
              <span className="opacity-80 ml-1">(116 Reviews)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="bg-brand-pink text-brand-pink-dark font-display px-2 py-0.5 rounded text-[10px] font-bold">IG</span>
              <span className="font-bold text-brand-charcoal">6,680+</span>
              <span className="opacity-80">Followers</span>
            </div>
          </motion.div>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2"
          >
            <a
              href="#booking"
              onClick={handleScrollToBooking}
              className="group flex justify-center items-center gap-2 bg-brand-pink-dark hover:bg-brand-pink-dark/95 text-white shadow-lg shadow-brand-pink-dark/25 px-8 py-4 rounded-full text-sm sm:text-base font-bold transform transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Book a Bark Day Party</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://wa.me/971506761031?text=Hi%20Happy%20Bark%20Day!%20I%20would%20like%20to%20order%20a%20custom%20cake%20for%20my%20pup."
              target="_blank"
              rel="noopener noreferrer"
              className="flex justify-center items-center gap-2 bg-white border border-brand-pink hover:bg-brand-pink-light/30 text-brand-charcoal px-8 py-4 rounded-full text-sm sm:text-base font-bold shadow-sm transform transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <MessageCircle className="w-5 h-5 text-brand-pink-dark fill-current" />
              <span>WhatsApp Us</span>
            </a>
          </motion.div>
        </div>

        {/* Visual Composition Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-5 relative flex justify-center items-center"
        >
          {/* Circular Text Stamp (UAE First Dog Cafe Badge) */}
          <div className="absolute -top-10 -left-6 z-20 pointer-events-none hidden sm:block">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              className="w-28 h-28 relative"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full text-brand-pink-dark font-bold font-sans tracking-wide">
                <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                <text className="text-[7.5px] fill-current uppercase">
                  <textPath href="#circlePath">
                    ★ UAE&apos;s 1st Dog Restaurant ★ Since 2021 ★ Happy Bark Day
                  </textPath>
                </text>
              </svg>
            </motion.div>
          </div>

          {/* Premium Overlapping Visual Group */}
          <div className="relative w-80 h-80 sm:w-[420px] sm:h-[420px] flex items-center justify-center">
            
            {/* Outer decorative ring */}
            <div className="absolute inset-4 rounded-full border border-dashed border-brand-pink-dark/30 animate-spin-slow -z-10" />

            {/* Inner background glow card shape */}
            <div className="absolute inset-10 bg-gradient-to-tr from-brand-pink-light to-white rounded-full shadow-inner -z-10" />

            {/* Main Image Frame (Gold border gradient) */}
            <div className="w-[85%] h-[85%] rounded-full overflow-hidden shadow-2xl relative border-4 border-white">
              <OptimizedImage
                src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=600"
                alt="Adorable dogs celebrating a birthday party at Happy Bark Day"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/30 via-transparent to-transparent" />
            </div>

            {/* Floating Glassmorphism Cake Card Badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-6 left-0 sm:-left-4 glass-card rounded-2xl p-4 shadow-xl flex items-center gap-3 max-w-[210px] border border-brand-pink/30"
            >
              <div className="bg-brand-pink-dark text-white p-2 rounded-xl flex items-center justify-center text-sm shadow-md">
                🎂
              </div>
              <div className="text-left">
                <p className="text-xs font-extrabold text-brand-charcoal">100% Dog Safe</p>
                <p className="text-[10px] text-brand-charcoal-light font-medium leading-normal mt-0.5">
                  Organic, veterinary-dept approved recipes.
                </p>
              </div>
            </motion.div>

            {/* Floating Glassmorphism Party Setup Badge */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute top-10 right-0 glass-card rounded-2xl p-3.5 shadow-xl flex items-center gap-3 max-w-[190px] border border-brand-pink/30"
            >
              <div className="bg-brand-gold text-white p-2 rounded-xl flex items-center justify-center text-xs shadow-md">
                🎈
              </div>
              <div className="text-left">
                <p className="text-xs font-extrabold text-brand-charcoal">Luxury Setups</p>
                <p className="text-[10px] text-brand-charcoal-light font-medium leading-normal mt-0.5">
                  Flowers, balloons & signs.
                </p>
              </div>
            </motion.div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
