'use client';

import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Mail, User, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { services } from '@/data/services';

interface BookingFormProps {
  selectedServiceId: string | null;
  onClearService: () => void;
}

interface FormState {
  dogName: string;
  dogBreed: string;
  dogAge: string;
  ownerName: string;
  email: string;
  phone: string;
  eventDate: string;
  packageType: string;
  notes: string;
}

const initialFormState: FormState = {
  dogName: '',
  dogBreed: '',
  dogAge: '',
  ownerName: '',
  email: '',
  phone: '',
  eventDate: '',
  packageType: '',
  notes: '',
};

export default function BookingForm({ selectedServiceId, onClearService }: BookingFormProps) {
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Sync selectedServiceId from parent component (e.g. Services grid click)
  useEffect(() => {
    if (selectedServiceId) {
      setFormData((prev) => ({ ...prev, packageType: selectedServiceId }));
    }
  }, [selectedServiceId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const tempErrors: Partial<FormState> = {};
    let isValid = true;

    if (!formData.dogName.trim()) {
      tempErrors.dogName = 'Dog name is required';
      isValid = false;
    }
    if (!formData.dogBreed.trim()) {
      tempErrors.dogBreed = 'Breed is required';
      isValid = false;
    }
    if (!formData.ownerName.trim()) {
      tempErrors.ownerName = 'Your name is required';
      isValid = false;
    }
    
    // Email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    // Phone validation
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
      isValid = false;
    }

    // Event Date validation
    if (!formData.eventDate) {
      tempErrors.eventDate = 'Event date is required';
      isValid = false;
    } else {
      const selectedDate = new Date(formData.eventDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        tempErrors.eventDate = 'Date cannot be in the past';
        isValid = false;
      }
    }

    if (!formData.packageType) {
      tempErrors.packageType = 'Please select a service or package';
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      console.log('Submitting Bark Day booking form data:', formData);
      
      // Simulating MERN stack REST API endpoint delivery
      // TODO: wire to backend API (e.g. POST /api/bookings)
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        setFormData(initialFormState);
        onClearService();
      }, 1500);
    }
  };

  return (
    <section id="booking" className="py-20 bg-brand-cream-light relative z-30 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Booking Context Left Column */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-center">
            <span className="text-brand-pink-dark font-bold text-sm tracking-wider uppercase">
              Get in Touch
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-charcoal leading-tight">
              Plan Your Pup&apos;s Next Custom Celebration
            </h2>
            <p className="text-sm sm:text-base text-brand-charcoal-light leading-relaxed font-sans">
              Have a birthday coming up, or want to lock in a premium pampering session? Fill out our inquiry form, and our party consultants will get back to you within 24 hours to organize the perfect setup.
            </p>

            <div className="space-y-4 pt-4 border-t border-brand-pink-light/60">
              <p className="text-xs font-bold text-brand-charcoal uppercase tracking-wider">
                Direct Contact Options:
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/971506761031?text=Hi%20Happy%20Bark%20Day!%20I%20would%20like%20to%20inquire%20about%20a%20birthday%20party%20booking."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 border border-brand-pink text-brand-charcoal bg-white py-3.5 px-6 rounded-full text-sm font-bold shadow-sm hover:bg-brand-pink-light/35 transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-pink-dark fill-current animate-bounce" />
                  <span>WhatsApp Booking</span>
                </a>
                <a
                  href="tel:+971506761031"
                  className="flex-1 flex items-center justify-center gap-2 bg-brand-pink text-brand-pink-dark border border-brand-pink-medium py-3.5 px-6 rounded-full text-sm font-bold shadow-sm hover:bg-brand-pink-medium hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call +971 50 676 1031</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="w-full h-56 rounded-3xl overflow-hidden border border-brand-pink/50 shadow-md relative group mt-4">
              <iframe
                title="Happy Bark Day Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3612.4439002237894!2d55.3789308!3d25.1207198!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6448e89cf8b9%3A0xe54d6faeb6fbe6cb!2sMadison%20Residences%20-%20Majan%20-%20Wadi%20Al%20Safa%203%20-%20Dubai!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="filter contrast-95 grayscale-[15%]"
              />
              <div className="absolute bottom-2 left-2 bg-white/95 border border-brand-pink/40 px-3 py-1.5 rounded-xl shadow-md text-[10px] text-brand-charcoal font-semibold">
                📍 Madison Residences, Majan, Dubai
              </div>
            </div>
          </div>

          {/* Form UI Column */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-brand-pink-light/60 rounded-3xl p-6 sm:p-10 shadow-lg relative overflow-hidden">
              
              {submitSuccess ? (
                <div className="py-12 flex flex-col items-center text-center space-y-6 animate-fade-in">
                  <div className="w-20 h-20 bg-brand-pink-light text-brand-pink-dark rounded-full flex items-center justify-center shadow-inner">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-2xl text-brand-charcoal">Woof! Inquiry Submitted!</h3>
                    <p className="text-sm text-brand-charcoal-light max-w-md font-sans">
                      Thank you for contacting us! Our team of party and grooming coordinators is already looking over your request. We will reach out to you within 24 hours.
                    </p>
                  </div>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="bg-brand-pink-dark text-white px-8 py-3.5 rounded-full text-sm font-bold shadow-md hover:bg-brand-pink-dark/95 transition-transform active:scale-95"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Step 1: Dog details */}
                  <div className="space-y-4">
                    <h3 className="font-display font-bold text-base sm:text-lg text-brand-charcoal pb-2 border-b border-brand-pink-light/40 flex items-center gap-2">
                      <span className="bg-brand-pink/50 text-brand-pink-dark w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
                      Your Pup&apos;s Info
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Dog Name */}
                      <div className="space-y-1">
                        <label htmlFor="dogName" className="text-xs font-bold text-brand-charcoal-light font-sans">Dog&apos;s Name *</label>
                        <input
                          type="text"
                          id="dogName"
                          name="dogName"
                          placeholder="e.g. Bella"
                          value={formData.dogName}
                          onChange={handleChange}
                          className={`w-full bg-brand-cream-light border rounded-xl px-4 py-3 text-sm outline-none transition-colors ${
                            errors.dogName ? 'border-red-400 focus:border-red-500' : 'border-brand-pink focus:border-brand-pink-dark'
                          }`}
                        />
                        {errors.dogName && (
                          <span className="text-[10px] text-red-500 flex items-center gap-1 font-medium">
                            <ShieldAlert className="w-3 h-3" /> {errors.dogName}
                          </span>
                        )}
                      </div>

                      {/* Dog Breed */}
                      <div className="space-y-1">
                        <label htmlFor="dogBreed" className="text-xs font-bold text-brand-charcoal-light font-sans">Dog&apos;s Breed *</label>
                        <input
                          type="text"
                          id="dogBreed"
                          name="dogBreed"
                          placeholder="e.g. Poodle"
                          value={formData.dogBreed}
                          onChange={handleChange}
                          className={`w-full bg-brand-cream-light border rounded-xl px-4 py-3 text-sm outline-none transition-colors ${
                            errors.dogBreed ? 'border-red-400 focus:border-red-500' : 'border-brand-pink focus:border-brand-pink-dark'
                          }`}
                        />
                        {errors.dogBreed && (
                          <span className="text-[10px] text-red-500 flex items-center gap-1 font-medium">
                            <ShieldAlert className="w-3 h-3" /> {errors.dogBreed}
                          </span>
                        )}
                      </div>

                      {/* Dog Age */}
                      <div className="space-y-1">
                        <label htmlFor="dogAge" className="text-xs font-bold text-brand-charcoal-light font-sans">Dog&apos;s Age</label>
                        <input
                          type="text"
                          id="dogAge"
                          name="dogAge"
                          placeholder="e.g. 2 years"
                          value={formData.dogAge}
                          onChange={handleChange}
                          className="w-full bg-brand-cream-light border border-brand-pink focus:border-brand-pink-dark rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Event Requirements */}
                  <div className="space-y-4">
                    <h3 className="font-display font-bold text-base sm:text-lg text-brand-charcoal pb-2 border-b border-brand-pink-light/40 flex items-center gap-2">
                      <span className="bg-brand-pink/50 text-brand-pink-dark w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
                      Service & Event Details
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Package/Service selector */}
                      <div className="space-y-1">
                        <label htmlFor="packageType" className="text-xs font-bold text-brand-charcoal-light font-sans">Select Service *</label>
                        <select
                          id="packageType"
                          name="packageType"
                          value={formData.packageType}
                          onChange={handleChange}
                          className={`w-full bg-brand-cream-light border rounded-xl px-4 py-3 text-sm outline-none transition-colors ${
                            errors.packageType ? 'border-red-400 focus:border-red-500' : 'border-brand-pink focus:border-brand-pink-dark'
                          }`}
                        >
                          <option value="">-- Choose a Service --</option>
                          {services.map((svc) => (
                            <option key={svc.id} value={svc.id}>
                              {svc.name}
                            </option>
                          ))}
                        </select>
                        {errors.packageType && (
                          <span className="text-[10px] text-red-500 flex items-center gap-1 font-medium">
                            <ShieldAlert className="w-3 h-3" /> {errors.packageType}
                          </span>
                        )}
                      </div>

                      {/* Event/Appointment Date */}
                      <div className="space-y-1">
                        <label htmlFor="eventDate" className="text-xs font-bold text-brand-charcoal-light font-sans">Preferred Date *</label>
                        <input
                          type="date"
                          id="eventDate"
                          name="eventDate"
                          value={formData.eventDate}
                          onChange={handleChange}
                          className={`w-full bg-brand-cream-light border rounded-xl px-4 py-3 text-sm outline-none transition-colors ${
                            errors.eventDate ? 'border-red-400 focus:border-red-500' : 'border-brand-pink focus:border-brand-pink-dark'
                          }`}
                        />
                        {errors.eventDate && (
                          <span className="text-[10px] text-red-500 flex items-center gap-1 font-medium">
                            <ShieldAlert className="w-3 h-3" /> {errors.eventDate}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Contact Info */}
                  <div className="space-y-4">
                    <h3 className="font-display font-bold text-base sm:text-lg text-brand-charcoal pb-2 border-b border-brand-pink-light/40 flex items-center gap-2">
                      <span className="bg-brand-pink/50 text-brand-pink-dark w-6 h-6 rounded-full flex items-center justify-center text-xs">3</span>
                      Your Contact Info
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Owner Name */}
                      <div className="space-y-1">
                        <label htmlFor="ownerName" className="text-xs font-bold text-brand-charcoal-light font-sans">Owner Name *</label>
                        <input
                          type="text"
                          id="ownerName"
                          name="ownerName"
                          placeholder="Your Name"
                          value={formData.ownerName}
                          onChange={handleChange}
                          className={`w-full bg-brand-cream-light border rounded-xl px-4 py-3 text-sm outline-none transition-colors ${
                            errors.ownerName ? 'border-red-400 focus:border-red-500' : 'border-brand-pink focus:border-brand-pink-dark'
                          }`}
                        />
                        {errors.ownerName && (
                          <span className="text-[10px] text-red-500 flex items-center gap-1 font-medium">
                            <ShieldAlert className="w-3 h-3" /> {errors.ownerName}
                          </span>
                        )}
                      </div>

                      {/* Phone */}
                      <div className="space-y-1">
                        <label htmlFor="phone" className="text-xs font-bold text-brand-charcoal-light font-sans">Phone Number *</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          placeholder="e.g. +971 50..."
                          value={formData.phone}
                          onChange={handleChange}
                          className={`w-full bg-brand-cream-light border rounded-xl px-4 py-3 text-sm outline-none transition-colors ${
                            errors.phone ? 'border-red-400 focus:border-red-500' : 'border-brand-pink focus:border-brand-pink-dark'
                          }`}
                        />
                        {errors.phone && (
                          <span className="text-[10px] text-red-500 flex items-center gap-1 font-medium">
                            <ShieldAlert className="w-3 h-3" /> {errors.phone}
                          </span>
                        )}
                      </div>

                      {/* Email */}
                      <div className="space-y-1">
                        <label htmlFor="email" className="text-xs font-bold text-brand-charcoal-light font-sans">Email Address *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          placeholder="name@domain.com"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full bg-brand-cream-light border rounded-xl px-4 py-3 text-sm outline-none transition-colors ${
                            errors.email ? 'border-red-400 focus:border-red-500' : 'border-brand-pink focus:border-brand-pink-dark'
                          }`}
                        />
                        {errors.email && (
                          <span className="text-[10px] text-red-500 flex items-center gap-1 font-medium">
                            <ShieldAlert className="w-3 h-3" /> {errors.email}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Step 4: Notes */}
                  <div className="space-y-2">
                    <label htmlFor="notes" className="text-xs font-bold text-brand-charcoal-light font-sans">
                      Special requests, allergy notes or party theme ideas
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      placeholder="Let us know if your dog has allergies (e.g. beef/chicken), preferred cake shapes (e.g. 3D Poodle), or special birthday themes..."
                      value={formData.notes}
                      onChange={handleChange}
                      className="w-full bg-brand-cream-light border border-brand-pink focus:border-brand-pink-dark rounded-2xl px-4 py-3 text-sm outline-none transition-colors"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-pink-dark hover:bg-brand-pink-dark/95 text-white py-4 rounded-full font-bold text-sm sm:text-base shadow-lg shadow-brand-pink-dark/20 transform transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-55 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending Request...' : 'Submit Inquiry / Request Quote'}
                  </button>

                  <p className="text-[10px] text-center text-brand-charcoal-light/70 font-sans leading-normal">
                    🔒 We care about your data. Your information is strictly used to schedule your pet&apos;s reservation and cake orders.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
