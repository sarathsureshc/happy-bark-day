'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustStrip from '@/components/TrustStrip';
import Story from '@/components/Story';
import Services from '@/components/Services';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import FeaturedIn from '@/components/FeaturedIn';
import BookingForm from '@/components/BookingForm';
import Instagram from '@/components/Instagram';
import StickyCTA from '@/components/StickyCTA';
import ExitModal from '@/components/ExitModal';
import Footer from '@/components/Footer';

export default function Home() {
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    const target = document.querySelector('#booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleClearService = () => {
    setSelectedServiceId(null);
  };

  return (
    <>
      <Navbar />
      <Hero />
      <TrustStrip />
      <Services onSelectService={handleSelectService} />
      <Story />
      <FeaturedIn />
      <Gallery />
      <Reviews />
      <BookingForm selectedServiceId={selectedServiceId} onClearService={handleClearService} />
      <Instagram />
      <ExitModal />
      <StickyCTA />
      <Footer />
    </>
  );
}
