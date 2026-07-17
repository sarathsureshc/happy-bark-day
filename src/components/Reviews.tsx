'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote, Heart } from 'lucide-react';
import Instagram from '@/components/icons/Instagram';
import { testimonials } from '@/data/testimonials';

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Variants for sliding animation
  const slideVariants: any = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
      transition: { duration: 0.4, ease: 'easeIn' },
    }),
  };

  return (
    <section id="reviews" className="py-24 bg-brand-cream relative z-30 overflow-hidden" aria-label="Customer Reviews">
      
      {/* Background glow blobs */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-brand-pink/20 blur-3xl glow-blob -z-10" />
      <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-brand-gold-light/25 blur-3xl glow-blob -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-brand-pink-dark font-bold text-xs tracking-widest uppercase">
            Happy Pups & Owners
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-charcoal leading-tight">
            Loved By Dubai&apos;s Dog Community
          </h2>
          <p className="text-sm sm:text-base text-brand-charcoal-light font-sans font-medium">
            Read stories from pet parents who have experienced our custom bakery creations, gentle styling sessions, and memorable birthday parties.
          </p>
        </div>

        {/* Reviews Carousel & Social Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Social Proof Badges Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Google Rating Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card gold-border rounded-3xl p-6 shadow-sm flex items-center gap-4"
            >
              <div className="bg-white/80 border border-brand-pink-medium/40 p-3.5 rounded-2xl flex items-center justify-center shadow-inner">
                <span className="text-2xl" role="img" aria-label="Google Star">⭐</span>
              </div>
              <div className="text-left space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-extrabold text-xl text-brand-charcoal">4.8</span>
                  <span className="text-xs text-brand-charcoal-light font-bold">/ 5.0</span>
                </div>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-brand-gold fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-xs text-brand-charcoal-light font-bold">
                  Based on 116+ Google Reviews
                </p>
              </div>
            </motion.div>

            {/* Instagram details card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="glass-card gold-border rounded-3xl p-6 shadow-sm flex items-center gap-4"
            >
              <div className="bg-white/80 border border-brand-pink-medium/40 p-3.5 rounded-2xl flex items-center justify-center shadow-inner">
                <Instagram className="w-6 h-6 text-brand-pink-dark" aria-hidden="true" />
              </div>
              <div className="text-left space-y-0.5">
                <div className="font-display font-extrabold text-xl text-brand-charcoal">6,680+</div>
                <p className="text-xs text-brand-charcoal-light font-bold">
                  Instagram Followers
                </p>
                <a
                  href="https://www.instagram.com/happybarkday_uae"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-extrabold text-brand-pink-dark hover:underline flex items-center gap-1"
                >
                  @happybarkday_uae
                </a>
              </div>
            </motion.div>

            {/* Approved Badge */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-brand-pink-light/40 border border-brand-pink/50 rounded-3xl p-6 flex items-center gap-4 text-left shadow-sm"
            >
              <div className="bg-white p-3.5 rounded-full flex items-center justify-center shadow-md">
                <Heart className="w-5 h-5 text-brand-pink-dark fill-current" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs text-brand-pink-dark font-extrabold uppercase tracking-wider">
                  Approved & Certified
                </p>
                <p className="text-xs text-brand-charcoal font-bold mt-0.5 leading-normal">
                  Dubai Municipality Veterinary Department Approved Facility
                </p>
              </div>
            </motion.div>
          </div>

          {/* Testimonial Slider Column */}
          <div className="lg:col-span-8 bg-white border border-brand-pink-light/65 rounded-[36px] p-8 sm:p-14 shadow-lg relative min-h-[380px] flex flex-col justify-between overflow-hidden">
            
            {/* Top gold bar border decoration */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-pink via-brand-pink-dark to-brand-gold" />

            {/* Giant quote watermark */}
            <div className="absolute top-8 right-8 text-brand-pink-light pointer-events-none">
              <Quote className="w-24 h-24 transform rotate-180 fill-current opacity-25" aria-hidden="true" />
            </div>

            {/* Slider Content */}
            <div className="relative overflow-hidden flex-grow flex items-center">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={activeIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="space-y-6 w-full text-left"
                >
                  {/* Rating Stars */}
                  <div className="flex gap-1.5" aria-label={`Rating: ${testimonials[activeIndex].rating} out of 5 stars`}>
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-brand-gold fill-current" aria-hidden="true" />
                    ))}
                  </div>

                  {/* Review Quote Text */}
                  <p className="text-lg sm:text-xl text-brand-charcoal font-sans leading-relaxed italic font-medium">
                    &ldquo;{testimonials[activeIndex].text}&rdquo;
                  </p>

                  {/* Owner Profile details */}
                  <div className="flex items-center gap-3.5 pt-2">
                    <div className="w-12 h-12 rounded-2xl bg-brand-pink/50 text-brand-pink-dark border border-brand-pink/60 flex items-center justify-center font-display font-extrabold text-brand-pink-dark text-base shadow-sm">
                      {testimonials[activeIndex].petName[0]}
                    </div>
                    <div>
                      <h4 className="font-display font-extrabold text-base text-brand-charcoal leading-none flex items-center gap-1.5">
                        {testimonials[activeIndex].petName}{' '}
                        <span className="font-sans text-xs font-semibold text-brand-charcoal-light">
                          ({testimonials[activeIndex].petBreed})
                        </span>
                      </h4>
                      <p className="text-xs text-brand-charcoal-light font-medium mt-1">
                        Pet Parent: {testimonials[activeIndex].ownerName} • {testimonials[activeIndex].date} via {testimonials[activeIndex].source}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider Controls */}
            <div className="flex justify-between items-center border-t border-brand-pink-light/45 pt-6 mt-8">
              {/* Pagination Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setDirection(idx > activeIndex ? 1 : -1);
                      setActiveIndex(idx);
                    }}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-7 bg-brand-pink-dark'
                        : 'w-2.5 bg-brand-pink-medium/40 hover:bg-brand-pink-medium'
                    }`}
                    aria-label={`Go to review ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Navigation Arrows */}
              <div className="flex gap-3">
                <button
                  onClick={handlePrev}
                  className="w-11 h-11 rounded-full bg-brand-pink-light hover:bg-brand-pink hover:text-white text-brand-pink-dark flex items-center justify-center transition-colors border border-brand-pink/30 shadow-inner"
                  aria-label="Previous Review"
                >
                  <ChevronLeft className="w-5.5 h-5.5" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-11 h-11 rounded-full bg-brand-pink-light hover:bg-brand-pink hover:text-white text-brand-pink-dark flex items-center justify-center transition-colors border border-brand-pink/30 shadow-inner"
                  aria-label="Next Review"
                >
                  <ChevronRight className="w-5.5 h-5.5" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
