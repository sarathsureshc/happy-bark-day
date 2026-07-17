'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { galleryItems, GalleryItem } from '@/data/gallery';
import OptimizedImage from './OptimizedImage';

export default function Gallery() {
  const [filter, setFilter] = useState<'all' | 'cakes' | 'parties' | 'grooming' | 'cafe'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'cakes', label: 'Custom Cakes' },
    { id: 'parties', label: 'Bark Day Parties' },
    { id: 'grooming', label: 'Grooming & Spa' },
    { id: 'cafe', label: 'Cafe Life' },
  ];

  const filteredItems = galleryItems.filter(
    (item) => filter === 'all' || item.category === filter
  );

  const openLightbox = (item: GalleryItem) => {
    const index = filteredItems.findIndex((x) => x.id === item.id);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const showPrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(
        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
      );
    }
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <section id="gallery" className="py-24 bg-brand-cream-light relative z-30">
      
      {/* Background glow blobs */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full bg-brand-pink/20 blur-3xl glow-blob -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-brand-pink-dark font-bold text-xs tracking-widest uppercase">
            Signature Gallery
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-charcoal leading-tight">
            Moments of Pure Celebration
          </h2>
          <p className="text-sm sm:text-base text-brand-charcoal-light font-sans font-medium">
            Browse authentic snapshots of custom 2D/3D birthday cakes, private party setups, and gentle grooming sessions.
          </p>
        </div>

        {/* Filters tablist */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12" role="tablist" aria-label="Photo Categories">
          {categories.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={filter === cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${
                filter === cat.id
                  ? 'bg-brand-pink text-brand-pink-dark border border-brand-pink-medium shadow-sm scale-105'
                  : 'bg-white border border-brand-pink-light/65 text-brand-charcoal-light hover:bg-brand-pink-light/20'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry Columns Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => openLightbox(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  openLightbox(item);
                }
              }}
              aria-label={`View full-size photo of ${item.title}`}
              className="break-inside-avoid relative overflow-hidden rounded-3xl bg-white border border-brand-pink-light/50 group cursor-pointer shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Optimized next/image */}
              <OptimizedImage
                src={item.imageUrl}
                alt=""
                width={500}
                height={400}
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500 rounded-3xl"
              />
              
              {/* Premium dark gradient overlay on hover */}
              <div className="absolute inset-0 bg-brand-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 rounded-3xl">
                <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 space-y-1.5 text-left">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-extrabold text-base sm:text-lg">{item.title}</h3>
                    <ZoomIn className="w-5 h-5 opacity-80" aria-hidden="true" />
                  </div>
                  <p className="text-xs text-white/90 font-sans font-medium line-clamp-2 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Dialog (ARIA standard compliant) */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
              role="dialog"
              aria-modal="true"
              aria-label="Photo Lightbox Viewer"
              onClick={closeLightbox}
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-6 right-6 text-white hover:text-brand-pink transition-colors p-3.5 z-50 bg-white/10 hover:bg-white/20 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-pink"
                aria-label="Close Lightbox Viewer (Esc)"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Prev Button */}
              <button
                onClick={showPrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-brand-pink transition-colors p-3.5 bg-white/10 hover:bg-white/20 rounded-full z-50 focus:outline-none focus:ring-2 focus:ring-brand-pink"
                aria-label="Previous image (Left Arrow)"
              >
                <ChevronLeft className="w-7 h-7" />
              </button>

              {/* Next Button */}
              <button
                onClick={showNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-brand-pink transition-colors p-3.5 bg-white/10 hover:bg-white/20 rounded-full z-50 focus:outline-none focus:ring-2 focus:ring-brand-pink"
                aria-label="Next image (Right Arrow)"
              >
                <ChevronRight className="w-7 h-7" />
              </button>

              {/* Image Frame */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative max-w-4xl max-h-[85vh] flex flex-col items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Optimized next/image in lightbox */}
                <div className="relative w-full max-w-[90vw] h-[60vh] rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black">
                  <OptimizedImage
                    src={filteredItems[lightboxIndex].imageUrl}
                    alt={filteredItems[lightboxIndex].title}
                    fill
                    className="object-contain"
                    priority
                  />
                </div>

                {/* Subtext description box */}
                <div className="bg-brand-charcoal/90 backdrop-blur-md text-white text-center p-5 rounded-2xl mt-4 max-w-xl border border-white/10 shadow-lg">
                  <span className="text-[10px] text-brand-pink font-bold uppercase tracking-widest font-sans">
                    {filteredItems[lightboxIndex].category}
                  </span>
                  <h3 className="font-display font-extrabold text-base sm:text-lg mt-0.5">
                    {filteredItems[lightboxIndex].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 font-sans font-medium mt-1 leading-normal">
                    {filteredItems[lightboxIndex].caption}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
