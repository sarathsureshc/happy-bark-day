'use client';

import { motion } from 'framer-motion';
import { Sparkles, Heart, CheckCircle2 } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

export default function Story() {
  const images = [
    {
      src: 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&q=80&w=400',
      alt: 'Happy Golden Retriever with HBD custom organic birthday cake'
    },
    {
      src: 'https://images.unsplash.com/photo-1608454367599-c11394c16a69?auto=format&fit=crop&q=80&w=400',
      alt: 'Freshly baked customized luxury dog cookies'
    },
    {
      src: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=400',
      alt: 'Gentle grooming experience for small Pomeranian dog'
    }
  ];

  return (
    <section id="story" className="py-24 bg-brand-cream-light relative overflow-hidden z-20">
      
      {/* Background Glow Blobs */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-brand-pink/20 blur-3xl glow-blob -z-10" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-brand-gold-light/35 blur-3xl glow-blob -z-10" />

      {/* Decorative SVG Tulip/Flower silhouette in background */}
      <div className="absolute top-12 right-12 opacity-5 pointer-events-none text-brand-pink-dark">
        <svg width="240" height="240" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C11.5 2 11 2.5 11 3v6.8c-2.4-.6-4.5-2.1-5.7-4.2-.4-.7-1.3-.9-2-.5s-.9 1.3-.5 2c1.7 3 4.8 5 8.2 5.5v5.4c-1.3-.3-2.6-.9-3.8-1.8-.7-.5-1.6-.4-2.1.2s-.4 1.6.2 2.1c1.8 1.4 4 2.2 6.3 2.5v1c0 .6.4 1 1 1s1-.4 1-1v-1c2.3-.3 4.5-1.1 6.3-2.5.6-.5.7-1.5.2-2.1s-1.5-.7-2.1-.2c-1.2.9-2.5 1.5-3.8 1.8v-5.4c3.4-.5 6.5-2.5 8.2-5.5.4-.7.2-1.6-.5-2s-1.6-.2-2 .5c-1.2 2.1-3.3 3.6-5.7 4.2V3c0-.5-.5-1-1-1z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Narrative Column */}
          <div className="lg:col-span-6 space-y-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 text-brand-pink-dark font-bold text-xs tracking-widest uppercase">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Our Story</span>
            </div>
            
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-charcoal leading-tight">
              Dubai&apos;s Celebration Haven{' '}
              <span className="text-brand-pink-dark relative inline-block">
                Created Just For Dogs
                <span className="absolute bottom-1 left-0 w-full h-2 bg-brand-pink/30 -z-10 rounded" />
              </span>
            </h2>
            
            <div className="space-y-4 text-sm sm:text-base text-brand-charcoal-light leading-relaxed font-sans font-medium">
              <p>
                Founded in 2021 as the UAE&apos;s first restaurant and bakery dedicated entirely to dogs, Happy Bark Day was born from a simple promise: to celebrate the pure, unconditional love of our furry friends. As a women-owned business, we design premium milestone celebrations that reflect the joy dogs bring to our lives.
              </p>
              <p>
                Located in Majan (Madison Residences, Sheikh Mohammed Bin Zayed Rd), our facility operates under strict hygiene controls. Every single recipe is crafted by pet nutritionists and approved by the Dubai Municipality Veterinary Department, utilizing only fresh, human-grade, dog-safe ingredients.
              </p>
            </div>

            {/* Core Values grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 text-left">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-pink-dark shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm text-brand-charcoal font-bold">100% Salt & Sugar-Free</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-pink-dark shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm text-brand-charcoal font-bold">Dubai Municipality Approved</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-pink-dark shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm text-brand-charcoal font-bold">Hypoallergenic Spa Products</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-pink-dark shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm text-brand-charcoal font-bold">Calm, Gentle Groom Handling</span>
              </div>
            </div>

            {/* Testimonial Quote Badge */}
            <div className="border-l-4 border-brand-gold bg-brand-gold-light/35 p-5 rounded-r-2xl text-left border-dashed">
              <p className="text-xs sm:text-sm italic text-brand-charcoal-light font-sans leading-relaxed font-semibold">
                &ldquo;We don&apos;t just bake cakes; we craft memories. Seeing a dog&apos;s tail wag when they see their customized chalkboard signage is why we love our work.&rdquo;
              </p>
              <p className="text-xs font-bold text-brand-gold-dark mt-2 font-display uppercase tracking-widest">
                — Team Happy Bark Day
              </p>
            </div>
          </div>

          {/* Collage Column */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6 items-center">
            <div className="space-y-4 sm:space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-3xl shadow-xl overflow-hidden border-2 border-white gold-border -rotate-2 hover:rotate-0 transition-transform duration-300"
              >
                <OptimizedImage
                  src={images[0].src}
                  alt={images[0].alt}
                  width={300}
                  height={380}
                  className="object-cover w-full h-44 sm:h-60"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="rounded-3xl shadow-xl overflow-hidden border-2 border-white gold-border rotate-3 hover:rotate-0 transition-transform duration-300"
              >
                <OptimizedImage
                  src={images[1].src}
                  alt={images[1].alt}
                  width={300}
                  height={300}
                  className="object-cover w-full h-36 sm:h-52"
                />
              </motion.div>
            </div>
            
            <div className="space-y-4 sm:space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="rounded-3xl shadow-xl overflow-hidden border-2 border-white gold-border -rotate-1 hover:rotate-0 transition-transform duration-300"
              >
                <OptimizedImage
                  src={images[2].src}
                  alt={images[2].alt}
                  width={300}
                  height={300}
                  className="object-cover w-full h-36 sm:h-52"
                />
              </motion.div>
              
              {/* Spinning Decorative Heart Circle Badge */}
              <div className="glass-card gold-border rounded-3xl p-6 shadow-xl flex flex-col justify-center items-center text-center aspect-square rotate-2 border border-brand-pink-medium/35">
                <div className="bg-brand-pink-light p-3 rounded-full shadow-inner mb-3">
                  <Heart className="w-8 h-8 text-brand-pink-dark fill-current animate-pulse-slow" />
                </div>
                <h4 className="font-display font-extrabold text-sm sm:text-base text-brand-charcoal">Since 2021</h4>
                <p className="text-[10px] sm:text-xs leading-normal mt-1 text-brand-charcoal-light font-medium max-w-[130px]">
                  Dubai&apos;s original dog restaurant and luxury custom bakery.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
