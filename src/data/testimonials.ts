export interface Testimonial {
  id: string;
  petName: string;
  petBreed: string;
  ownerName: string;
  rating: number;
  text: string;
  date: string;
  source: 'Google' | 'Instagram' | 'Direct';
}

export const testimonials: Testimonial[] = [
  {
    id: 'review-1',
    petName: 'Bella',
    petBreed: 'Golden Retriever',
    ownerName: 'Sarah K.',
    rating: 5,
    text: 'We celebrated Bella\'s 3rd birthday here and I was blown away! The chalkboard signage saying "Welcome to Happy Bark Day, We Love You" was such an adorable touch. The setup with balloons and fresh flowers was so beautiful, and Bella absolutely loved her handmade peanut butter cake. Truly the best dog birthday party planner in Dubai!',
    date: '2 weeks ago',
    source: 'Google'
  },
  {
    id: 'review-2',
    petName: 'Milo',
    petBreed: 'Pug',
    ownerName: 'Faisal A.',
    rating: 5,
    text: 'The staff are incredibly lovely and welcoming. Milo is usually terrified of grooming, but the stylists here are so gentle and calm. During the groom, they actually noticed a minor skin allergy forming on his back leg and let me know immediately so I could get it checked. That level of care is rare. Highly recommend their Gentle Grooming!',
    date: '1 month ago',
    source: 'Google'
  },
  {
    id: 'review-3',
    petName: 'Coco',
    petBreed: 'Poodle',
    ownerName: 'Elena V.',
    rating: 5,
    text: 'Hands down the best dog bakery in the UAE. The 3D custom cake they made to look exactly like Coco was an absolute masterpiece! It\'s clear these treats are handmade with so much love and care, and they only use healthy ingredients. Our guests (both humans and dogs) had the best time!',
    date: '3 weeks ago',
    source: 'Instagram'
  },
  {
    id: 'review-4',
    petName: 'Teddy',
    petBreed: 'Pomeranian',
    ownerName: 'Aisha M.',
    rating: 5,
    text: 'Happy Bark Day is our weekly happy place. The atmosphere is warm, pink, and joyful. Ted gets his signature spa therapy and a customized pupcake while I enjoy seeing him treated like royalty. It\'s clean, municipality approved, and run by the sweetest team of dog lovers!',
    date: '2 months ago',
    source: 'Google'
  }
];
