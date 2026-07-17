'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { services } from '@/data/services';
import { Cake, Cookie, Scissors, Sparkles, Gift, Utensils, Award } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

// Icon Mapper
const IconMapper = ({ name, className }: { name: string; className?: string }) => {
  switch (name) {
    case 'Cake':
      return <Cake className={className} aria-hidden="true" />;
    case 'Cookie':
      return <Cookie className={className} aria-hidden="true" />;
    case 'Scissors':
      return <Scissors className={className} aria-hidden="true" />;
    case 'Sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'Gift':
      return <Gift className={className} aria-hidden="true" />;
    case 'Utensils':
      return <Utensils className={className} aria-hidden="true" />;
    default:
      return <Award className={className} aria-hidden="true" />;
  }
};

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'bakery' | 'grooming' | 'parties'>('all');

  const tabs = [
    { id: 'all', label: 'All Services' },
    { id: 'bakery', label: 'Bakery & Cakes' },
    { id: 'grooming', label: 'Grooming & Spa' },
    { id: 'parties', label: 'Parties & Catering' },
  ];

  const filteredServices = services.filter(
    (service) => activeTab === 'all' || service.category === activeTab
  );

  const containerVariants: any = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90 } },
  };

  return (
    <section id="services" className="py-24 bg-brand-cream relative z-30">
      
      {/* Background glow blobs */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-brand-gold-light/25 blur-3xl glow-blob -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-brand-pink/20 blur-3xl glow-blob -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-brand-pink-dark font-bold text-xs tracking-widest uppercase">
            What We Do Best
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-charcoal leading-tight">
            Premium Tailored Services
          </h2>
          <p className="text-sm sm:text-base text-brand-charcoal-light font-sans font-medium">
            Discover a standard of pet indulgence built on wholesome ingredients, certified styles, and spectacular celebration themes.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-16" role="tablist" aria-label="Service Categories">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls="services-grid"
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-brand-pink-dark text-white shadow-md shadow-brand-pink-dark/25 scale-105'
                  : 'bg-white border border-brand-pink/55 text-brand-charcoal hover:bg-brand-pink-light/35'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <motion.div
          id="services-grid"
          role="tabpanel"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredServices.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white rounded-3xl border border-brand-pink-light/50 overflow-hidden shadow-sm hover:shadow-xl hover:border-brand-pink/50 transition-all duration-300 flex flex-col h-full"
            >
              {/* Image Frame */}
              <div className="h-56 relative overflow-hidden bg-brand-pink/10">
                <OptimizedImage
                  src={service.image}
                  alt={service.name}
                  fill
                  className="object-cover transform hover:scale-105 transition-transform duration-500"
                />
                
                {/* Category Icon Badge */}
                <span className="absolute top-4 left-4 glass-card border border-brand-pink/50 px-3.5 py-1.5 rounded-full font-display text-[10px] font-bold text-brand-pink-dark flex items-center gap-1.5 shadow-sm">
                  <IconMapper name={service.iconName} className="w-3.5 h-3.5 fill-current" />
                  {service.category === 'bakery' ? 'Bakery' : service.category === 'grooming' ? 'Grooming' : service.category === 'parties' ? 'Parties' : 'Restaurant'}
                </span>
              </div>

              {/* Description Body */}
              <div className="p-6 flex-grow flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-brand-charcoal leading-snug">
                    {service.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-charcoal-light leading-relaxed font-sans font-medium">
                    {service.description}
                  </p>
                  
                  {/* Detailed Features */}
                  <ul className="space-y-2 pt-2" aria-label="Service Features">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-brand-charcoal-light font-medium leading-normal">
                        <span className="text-brand-pink-dark mt-0.5 font-bold" aria-hidden="true">•</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Pricing & CTA */}
                <div className="border-t border-brand-pink-light/45 pt-4 flex items-center justify-between mt-auto">
                  <div>
                    <span className="text-[10px] text-brand-charcoal-light uppercase font-bold tracking-wider">Starts at</span>
                    <p className="font-display font-extrabold text-brand-pink-dark text-base sm:text-lg mt-0.5">
                      {service.priceRange}
                    </p>
                  </div>
                  <button
                    onClick={() => onSelectService(service.id)}
                    aria-label={`Get a quote for ${service.name}`}
                    className="bg-brand-pink-light hover:bg-brand-pink-dark hover:text-white text-brand-pink-dark font-extrabold text-xs px-5 py-3 rounded-full shadow-inner border border-brand-pink/30 transition-all duration-200"
                  >
                    Get a Quote
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
