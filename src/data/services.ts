export interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: 'restaurant' | 'bakery' | 'grooming' | 'parties';
  priceRange: string;
  duration?: string;
  iconName: string;
  features: string[];
  image: string;
}

export const services: Service[] = [
  {
    id: 'bakery-custom-cakes',
    name: 'Customized 2D & 3D Dog Cakes',
    slug: 'custom-dog-cakes',
    description: 'Adorably detailed bespoke birthday cakes handcrafted with human-grade, dog-friendly ingredients. From simple 2D designs to spectacular 3D puppy replicas, custom-designed to match your party theme.',
    category: 'bakery',
    priceRange: 'AED 150 - AED 450',
    iconName: 'Cake',
    features: [
      '100% dog-safe recipes (no salt, no sugar, no artificial preservatives)',
      'Choose between organic beef, organic chicken, salmon, or sweet potato base',
      'Elaborate 2D flat designs and full 3D sculpted replicas available',
      'Free personalization with dog\'s name and age'
    ],
    image: 'https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'bakery-luxury-treats',
    name: 'Luxury Dog Cake & Bakery Treats',
    slug: 'luxury-bakery-treats',
    description: 'A delectable selection of daily-baked artisanal goods for your pup, including gourmet cookies, decorated donuts, tarts, and customized pupcakes that look like premium high-tea treats.',
    category: 'bakery',
    priceRange: 'AED 15 - AED 85',
    iconName: 'Cookie',
    features: [
      'Baked fresh daily in our Madison Residence kitchen',
      'Wheat-free and gluten-free options available for sensitive tummies',
      'Decorated with natural vegetable-based icing and colors',
      'Perfect for daily rewards or high-value training treats'
    ],
    image: 'https://images.unsplash.com/photo-1608454367599-c11394c16a69?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'bakery-pupcakes',
    name: 'Customized Pupcakes',
    slug: 'customized-pupcakes',
    description: 'Miniature cupcakes designed exclusively for dogs, beautifully piped with sugar-free potato-frosting swirls and topped with tasty treats. A perfect bite-sized birthday indulgence.',
    category: 'bakery',
    priceRange: 'AED 25 - AED 120 (per box)',
    iconName: 'Cupcake',
    features: [
      'Soft sponge bases made from carrot, apple, or peanut butter',
      'Creamy, dog-approved cream cheese or mashed potato icing',
      'Available in individual portions or boxes of 4, 6, and 12',
      'Custom theme toppings matching party colors'
    ],
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'grooming-gentle',
    name: 'Gentle Grooming Salon',
    slug: 'gentle-grooming',
    description: 'A stress-free grooming experience led by our certified pet stylists who specialize in anxious or senior dogs. We prioritize pet comfort, using calming techniques and organic, tear-free shampoos.',
    category: 'grooming',
    priceRange: 'AED 120 - AED 280',
    duration: '60 - 90 mins',
    iconName: 'Scissors',
    features: [
      'One-on-one gentle handling with no cage waiting times',
      'Thorough double-coat wash, blow dry, nail clipping, and ear cleaning',
      'Stylists actively inspect and report any skin, joint, or ear health issues',
      'Premium organic, hypoallergenic shampoos customized for your dog\'s coat type'
    ],
    image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'grooming-spa',
    name: 'HBD Signature Spa Therapy',
    slug: 'hbd-spa-therapy',
    description: 'Treat your canine companion to premium relaxation with our mineral mud baths, soothing paw massages, and dead-sea salt scrubs designed to relieve dry skin, shedding, and muscle tension.',
    category: 'grooming',
    priceRange: 'AED 180 - AED 350',
    duration: '45 - 75 mins',
    iconName: 'Sparkles',
    features: [
      'Relieving dead-sea mineral mud wrap to hydrate coat and skin',
      'Deep conditioning paw soak with organic coconut oil massage',
      'Soothing aromatherapy treatment using dog-safe lavender extracts',
      'Helps significantly reduce shedding and undercoat build-up'
    ],
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'parties-birthday',
    name: 'HBD Birthday Parties',
    slug: 'birthday-parties',
    description: 'Let us plan the ultimate birthday bash for your dog! Hosted in our beautiful, air-conditioned cafe or in your backyard, complete with balloon arches, handwritten chalkboard signs, custom cake setups, and doggy party games.',
    category: 'parties',
    priceRange: 'AED 500 - AED 2,500',
    duration: '2 - 3 hours',
    iconName: 'Gift',
    features: [
      'Private booking of our premium Majan café space',
      'Stunning customized setups with flowers, custom banners, and balloon displays',
      'Signature "Welcome to Happy Bark Day, We Love You" chalkboard signage',
      'Includes a birthday cake ceremony and fun games led by our friendly staff'
    ],
    image: 'https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'parties-catering',
    name: 'Gourmet Party Catering',
    slug: 'party-catering',
    description: 'Impress the VIPs (Very Important Pups) with custom food spreads. Featuring mini meat patties, pupcakes, doggy pizzas, and fresh, pet-safe juices served on elegant tiered platters.',
    category: 'parties',
    priceRange: 'AED 45 - AED 120 per pup',
    iconName: 'Utensils',
    features: [
      'Gourmet, healthy pup buffet featuring single-protein appetizers',
      'Beautiful aesthetic presentation on premium child-friendly, dog-safe platters',
      'Doggy drinks station featuring "Bark Beer" (bone broth) and "Pawsmo" juice',
      'Accommodates specific allergies and food sensitivities'
    ],
    image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=600'
  }
];
