export interface GalleryItem {
  id: string;
  category: 'cakes' | 'parties' | 'grooming' | 'cafe';
  title: string;
  imageUrl: string;
  caption: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'gallery-1',
    category: 'cakes',
    title: 'Custom 3D Puppy Cake',
    imageUrl: 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&q=80&w=600',
    caption: 'Bespoke organic chicken and sweet potato birthday cake sculpted to look like the birthday pup!'
  },
  {
    id: 'gallery-2',
    category: 'parties',
    title: 'Bark Day Celebration Setup',
    imageUrl: 'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&q=80&w=600',
    caption: 'Chalkboard signage, balloon arch, and customized table setup in Majan for Bella\'s 3rd birthday.'
  },
  {
    id: 'gallery-3',
    category: 'grooming',
    title: 'Signature Mud Bath Spa',
    imageUrl: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=600',
    caption: 'A relaxing dead-sea mineral mud treatment to soothe skin and reduce shedding for Milo.'
  },
  {
    id: 'gallery-4',
    category: 'cafe',
    title: 'BFFs Cafe Hangout',
    imageUrl: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=600',
    caption: 'Two happy regulars enjoying their weekend doggy cupcakes and bone broth.'
  },
  {
    id: 'gallery-5',
    category: 'cakes',
    title: 'Gourmet Custom Pupcakes',
    imageUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=600',
    caption: 'Artisanal carrot pupcakes topped with dog-safe pink cream cheese swirls and flowers.'
  },
  {
    id: 'gallery-6',
    category: 'parties',
    title: 'Doggy Guests Catering Table',
    imageUrl: 'https://images.unsplash.com/photo-1608454367599-c11394c16a69?auto=format&fit=crop&q=80&w=600',
    caption: 'A tiered buffet of doggy donuts, cookies, and mini beef patties for a group party.'
  },
  {
    id: 'gallery-7',
    category: 'grooming',
    title: 'Certified Blow Dry & Styling',
    imageUrl: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=600',
    caption: 'Gentle drying and professional grooming for a happy Pomeranian guest.'
  },
  {
    id: 'gallery-8',
    category: 'cafe',
    title: 'Welcome to Happy Bark Day',
    imageUrl: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&q=80&w=600',
    caption: 'Welcoming smiles and pet-friendly vibes inside our Madison Residences location.'
  }
];
