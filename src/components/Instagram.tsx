'use client';

import { Heart, MessageCircle } from 'lucide-react';
import Instagram from '@/components/icons/Instagram';
import OptimizedImage from './OptimizedImage';

export default function InstagramFeed() {
  const feeds = [
    {
      id: 'ig-1',
      img: 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&q=80&w=350',
      likes: '142',
      comments: '12',
    },
    {
      id: 'ig-2',
      img: 'https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=350',
      likes: '98',
      comments: '5',
    },
    {
      id: 'ig-3',
      img: 'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&q=80&w=350',
      likes: '235',
      comments: '34',
    },
    {
      id: 'ig-4',
      img: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=350',
      likes: '110',
      comments: '8',
    },
    {
      id: 'ig-5',
      img: 'https://images.unsplash.com/photo-1608454367599-c11394c16a69?auto=format&fit=crop&q=80&w=350',
      likes: '189',
      comments: '19',
    },
    {
      id: 'ig-6',
      img: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=350',
      likes: '312',
      comments: '42',
    },
  ];

  return (
    <section className="bg-white border-t border-brand-pink-light/35 relative z-30" aria-label="Instagram Social Proof Feed">
      {/* Header */}
      <div className="py-12 text-center space-y-2">
        <a
          href="https://www.instagram.com/happybarkday_uae"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 group hover:text-brand-pink-dark transition-colors"
          aria-label="Visit Happy Bark Day Instagram Profile"
        >
          <span className="bg-brand-pink-light text-brand-pink-dark p-2 rounded-xl group-hover:scale-105 transition-transform duration-200 shadow-sm border border-brand-pink/30">
            <Instagram className="w-5 h-5" />
          </span>
          <span className="font-display text-xl font-bold text-brand-charcoal group-hover:text-brand-pink-dark">
            @happybarkday_uae
          </span>
        </a>
        <p className="text-xs text-brand-charcoal-light font-bold">
          6,680+ Followers • 4,712+ Posts
        </p>
      </div>

      {/* Grid Strip */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-t border-brand-pink-light/30">
        {feeds.map((feed) => (
          <a
            key={feed.id}
            href="https://www.instagram.com/happybarkday_uae"
            target="_blank"
            rel="noopener noreferrer"
            className="relative aspect-square overflow-hidden group cursor-pointer"
            aria-label={`View Instagram post with ${feed.likes} likes`}
          >
            <OptimizedImage
              src={feed.img}
              alt=""
              fill
              className="object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-brand-charcoal/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-white font-sans font-bold text-sm">
              <span className="flex items-center gap-1.5">
                <Heart className="w-4 h-4 fill-current text-white" aria-hidden="true" />
                {feed.likes}
              </span>
              <span className="flex items-center gap-1.5">
                <MessageCircle className="w-4 h-4 fill-current text-white" aria-hidden="true" />
                {feed.comments}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
