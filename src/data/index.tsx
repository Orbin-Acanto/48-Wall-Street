import { EventShowcaseProps } from '@/components/EventDetails';
import {
  Amenity,
  GPhoto,
  Hotspot,
  Photo,
  Product,
  TeamMember,
  Testimonial,
  VideoItem,
  ViewPoint,
} from '@/types';
import { ExportFormat, LegendItemConfig, Tool } from '@/types/floorplan.types';
import {
  Calendar,
  Users,
  Sparkles,
  Star,
  Crown,
  Dice5,
  PartyPopper,
  Layers,
  Grid3x3,
  Box,
  Wine,
} from 'lucide-react';
import * as THREE from 'three';

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      'Michael, Lauren, Andrew, and the entire 48 Wall Street event team were absolutely incredible. From day one, they became a true extension of our team while helping us plan our first conference on Wall Street. Their professionalism, experience, and attention to detail played a pivotal role in the enormous success of our event, and we are truly thankful. Michael’s recommendations on everything from sound and staging to the overall vibe and flow of the event were second to none. You can immediately tell why this team has been a leader in the event space for over 30 years. If you’re looking to host a world-class event in New York City, there’s nobody better.',
    author: 'Anthony Gallo',
    event: '',
    details: '',
    image: '',
    imageLabel: '',
  },
  {
    id: 2,
    quote:
      'Cannot recommend enough 48 Wall Street as an event venue. Not only is the space spectacular, but Michael & team could not have been more supportive, helpful and professional throughout the event. The service was exceptional, and we really treated like part of the family. If you’re looking for a high class venue in the heart of the financial district - 48 Wall Street is your best bet.',
    author: 'Michelle Fotopoulou',
    event: '',
    details: '',
    image: '',
    imageLabel: '',
  },
  {
    id: 3,
    quote:
      'A Remarkable Wedding Venue. What an amazing venue. Grand but intimate, this venue offers the best of both worlds. It’s old world charm made this the perfect venue for my wife and I to celebrate our wedding. The hospitality team MMEink the runs the venue took care of everything thing for us from start to finish. MMEink took care of all the hospitality and production needs all the way down to the wedding favors which made planning an out of state wedding super easy. I highly recommend 48 Wall Street for anyone looking to host a first-class NYC style wedding!',
    author: 'Joe and C',
    event: '',
    details: '',
    image: '',
    imageLabel: '',
  },
];

export const amenities: Amenity[] = [
  {
    icon: '/shared/icons/square-icon.svg',
    title: '12,500 SQFT.',
    description: 'Usable Space',
  },
  {
    icon: '/shared/icons/ceiling-icon.svg',
    title: 'HIGH CEILING +',
    description: 'pin spot lighting system',
  },
  {
    icon: '/shared/icons/additional-space.svg',
    title: 'ADDITIONAL SPACE',
    description: 'concourse level',
  },
  {
    icon: '/shared/icons/coat-icon.svg',
    title: 'COAT CHECK',
    description: 'attendants',
  },
  {
    icon: '/shared/icons/door-icon.svg',
    title: 'PRIVATE ENTRANCE',
    description: 'attended elevators',
  },

  {
    icon: '/shared/icons/people-icon.svg',
    title: 'EVENT MANAGER',
    description: 'on-site',
  },
];

export const photos: Photo[] = [
  {
    src: '/gallery/gallery-04.jpg',
    alt: 'Chess boards set on long tables with national flags in the banking hall',
    span: 'small',
  },
  {
    src: '/gallery/gallery-03.jpg',
    alt: 'Cocktail tables and large screens lit green and pink in the banking hall',
    span: 'tall',
  },
  {
    src: '/gallery/gallery-02.jpg',
    alt: 'Guests at round tables watching a panel discussion on stage',
    span: 'large',
  },
  {
    src: '/gallery/gallery-05.webp',
    alt: 'Gala dinner tables with navy linens under blue light',
    span: 'tall',
  },
  {
    src: '/gallery/gallery-06.jpg',
    alt: 'Rows of chairs facing a conference stage under a chandelier',
    span: 'wide',
  },
  {
    src: '/gallery/corporate/corporate-03.jpg',
    alt: 'Two speakers in armchairs on a conference stage',
    span: 'small',
  },
];

export const emptyFashionVenue: Photo[] = [
  {
    src: '/spaces/empty-venue/gallery-03.jpg',
    alt: 'Empty 48 Wall Street',
    span: 'small',
  },
  {
    src: '/spaces/empty-venue/gallery-02.jpg',
    alt: 'Empty 48 Wall Street',
    span: 'tall',
  },
  {
    src: '/spaces/empty-venue/gallery-01.jpg',
    alt: 'Empty 48 Wall Street',
    span: 'large',
  },
  {
    src: '/spaces/empty-venue/gallery-04.jpg',
    alt: 'Empty 48 Wall Street',
    span: 'tall',
  },
  {
    src: '/spaces/empty-venue/gallery-06.jpg',
    alt: 'Empty 48 Wall Street',
    span: 'wide',
  },
  {
    src: '/spaces/empty-venue/gallery-05.jpg',
    alt: 'Empty 48 Wall Street',
    span: 'small',
  },
];

export const portfolioVideos: VideoItem[] = [
  {
    id: 1,
    title: 'Elegant Corporate Gala 2024',
    category: 'corporate',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://placehold.co/800x450',
    description:
      'A stunning corporate gala featuring 300+ guests in our Grand Mezzanine',
  },
  {
    id: 2,
    title: 'Sarah & Michael Wedding',
    category: 'wedding',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://placehold.co/800x450',
    description: 'An unforgettable wedding celebration at 48 Wall Street',
  },
  {
    id: 3,
    title: 'Tech Summit 2024',
    category: 'corporate',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://placehold.co/800x450',
    description: 'Leading technology conference with 500+ attendees',
  },
  {
    id: 4,
    title: 'Emily & James Reception',
    category: 'wedding',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://placehold.co/800x450',
    description: 'Romantic wedding reception in our historic venue',
  },
  {
    id: 5,
    title: 'Annual Charity Gala',
    category: 'special',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://placehold.co/800x450',
    description: 'Fundraising gala supporting local communities',
  },
  {
    id: 6,
    title: 'Product Launch Event',
    category: 'corporate',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://placehold.co/800x450',
    description: 'Exclusive product reveal and celebration',
  },
];

type NavSubItem = { name: string; href: string; external?: boolean };
type NavItem = {
  name: string;
  href: string;
  external?: boolean;
  dropdown?: NavSubItem[];
};

export const navItems: NavItem[] = [
  {
    name: 'About',
    href: '/about',
    dropdown: [
      { name: 'About 48 Wall St', href: '/about' },
      { name: 'Video Gallery', href: '/about/event-video' },
      { name: 'Digital Brochure', href: '/about/digital-brochure' },
      { name: 'Virtual Tour', href: '/about/virtual-tour' },
      { name: 'Floor Plans', href: '/about/floor-plans' },
      { name: 'Create Your Floor Plan', href: '/about/customize-plan' },
      { name: 'Rules & Regulations', href: '/about/rules-regulations' },
      { name: 'FAQ', href: '/faq' },
    ],
  },
  {
    name: 'Spaces',
    href: '/spaces/banking-hall',
    dropdown: [
      { name: 'Grand Mezzanine', href: '/spaces/grand-mezzanine' },
      { name: 'Upper Mezzanine', href: '/spaces/upper-mezzanine' },
      { name: 'Banking Hall', href: '/spaces/banking-hall' },
      { name: 'The Alexander Hamilton Office', href: '/spaces/hamilton-room' },
      { name: 'Concourse Vault Level', href: '/spaces/concourse-level' },
      { name: 'Alexander Hamilton Ballroom', href: '/spaces/5th-floor' },
    ],
  },
  {
    name: 'Events',
    href: '/events/corporate',
    dropdown: [
      { name: 'Corporate Events', href: '/events/corporate' },
      { name: 'Conferences', href: '/events/conferences' },
      { name: 'Galas', href: '/events/galas' },
      { name: 'Private Parties', href: '/events/private-parties' },
      { name: 'Fashion Shows', href: '/events/fashion-shows' },
      { name: 'Film & TV Shoots', href: '/events/film-shoots' },
      { name: 'Non-Profit Events', href: '/events/non-profit' },
      { name: 'Weddings', href: '/events/weddings' },
      { name: 'Bar & Bat Mitzvahs', href: '/events/bar-bat-mitzvahs' },
      { name: 'Holiday Events', href: '/events/holiday-events' },
    ],
  },
  {
    name: 'Services',
    href: '/services/production',
    dropdown: [
      { name: 'Event Production', href: '/services/production' },
      { name: 'Event Catering', href: '/services/catering' },
      // { name: 'Event Rentals', href: '/services/rentals' },
    ],
  },
  {
    name: 'Rentals',
    href: '/rentals',
  },
  {
    name: 'Gallery',
    href: '/gallery',
    dropdown: [
      { name: 'Corporate', href: '/gallery?tab=corporate' },
      { name: 'Wedding', href: '/gallery?tab=wedding' },
      { name: 'Fashion', href: '/gallery?tab=fashion' },
      { name: 'Film & TV', href: '/gallery?tab=film' },
      { name: 'Bar & Bat Mitzvahs', href: '/gallery?tab=bar' },
      { name: 'Holiday Events', href: '/gallery?tab=holiday' },
      { name: 'Non-Profit', href: '/gallery?tab=nonprofit' },
    ],
  },
  {
    name: 'Vendors',
    href: '/vendors',
    dropdown: [
      {
        name: 'FiDi Hospitality',
        href: '/vendors#fidi-hospitality',
      },
      {
        name: "Tardi's Catering",
        href: '/vendors#tardis-catering',
      },
      {
        name: 'MME Worldwide',
        href: '/vendors#mme-worldwide',
      },
      {
        name: 'Mikey Mike Entertainment',
        href: '/vendors#mikey-mike-entertainment',
      },
    ],
  },
  { name: 'Location', href: '/location' },
  {
    name: 'Contact',
    href: '/contact',
    dropdown: [
      { name: 'Contact Us', href: '/contact' },
      { name: 'Build a Proposal', href: '/proposal' },
    ],
  },
];

export const footerLinks = {
  about: [
    { name: 'Our Story', href: '/about' },
    { name: 'Video Gallery', href: '/about/event-video' },
    { name: 'Digital Brochure', href: '/about/digital-brochure' },
    { name: 'Virtual Tour', href: '/about/virtual-tour' },
    { name: 'Floor Plans', href: '/about/floor-plans' },
    { name: 'Create Your Floor Plan', href: '/about/customize-plan' },
    { name: 'Rules & Regulations', href: '/about/rules-regulations' },
    { name: 'FAQ', href: '/faq' },
  ],
  events: [
    { name: 'Corporate Events', href: '/events/corporate' },
    { name: 'Conferences', href: '/events/conferences' },
    { name: 'Galas', href: '/events/galas' },
    { name: 'Private Parties', href: '/events/private-parties' },
    { name: 'Holiday Events', href: '/events/holiday-events' },
    { name: 'Fashion Shows', href: '/events/fashion-shows' },
    { name: 'Non-Profit Events', href: '/events/non-profit' },
    { name: 'Weddings', href: '/events/weddings' },
    { name: 'Bar & Bat Mitzvahs', href: '/events/bar-bat-mitzvahs' },
  ],
  services: [
    { name: 'Event Production', href: '/services/production' },
    { name: 'Event Catering', href: '/services/catering' },
    { name: 'Event Rentals', href: '/services/rentals' },
    { name: 'Photo Gallery', href: '/gallery' },
    { name: 'Build a Proposal', href: '/proposal' },
  ],
};

export const socialLinks = [
  {
    icon: '/shared/icons/facebook.svg',
    href: 'https://www.facebook.com/48wallst/',
    label: 'Facebook',
  },
  // { icon: '/shared/icons/x.svg', href: 'https://x.com', label: 'X' },
  {
    icon: '/shared/icons/instagram.svg',
    href: 'https://www.instagram.com/48wallst/',
    label: 'Instagram',
  },
  // {
  //   icon: '/shared/icons/youtube.svg',
  //   href: 'https://www.youtube.com/@Mmeink1',
  //   label: 'YouTube',
  // },
];

export const teamMembers: TeamMember[] = [
  {
    name: 'Micheal Tardi',
    title: 'Owner',
    image: '/about/team/michael.jpg',
  },
  {
    name: 'Lauren Leuci',
    title: 'Director of Sales',
    image: '/about/team/lauren.webp',
  },
  {
    name: 'Andrew Heaton',
    title: 'Director of Operations',
    image: '/about/team/andy.webp',
  },
];

export { galleryPhotos } from './galleryPhotos';

export const locations = [
  {
    name: 'Grand Mezzanine Banking Hall',
    address: '350 Fifth Avenue, New York, NY 10118',
    capacity: '350 seated | 500 cocktail reception',
    features: [
      'Original 30-foot coffered ceilings',
      'Stunning Palladian windows',
      'Grand marble staircase entrance',
      '1920s architectural details',
    ],
    image: '/about/gallery-01.jpg',
    type: 'Explore Grand Ballroom',
    sqft: '9,000 sq ft',
  },
  {
    name: 'Concourse Level',
    address: '120 Riverside Drive, New York, NY 10024',
    capacity: '200 guests',
    features: [
      'Divisible into six separate breakout rooms',
      'Ideal for meetings, workshops, and lectures',
      'Perfect for cocktail hours and VIP lounges',
      'Climate-controlled environment',
    ],
    image: '/about/gallery-04.jpg',
    type: 'Discover Breakout Spaces',
    sqft: '3,000 sq ft',
  },
];

export const venues = [
  {
    icon: Calendar,
    title: 'Corporate Events',
    desc: 'From executive board meetings and annual conferences to product launches and holiday celebrations, 48 Wall Street provides the perfect corporate event space in the Financial District. Our flexible layouts, state-of-the-art AV capabilities, and prime Wall Street location make us the preferred choice for companies seeking a historic downtown venue that balances sophistication with functionality.',
  },
  {
    icon: Sparkles,
    title: 'Weddings',
    desc: 'Exchange vows beneath soaring 30-foot ceilings and celebrate your love story in a historic NYC venue steeped in elegance. Our grand mezzanine and stunning architectural details create an unforgettable wedding space on Wall Street for ceremonies and receptions, accommodating up to 350 seated guests with impeccable service and timeless beauty.',
  },
  {
    icon: Users,
    title: 'Social Events',
    desc: "Milestone celebrations deserve a unique event space. Whether you're planning a Bar or Bat Mitzvah, anniversary party, or Sweet 16, our versatile historic venue and dedicated event team ensure every detail reflects your vision. Create memories that will last a lifetime in a setting as special as your occasion.",
  },
  {
    icon: Star,
    title: 'Fashion Shows',
    desc: "Make a statement with your next fashion event in our dramatic, high-ceilinged venue. The grand marble staircase provides the perfect runway entrance, while expansive floor plans offer designers the ideal canvas to showcase collections in Lower Manhattan's most distinctive fashion show event space.",
  },
];

export const locationAmenities = [
  'High-Speed WiFi',
  'Professional A/V Systems',
  'Climate Control',
  'Accessible Parking',
  'On-Site Coordination',
  'Custom Lighting',
  'Flexible Seating',
  'Catering Services',
];

export const categories = [
  { id: 'all', name: 'All Rentals', icon: Sparkles },
  { id: 'furniture', name: 'Event Furniture', icon: Crown },
  { id: 'props', name: 'Themed Props', icon: PartyPopper },
  { id: 'stations', name: 'Bars & Food Stations', icon: Wine },
  // { id: 'interactive', name: 'Interactive', icon: Dice5 },
];

export const themes = [
  { id: 'all', name: 'All Themes' },
  { id: 'modern', name: 'Modern Luxury' },
  { id: 'rustic', name: 'Rustic Charm' },
  { id: 'vintage', name: 'Vintage Elegance' },
  { id: 'tropical', name: 'Tropical Paradise' },
  { id: 'casino', name: 'Casino Night' },
  { id: 'arcade', name: 'Arcade Fun' },
];

export const priceRanges = [
  { id: 'all', name: 'All Prices' },
  { id: 'budget', name: 'Under $100' },
  { id: 'mid', name: '$100 - $500' },
  { id: 'premium', name: '$500+' },
];

export const products: Product[] = [
  {
    id: 1,
    name: 'Black Leather Sofa',
    category: 'furniture',
    theme: 'modern',
    price: 450,
    priceRange: 'mid',
    image: '/rentals/items/black-leather-sofa-1-500x500.jpg',
    rating: 4.8,
    reviews: 124,
    description:
      'Luxurious black leather sofa with contemporary design, perfect for corporate events, lounge areas, and upscale gatherings',
    features: [
      'Seats 3 to 4 people',
      'Premium leather upholstery',
      'Modern aesthetic',
      'Comfortable cushioning',
    ],
    popular: true,
  },
  {
    id: 2,
    name: 'Black Leather Chair',
    category: 'furniture',
    theme: 'vintage',
    price: 12,
    priceRange: 'budget',
    image: '/rentals/items/black-leather-chair-1-500x500.jpg',
    rating: 4.9,
    reviews: 287,
    description:
      'Classic black leather chairs with timeless elegance, ideal for dining events, conferences, and formal occasions',
    features: [
      'Sold individually or in sets',
      'Durable leather',
      'Stackable design',
      'Easy to clean',
    ],
    popular: true,
  },
  {
    id: 3,
    name: 'White Club Chair',
    category: 'furniture',
    theme: 'modern',
    price: 250,
    priceRange: 'mid',
    image: '/rentals/items/white-cosmo-club-chair-rental-1-500x500.jpg',
    rating: 4.7,
    reviews: 93,
    description:
      'Sophisticated white club chair with plush seating, perfect for cocktail parties, photo shoots, and VIP lounge areas',
    features: [
      'Deep cushioned seat',
      'Pristine white upholstery',
      'Statement piece',
      'Photo friendly',
    ],
    popular: true,
  },
  {
    id: 4,
    name: 'Lucite Highboy Table',
    category: 'furniture',
    theme: 'rustic',
    price: 85,
    priceRange: 'budget',
    image: '/rentals/items/lucite-high-boy-1-500x500.jpg',
    rating: 4.6,
    reviews: 156,
    description:
      'Modern transparent lucite highboy table with sleek acrylic design, ideal for cocktail receptions and contemporary events',
    features: [
      'Clear acrylic construction',
      'Bar height',
      'RGB lighting compatible',
      'Minimalist aesthetic',
    ],
    popular: true,
  },
  {
    id: 5,
    name: 'White Pump Highboy Table',
    category: 'furniture',
    theme: 'rustic',
    price: 85,
    priceRange: 'budget',
    image: '/rentals/items/modern-pump-highboy-rental-500x500.jpg',
    rating: 4.6,
    reviews: 156,
    description:
      'Crisp white highboy table with hydraulic pump mechanism, perfect for cocktail hours and standing receptions',
    features: [
      'Adjustable height',
      'Durable white finish',
      'Easy assembly',
      'Versatile styling',
    ],
    popular: false,
  },
  {
    id: 6,
    name: 'Marble Top Gold Highboy Table',
    category: 'furniture',
    theme: 'rustic',
    price: 85,
    priceRange: 'budget',
    image: '/rentals/items/gold-marble-highboy-rental-500x500.jpg',
    rating: 4.6,
    reviews: 156,
    description:
      'Luxurious highboy table featuring genuine marble top and gold finished base, adding elegance to any upscale event',
    features: [
      'Genuine marble surface',
      'Gold metallic base',
      'Bar height',
      'Premium finish',
    ],
    popular: true,
  },
  {
    id: 7,
    name: 'Black Scoop Stool',
    category: 'furniture',
    theme: 'rustic',
    price: 85,
    priceRange: 'budget',
    image: '/rentals/items/black-scoop-stool-1-500x500.jpg',
    rating: 4.6,
    reviews: 156,
    description:
      'Contemporary black scoop stool with ergonomic curved seat, perfect for bars, counters, and modern event spaces',
    features: [
      'Ergonomic scoop design',
      'Matte black finish',
      'Counter height',
      'Stackable',
    ],
    popular: false,
  },
  {
    id: 8,
    name: 'White Modern Stool',
    category: 'furniture',
    theme: 'rustic',
    price: 85,
    priceRange: 'budget',
    image: '/rentals/items/modern-stool-rental-1-500x500.jpg',
    rating: 4.6,
    reviews: 156,
    description:
      'Sleek white stool with minimalist design, ideal for contemporary events, trade shows, and stylish gatherings',
    features: [
      'Clean white finish',
      'Modern silhouette',
      'Lightweight',
      'Versatile seating',
    ],
    popular: true,
  },
  {
    id: 9,
    name: 'Elegant Ballroom Chair',
    category: 'furniture',
    theme: 'rustic',
    price: 85,
    priceRange: 'budget',
    image: '/rentals/items/elegant-dining-chair1-500x500.jpg',
    rating: 4.6,
    reviews: 156,
    description:
      'Sophisticated ballroom chair with refined design, perfect for weddings, galas, and formal dinner events',
    features: [
      'Formal styling',
      'Padded seat',
      'Available in multiple colors',
      'Stackable for storage',
    ],
    popular: true,
  },
  {
    id: 10,
    name: 'Champagne Wall',
    category: 'props',
    theme: 'vintage',
    price: 320,
    priceRange: 'mid',
    image: '/rentals/items/champagne.jpg',
    rating: 4.7,
    reviews: 67,
    description:
      'Instagram worthy champagne wall display with individual glass holders, creating an elegant focal point for cocktail receptions',
    features: [
      'Holds 40 to 60 glasses',
      'Freestanding design',
      'Customizable arrangement',
      'Photo opportunity centerpiece',
    ],
    popular: false,
  },
  {
    id: 11,
    name: 'White Angora Love Seat',
    category: 'furniture',
    theme: 'vintage',
    price: 320,
    priceRange: 'mid',
    image: '/rentals/items/white-angora-love-seat-1-500x500.jpg',
    rating: 4.7,
    reviews: 67,
    description:
      'A cozy vintage inspired loveseat upholstered in soft angora fabric, perfect for intimate seating or photo backdrops.',
    features: [
      'Plush angora style upholstery',
      'Seats two comfortably',
      'Elegant vintage frame',
      'Ideal for lounge or bridal setups',
    ],
    popular: false,
  },
  {
    id: 12,
    name: 'White Cleopatra Sofa',
    category: 'furniture',
    theme: 'vintage',
    price: 320,
    priceRange: 'mid',
    image: '/rentals/items/cleopatra-chair-1-500x500.jpg',
    rating: 4.7,
    reviews: 67,
    description:
      'A luxurious white sofa inspired by regal Egyptian style, featuring graceful curves and tufted detailing for a statement look.',
    features: [
      'Soft velvet like upholstery',
      'Tufted backrest with gold accent details',
      'Seats three comfortably',
      'Perfect for luxury and themed events',
    ],
    popular: false,
  },
  {
    id: 13,
    name: 'White Conductor Sofa',
    category: 'furniture',
    theme: 'vintage',
    price: 320,
    priceRange: 'mid',
    image: '/rentals/items/white-condutor-sofa-1-500x500.jpg',
    rating: 4.7,
    reviews: 67,
    description:
      'A sleek white sofa with classic tufting and bold arms, blending timeless craftsmanship with modern sophistication.',
    features: [
      'Deep button tufted design',
      'Structured silhouette',
      'Premium fabric finish',
      'Ideal for modern vintage event themes',
    ],
    popular: false,
  },
  {
    id: 14,
    name: 'White L Couch',
    category: 'furniture',
    theme: 'vintage',
    price: 320,
    priceRange: 'mid',
    image: '/rentals/items/white-l-couch-1-500x500.jpg',
    rating: 4.7,
    reviews: 67,
    description:
      'A spacious L shaped white couch offering both comfort and style, ideal for creating cozy lounge areas at events.',
    features: [
      'L shaped sectional design',
      'Soft fabric seating',
      'Spacious layout for group seating',
      'Perfect for lounge or VIP areas',
    ],
    popular: false,
  },
  {
    id: 15,
    name: 'White Lounge Chair',
    category: 'furniture',
    theme: 'vintage',
    price: 320,
    priceRange: 'mid',
    image: '/rentals/items/white-lounge-chair-1-500x500.jpg',
    rating: 4.7,
    reviews: 67,
    description:
      'A chic white lounge chair that combines comfort with timeless elegance, perfect for seating nooks or accent décor.',
    features: [
      'Cushioned seat and backrest',
      'Compact and versatile design',
      'Vintage inspired upholstery',
      'Ideal as accent or guest seating',
    ],
    popular: false,
  },
  {
    id: 16,
    name: 'White Manhattan Chair',
    category: 'furniture',
    theme: 'vintage',
    price: 320,
    priceRange: 'mid',
    image: '/rentals/items/manhattan-chair-1-500x500.jpg',
    rating: 4.7,
    reviews: 67,
    description:
      'A modern vintage white chair inspired by New York sophistication, featuring a clean silhouette and plush seating.',
    features: [
      'Minimalist modern design',
      'Soft white upholstery',
      'Compact yet comfortable',
      'Perfect for upscale gatherings',
    ],
    popular: false,
  },
  {
    id: 17,
    name: 'White Pixie Chair',
    category: 'furniture',
    theme: 'vintage',
    price: 320,
    priceRange: 'mid',
    image: '/rentals/items/white-pixie-chair1-500x500.jpg',
    rating: 4.7,
    reviews: 67,
    description:
      'A charming white chair with whimsical design details, bringing a touch of fairy tale elegance to any event space.',
    features: [
      'Curved backrest with playful design',
      'Compact and lightweight',
      'Soft cushioned seat',
      'Perfect for bridal or tea party settings',
    ],
    popular: false,
  },
  {
    id: 18,
    name: 'White Roll Chair',
    category: 'furniture',
    theme: 'vintage',
    price: 320,
    priceRange: 'mid',
    image: '/rentals/items/white-roll-chair-1-500x500.jpg',
    rating: 4.7,
    reviews: 67,
    description:
      'A classic roll arm chair in pristine white, combining plush comfort and vintage inspired charm for any setting.',
    features: [
      'Rolled arms with tufted details',
      'Sturdy wood frame',
      'Soft fabric upholstery',
      'Adds elegance to lounge areas',
    ],
    popular: false,
  },
  {
    id: 19,
    name: 'White Rolled Arm Bench Lounge',
    category: 'furniture',
    theme: 'vintage',
    price: 320,
    priceRange: 'mid',
    image: '/rentals/items/white-rolled-arm-bench1-500x500.jpg',
    rating: 4.7,
    reviews: 67,
    description:
      'A graceful bench with rolled arms and elegant white upholstery, perfect for entryways, lounges, or bridal seating.',
    features: [
      'Rolled arm design for added charm',
      'Seats two to three guests',
      'Durable cushioned seating',
      'Ideal for photo setups and waiting areas',
    ],
    popular: false,
  },
  {
    id: 20,
    name: 'White Tufted High Back Ornate Couch',
    category: 'furniture',
    theme: 'vintage',
    price: 320,
    priceRange: 'mid',
    image: '/rentals/items/ornate-high-back-couch-1-500x500.jpg',
    rating: 4.7,
    reviews: 67,
    description:
      'An opulent high back couch with intricate tufting and carved frame details, ideal for statement lounges and photo ops.',
    features: [
      'High back for dramatic presence',
      'Deep button tufted upholstery',
      'Ornate carved wood detailing',
      'Perfect for weddings and luxury events',
    ],
    popular: false,
  },
  {
    id: 21,
    name: 'Black and Gold Flared Arm Sofa',
    category: 'furniture',
    theme: 'vintage',
    price: 320,
    priceRange: 'mid',
    image: '/rentals/items/black-gold-couch.jpg',
    rating: 4.7,
    reviews: 67,
    description:
      'A striking vintage inspired sofa with flared arms and elegant gold accents. Plush black velvet upholstery contrasts beautifully with its gilded frame, making it a centerpiece for any luxurious lounge or photo shoot.',
    features: [
      'Soft black velvet upholstery',
      'Flared arms with gold detailing',
      'Comfortable cushioned seating',
      'Perfect for upscale lounges and events',
    ],
    popular: false,
  },
  {
    id: 22,
    name: 'Black and Gold Nested Coffee Tables',
    category: 'furniture',
    theme: 'vintage',
    price: 320,
    priceRange: 'mid',
    image: '/rentals/items/blakc-and-gold-coffee-table.jpg',
    rating: 4.7,
    reviews: 67,
    description:
      'A sophisticated set of nested coffee tables featuring glossy black tops and metallic gold bases. Designed to save space while adding an elegant touch to any vintage or modern décor.',
    features: [
      'Set of two nesting tables',
      'Black lacquered tops with gold frames',
      'Space saving and versatile design',
      'Ideal for cocktail areas and receptions',
    ],
    popular: false,
  },
  {
    id: 23,
    name: 'Black and Gold Scallop Chair',
    category: 'furniture',
    theme: 'vintage',
    price: 320,
    priceRange: 'mid',
    image: '/rentals/items/black-gold-scallop-chair.jpg',
    rating: 4.7,
    reviews: 67,
    description:
      'A glamorous scalloped back chair wrapped in soft black velvet with gold trimmed legs. Its seashell silhouette brings a touch of art deco charm to any event space or vanity setup.',
    features: [
      'Distinctive scalloped backrest',
      'Plush velvet upholstery',
      'Gold metal legs for a refined finish',
      'Perfect for bridal lounges and photo booths',
    ],
    popular: false,
  },
  {
    id: 24,
    name: 'Black and Gold Velvet Barrel Chair',
    category: 'furniture',
    theme: 'vintage',
    price: 320,
    priceRange: 'mid',
    image: '/rentals/items/black-and-gold-chair.jpg',
    rating: 4.7,
    reviews: 67,
    description:
      "A modern barrel style chair with a vintage twist, featuring a curved silhouette, rich black velvet, and a gleaming gold base. Comfortable yet chic, it's a perfect accent for cocktail areas or lounges.",
    features: [
      'Curved barrel design for comfort',
      'Luxurious velvet upholstery',
      'Polished gold base accent',
      'Great for cocktail corners and VIP setups',
    ],
    popular: false,
  },
  {
    id: 25,
    name: 'Black and Gold Velvet Sofa',
    category: 'furniture',
    theme: 'vintage',
    price: 320,
    priceRange: 'mid',
    image: '/rentals/items/blck-gold-sofa.jpg',
    rating: 4.7,
    reviews: 67,
    description:
      'A plush black velvet sofa accented with sleek gold framing, embodying classic elegance and modern luxury. Perfect for creating a statement lounge or VIP seating area.',
    features: [
      'Premium black velvet fabric',
      'Gold metal frame detailing',
      'Spacious and comfortable seating',
      'Ideal for upscale and formal events',
    ],
    popular: false,
  },
  {
    id: 26,
    name: 'White and Gold Nested Coffee Tables',
    category: 'furniture',
    theme: 'vintage',
    price: 320,
    priceRange: 'mid',
    image: '/rentals/items/white-gold-coffee-table.jpg',
    rating: 4.7,
    reviews: 67,
    description:
      'A set of elegant white and gold nesting tables that combine timeless charm with practicality. Their smooth white tops and radiant gold frames complement any sophisticated décor theme.',
    features: [
      'Two tier nesting design',
      'White marble style surface',
      'Gold metallic base for a luxurious look',
      'Versatile use for modern or vintage events',
    ],
    popular: false,
  },
  {
    id: 27,
    name: 'Gold End Table',
    category: 'furniture',
    theme: 'vintage',
    price: 320,
    priceRange: 'mid',
    image: '/rentals/items/leslie-end-table.jpg',
    rating: 4.7,
    reviews: 67,
    description:
      'A sleek and stylish gold end table that adds a touch of refinement to any space. Its compact size and metallic finish make it the perfect accent for seating areas or corners.',
    features: [
      'Lustrous gold finish',
      'Compact and versatile design',
      'Durable metal construction',
      'Ideal as a side or accent table',
    ],
    popular: false,
  },
  {
    id: 28,
    name: 'White Tufted High Bench',
    category: 'furniture',
    theme: 'vintage',
    price: 300,
    priceRange: 'mid',
    image: '/rentals/items/white-tufted-high-bench-1-500x500.jpg',
    rating: 4.8,
    reviews: 54,
    description:
      'A striking white leather look high bench with deep button tufting and elevated seat height, ideal for VIP lounges or as a stylish ceremony seating option.',
    features: [
      'High bench height for elevated presence',
      'White tufted upholstery with soft padding',
      'Durable frame for event use',
      'Perfect for weddings, lounges, and photo ops',
    ],
    popular: true,
  },
  {
    id: 29,
    name: 'White Tufted Ornate Chaise',
    category: 'furniture',
    theme: 'vintage',
    price: 350,
    priceRange: 'mid',
    image: '/rentals/items/white-tufted-ornate-chaise-1-500x500.jpg',
    rating: 4.9,
    reviews: 63,
    description:
      'A graceful chaise lounge in pristine white with ornate carved detailing and deep tufting, the ultimate bridal or luxury lounge piece.',
    features: [
      'Elegant carved wooden frame',
      'Tufted upholstery with plush padding',
      'Perfect for bridal suites or statement lounges',
      'Vintage European styling for upscale décor',
    ],
    popular: true,
  },
  {
    id: 30,
    name: 'White Tufted Ornate Sofa',
    category: 'furniture',
    theme: 'vintage',
    price: 380,
    priceRange: 'mid',
    image: '/rentals/items/white-tufted-ornate-sofa-1-500x500.jpg',
    rating: 4.8,
    reviews: 71,
    description:
      'An elegant white tufted sofa framed with ornate carving, blending timeless charm and refined luxury for weddings or upscale events.',
    features: [
      'Button tufted back and seat',
      'Carved ornate frame with antique finish',
      'Spacious two to three seater size',
      'Ideal for high end events and ceremonies',
    ],
    popular: false,
  },
  {
    id: 31,
    name: 'White Tufted Scoop Chair',
    category: 'furniture',
    theme: 'modern',
    price: 260,
    priceRange: 'mid',
    image: '/rentals/items/white-tufted-scoop-chair-1-500x500.jpg',
    rating: 4.6,
    reviews: 42,
    description:
      'A sculptural white chair featuring a deep scoop shape and tufted upholstery, elegant, comfortable, and versatile for any lounge setup.',
    features: [
      'Curved scoop silhouette for comfort',
      'White tufted leather look finish',
      'Compact size for flexible arrangements',
      'Perfect for modern lounges and cocktail areas',
    ],
    popular: false,
  },
  {
    id: 32,
    name: 'White Tufted Rolled Arm Sofa',
    category: 'furniture',
    theme: 'vintage',
    price: 340,
    priceRange: 'mid',
    image: '/rentals/items/white-tufted-rolled-arm-sofa-1-500x500.jpg',
    rating: 4.7,
    reviews: 56,
    description:
      'A sophisticated sofa with classic rolled arms and tufted back detailing, ideal for creating timeless elegance in any event lounge.',
    features: [
      'Rolled arm design for traditional charm',
      'Deep tufted cushioning for comfort',
      'White upholstery suitable for all themes',
      'Perfect for lounges, ceremonies, and receptions',
    ],
    popular: false,
  },
  {
    id: 33,
    name: 'White Tufted Ottoman',
    category: 'furniture',
    theme: 'vintage',
    price: 220,
    priceRange: 'budget',
    image: '/rentals/items/white-tufted-ottoman-1-500x500.jpg',
    rating: 4.5,
    reviews: 31,
    description:
      'A versatile white tufted ottoman ideal for additional seating or as a chic centerpiece in any event lounge area.',
    features: [
      'Tufted top adds elegant detail',
      'Can be used as seating or table surface',
      'Compact and lightweight for easy setup',
      'Matches all tufted white furniture pieces',
    ],
    popular: true,
  },
  {
    id: 34,
    name: 'White Tufted Winged Couch',
    category: 'furniture',
    theme: 'vintage',
    price: 370,
    priceRange: 'mid',
    image: '/rentals/items/white-tufted-winged-couch-1-500x500.jpg',
    rating: 4.9,
    reviews: 79,
    description:
      'A show stopping white tufted couch with dramatic winged sides and plush seating, designed to make a grand statement at weddings and VIP lounges.',
    features: [
      'Winged back design with high sides',
      'Deep button tufting and rich padding',
      'Elegant and comfortable seating',
      'Perfect for photo ops and luxury events',
    ],
    popular: true,
  },
  {
    id: 35,
    name: 'White Tufted Small Ottoman',
    category: 'furniture',
    theme: 'vintage',
    price: 180,
    priceRange: 'budget',
    image: '/rentals/items/white-tufted-small-ottoman-1-500x500.jpg',
    rating: 4.4,
    reviews: 22,
    description:
      'A compact tufted ottoman in white finish, a great accent for lounge setups or intimate seating clusters.',
    features: [
      'Small footprint fits tight spaces',
      'White tufted upholstery for cohesion',
      'Lightweight and easy to reposition',
      'Pairs beautifully with other tufted furniture',
    ],
    popular: false,
  },
  {
    id: 36,
    name: 'Black Leather Love Seat',
    category: 'furniture',
    theme: 'modern',
    price: 310,
    priceRange: 'mid',
    image: '/rentals/items/black-leather-loveseat-rental2-500x500.jpg',
    rating: 4.7,
    reviews: 60,
    description:
      'A sleek black leather loveseat that balances comfort and modern minimalism, ideal for upscale lounges and VIP spaces.',
    features: [
      'Smooth black leather upholstery',
      'Comfortable seating for two guests',
      'Compact size for versatile setups',
      'Perfect for cocktail or reception areas',
    ],
    popular: false,
  },
  {
    id: 37,
    name: 'Black Leather Sled',
    category: 'furniture',
    theme: 'modern',
    price: 280,
    priceRange: 'mid',
    image: '/rentals/items/black-leather-sled-1-500x500.jpg',
    rating: 4.5,
    reviews: 37,
    description:
      'A bold sled style bench upholstered in black leather, offering modern lines and versatile seating for any event layout.',
    features: [
      'Sled style low bench design',
      'Durable leather finish with minimalist look',
      'Perfect for group seating',
      'Pairs with modern tables or lounge pieces',
    ],
    popular: false,
  },
  {
    id: 38,
    name: 'Round Tufted Sofa',
    category: 'furniture',
    theme: 'vintage',
    price: 420,
    priceRange: 'high',
    image: '/rentals/items/round-tufted-sofa-1-500x500.jpg',
    rating: 4.9,
    reviews: 83,
    description:
      'A circular tufted sofa designed for social seating, luxurious, dramatic, and perfect as a centerpiece in event lounges or clubs.',
    features: [
      '360° circular seating design',
      'Deep tufted leather upholstery',
      'Ideal for high traffic lounges',
      'Great as a centerpiece or island seating',
    ],
    popular: true,
  },
  {
    id: 39,
    name: 'Bling Tufted Leather Chair',
    category: 'furniture',
    theme: 'vintage',
    price: 260,
    priceRange: 'mid',
    image: '/rentals/items/bling-tufted-leather-chair-1-500x500.jpg',
    rating: 4.6,
    reviews: 41,
    description:
      'A glamorous tufted leather chair featuring subtle bling accents, a stylish statement for luxury events or fashion forward lounges.',
    features: [
      'Tufted leather upholstery with crystal details',
      'Comfortable accent chair size',
      'Elegant glam styling for upscale events',
      'Perfect for bridal suites and photo booths',
    ],
    popular: false,
  },
  {
    id: 40,
    name: 'Black Tufted Leather Bling Chair',
    category: 'furniture',
    theme: 'vintage',
    price: 270,
    priceRange: 'mid',
    image: '/rentals/items/black-tufted-leather-bling-chair-1-500x500.jpg',
    rating: 4.7,
    reviews: 48,
    description:
      'A stunning black tufted leather chair with shimmering bling accents, designed to elevate any VIP or high end event space.',
    features: [
      'Black leather with button tufted finish',
      'Crystal or metallic bling accents',
      'Perfect as an accent or focal seating piece',
      'Adds sparkle and luxury to décor',
    ],
    popular: true,
  },
  {
    id: 41,
    name: 'Black Tufted Leather Chair',
    category: 'furniture',
    theme: 'modern',
    price: 250,
    priceRange: 'mid',
    image: '/rentals/items/black-tufted-leather-chair-1-500x500.jpg',
    rating: 4.5,
    reviews: 33,
    description:
      'A refined black tufted leather chair offering classic comfort with modern style, versatile for any event setup.',
    features: [
      'Single seater design for flexible layout',
      'Tufted detailing adds sophistication',
      'Black finish fits most décor styles',
      'Perfect for guest lounges or cocktail spaces',
    ],
    popular: false,
  },
  {
    id: 42,
    name: 'Black Tufted Leather Chaise',
    category: 'furniture',
    theme: 'vintage',
    price: 350,
    priceRange: 'mid',
    image: '/rentals/items/black-tufted-leather-chaise-1-500x500.jpg',
    rating: 4.8,
    reviews: 61,
    description:
      'A luxurious black leather chaise featuring deep tufting, ideal for elegant lounges, photo sets, or modern receptions.',
    features: [
      'Reclined chaise silhouette',
      'Tufted black leather upholstery',
      'Perfect for statement seating or photo ops',
      'Classic design with bold sophistication',
    ],
    popular: true,
  },
  {
    id: 43,
    name: 'Black Tufted Leather Wing Couch',
    category: 'furniture',
    theme: 'vintage',
    price: 390,
    priceRange: 'mid',
    image: '/rentals/items/black-tufted-leather-wing-couch-1-500x500.jpg',
    rating: 4.9,
    reviews: 77,
    description:
      'A dramatic winged couch upholstered in black tufted leather, the perfect centerpiece for upscale, moody lounge environments.',
    features: [
      'High winged sides with tufted detailing',
      'Spacious and comfortable seating',
      'Black leather upholstery for modern luxury',
      'Ideal for VIP areas and signature setups',
    ],
    popular: true,
  },
  {
    id: 44,
    name: 'Black Leather Couch',
    category: 'furniture',
    theme: 'modern',
    price: 330,
    priceRange: 'mid',
    image: '/rentals/items/black-leather-tufted-couch-500x500.jpg',
    rating: 4.6,
    reviews: 51,
    description:
      'A classic black leather couch offering both style and comfort, perfect for professional or elegant event settings.',
    features: [
      'Smooth black leather surface',
      'Spacious design fits multiple guests',
      'Clean lines suit modern décor themes',
      'Perfect for receptions, waiting areas, or lounges',
    ],
    popular: false,
  },
  {
    id: 45,
    name: 'Tufted Leather Love Seat',
    category: 'furniture',
    theme: 'vintage',
    price: 310,
    priceRange: 'mid',
    image: '/rentals/items/tufted-leather-love-seat-1-500x500.jpg',
    rating: 4.7,
    reviews: 58,
    description:
      'A charming tufted leather loveseat combining comfort and elegance, perfect for sweetheart seating or boutique lounge layouts.',
    features: [
      'Tufted detailing on back and seat',
      'Compact two seater size',
      'Available in versatile leather finishes',
      'Perfect for wedding lounges or small setups',
    ],
    popular: false,
  },
  {
    id: 46,
    name: 'Lucite Low Boy Rectangle Table',
    category: 'furniture',
    theme: 'modern',
    price: 290,
    priceRange: 'mid',
    image: '/rentals/items/lucite-low-boy-rectangle-1-500x500.jpg',
    rating: 4.8,
    reviews: 47,
    description:
      'A modern rectangular low table crafted from clear lucite, ideal for minimalist lounges or high end receptions.',
    features: [
      'Transparent lucite design for sleek look',
      'Rectangular shape fits multiple chairs',
      'Low height for lounge areas',
      'Pairs with contemporary seating collections',
    ],
    popular: false,
  },
  {
    id: 47,
    name: 'Lucite Cocktail Table',
    category: 'furniture',
    theme: 'modern',
    price: 270,
    priceRange: 'mid',
    image: '/rentals/items/lucite-cocktail-table-1-500x500.jpg',
    rating: 4.7,
    reviews: 39,
    description:
      'A sleek clear lucite cocktail table with clean lines and modern form, perfect for chic event setups or contemporary lounges.',
    features: [
      'Clear lucite for seamless styling',
      'Cocktail height ideal for social zones',
      'Minimalist silhouette matches any décor',
      'Durable and lightweight for event use',
    ],
    popular: true,
  },
  // ── Bars & Food Stations ──────────────────────────────────────────
  // NOTE: The image below is a temporary placeholder (closest existing
  // photo). Replace `image`/`sceneImage` with a real 48 Wall Street photo
  // of the back bar when available.
  {
    id: 52,
    name: 'Round Gold Back Bar',
    category: 'stations',
    theme: 'modern',
    price: 480,
    priceRange: 'premium',
    image: '/rentals/items/gold-marble-highboy-rental-500x500.jpg',
    rating: 4.8,
    reviews: 0,
    description:
      'Round gold back bar display that showcases premium bottles and glassware with a glamorous, luxe finish behind your service bar.',
    features: [
      'Glamorous gold finish',
      'Rounded display shelving',
      'Showcases bottles and glassware',
      'Elevates any bar configuration',
    ],
    popular: true,
  },
  {
    id: 53,
    name: 'Hotdog Cart',
    category: 'stations',
    theme: 'modern',
    price: 350,
    priceRange: 'mid',
    image: '/rentals/items/hotdog-cart.jpg',
    rating: 4.7,
    reviews: 0,
    description:
      'Classic New York hotdog cart that brings a fun, interactive food moment to receptions, after parties, and late night service.',
    features: [
      'Authentic NYC street food style',
      'Interactive live service',
      'Great for casual and themed events',
      'Staffed service available',
    ],
    popular: false,
  },
  {
    id: 54,
    name: 'Caviar Cart',
    category: 'stations',
    theme: 'modern',
    price: 650,
    priceRange: 'premium',
    image: '/rentals/items/caviar-cart.jpg',
    rating: 5,
    reviews: 0,
    description:
      'Luxurious caviar cart offering an elevated tasting experience, a refined, memorable touch for upscale galas and VIP receptions.',
    features: [
      'Premium caviar service',
      'Elegant presentation cart',
      'Perfect for VIP and gala moments',
      'Staffed service available',
    ],
    popular: true,
  },
  // ── Themed Props (photographed inside 48 Wall Street) ─────────────
  {
    id: 56,
    name: 'Black Tufted Lounge Set',
    category: 'props',
    theme: 'modern',
    price: 900,
    priceRange: 'premium',
    image: '/rentals/items/prop-lounge.jpg',
    rating: 4.9,
    reviews: 0,
    description:
      'Sophisticated black tufted lounge grouping styled inside 48 Wall Street, complete with feathered centerpieces and a mirrored cocktail table, a glamorous VIP seating moment.',
    features: [
      'Tufted black leather seating',
      'Includes accent chair and cocktail table',
      'Dramatic feathered décor styling',
      'Perfect for VIP and after party lounges',
    ],
    popular: true,
  },
  {
    id: 57,
    name: 'Vintage NYC Newsstand',
    category: 'props',
    theme: 'vintage',
    price: 750,
    priceRange: 'premium',
    image: '/rentals/items/prop-newsstand.jpg',
    rating: 4.8,
    reviews: 0,
    description:
      'A charming vintage New York newsstand with period lamp post and signage, a nostalgic scenic installation that transforms any space into old world Wall Street.',
    features: [
      'Authentic vintage newsstand design',
      'Paired with classic street lamp',
      'Immersive themed installation',
      'Great for photo moments and activations',
    ],
    popular: false,
  },
  {
    id: 58,
    name: 'Wall Street Lamp Post',
    category: 'props',
    theme: 'vintage',
    price: 300,
    priceRange: 'mid',
    image: '/rentals/items/prop-lamp-post.jpg',
    rating: 4.7,
    reviews: 0,
    description:
      'Classic five globe Wall Street lamp post with a custom street sign, an iconic Financial District accent that anchors your event theme.',
    features: [
      'Five globe vintage lamp design',
      'Custom "Wall St" street sign',
      'Warm ambient glow',
      'Signature Financial District touch',
    ],
    popular: false,
  },
  {
    id: 59,
    name: 'Champagne Bath Display',
    category: 'props',
    theme: 'vintage',
    price: 550,
    priceRange: 'premium',
    image: '/rentals/items/prop-champagne-bath.jpg',
    rating: 4.9,
    reviews: 0,
    description:
      'A statement clawfoot tub champagne display styled with premium bottles and gold accents, an unforgettable centerpiece for luxury receptions and toasts.',
    features: [
      'Vintage clawfoot tub centerpiece',
      'Chills and showcases champagne bottles',
      'Glamorous gold accented styling',
      'A standout focal point for receptions',
    ],
    popular: true,
  },
  {
    id: 60,
    name: 'Fresh Flower Cart',
    category: 'props',
    theme: 'rustic',
    price: 500,
    priceRange: 'premium',
    image: '/rentals/items/prop-flower-cart.jpg',
    rating: 4.8,
    reviews: 0,
    description:
      'A romantic fresh cut flower cart brimming with seasonal blooms, a beautiful interactive moment for guests and a picture perfect décor accent.',
    features: [
      'Overflowing seasonal floral display',
      'Charming vintage market cart',
      'Interactive take home flower favors',
      'Elegant photo ready styling',
    ],
    popular: false,
  },
  {
    id: 61,
    name: '1920s Theme Props',
    category: 'props',
    theme: 'vintage',
    price: 650,
    priceRange: 'premium',
    image: '/rentals/items/1920-theme-props.jpeg',
    rating: 4.9,
    reviews: 0,
    description:
      'A curated collection of Roaring Twenties themed props that channels 48 Wall Street’s 1920s heritage, perfect for Gatsby galas and vintage glamour receptions.',
    features: [
      'Authentic 1920s Art Deco styling',
      'Curated period accents and décor',
      'Evokes the venue’s 1927 heritage',
      'Ideal for Gatsby and vintage themed events',
    ],
    popular: false,
  },
];

export const layouts = [
  {
    id: 'cocktail',
    name: 'Cocktail Reception',
    capacity: 500,
    description: 'Standing reception with high-top tables and lounge areas',
    icon: Users,
  },
  {
    id: 'banquet',
    name: 'Banquet Seating',
    capacity: 350,
    description: 'Round tables with full dining service',
    icon: Grid3x3,
  },
  {
    id: 'theater',
    name: 'Theater Style',
    capacity: 500,
    description: 'Auditorium seating for presentations',
    icon: Layers,
  },
  {
    id: 'conference',
    name: 'Conference Setup',
    capacity: 80,
    description: 'Boardroom style with AV capabilities',
    icon: Box,
  },
];

export const floors = [
  {
    id: 'banking',
    name: 'Banking Hall',
    size: 'Grand historic event floor',
    capacity: { max: 0, seated: 0, cocktail: 0 },
    ceiling: 'Grand soaring ceilings',
    features: [
      'Original 1920s architecture',
      'Soaring ceilings',
      'Stately period columns',
      'Restored historic details',
      'Flexible event configurations',
      'Modern AV amenities',
      'Large-scale event capacity',
      'Prestigious Wall Street setting',
    ],
    blueprint: '/floor-plans/banking-hall.svg',
    furnished: '/floor-plans/fgm.png',
    model3DEmpty: '/floor-plans/e.glb',
    model3DFurnished: '/floor-plans/f.glb',
  },
  {
    id: 'second',
    name: 'Grand Mezzanine',
    size: '9,000 sq ft',
    capacity: { max: 500, seated: 350, cocktail: 500 },
    ceiling: '30 ft',
    features: [
      'Grand dual marble staircase',
      'Oversized Crystal chandeliers',
      'Former Bank of New York',
      '30-foot soaring Ceilings',
      'Beautiful Palladian Windows',
      'Original 1920s architecture',
      '500 Guests Capacity',
    ],
    blueprint: '/floor-plans/grand-mezzanine.svg',
    furnished: '/floor-plans/fgm.png',
    model3DEmpty: '/floor-plans/e.glb',
    model3DFurnished: '/floor-plans/f.glb',
  },
  {
    id: 'upper',
    name: 'Upper Mezzanine',
    size: 'Elevated mezzanine event space',
    capacity: { max: 0, seated: 0, cocktail: 0 },
    ceiling: 'Open mezzanine ceilings',
    features: [
      'Elevated views over the Grand Banking Hall',
      'Original 1920s architectural detail',
      'Intimate receptions & VIP experiences',
      'Cocktail hours & breakout gatherings',
      'Refined, private atmosphere',
      'Full-service catering & AV support',
    ],
    blueprint: '/floor-plans/upper-mezzanine.svg',
    furnished: '/floor-plans/fgm.png',
    model3DEmpty: '/floor-plans/e.glb',
    model3DFurnished: '/floor-plans/f.glb',
  },
  {
    id: 'hamilton',
    name: 'Hamilton Office',
    size: 'Private executive suite',
    capacity: { max: 0, seated: 0, cocktail: 0 },
    ceiling: 'Handcrafted period ceilings',
    features: [
      'Soaring ceilings & handcrafted millwork',
      'Ornate gilded columns',
      'Stately fireplace',
      'Windows overlooking Wall Street',
      'Executive meetings & board discussions',
      'VIP receptions & private dining',
      'Media interviews & speaker green room',
      'Exclusive client engagements',
    ],
    blueprint: '/floor-plans/hamilton-office.svg',
    furnished: '/floor-plans/fgm.png',
    model3DEmpty: '/floor-plans/e.glb',
    model3DFurnished: '/floor-plans/f.glb',
  },
  {
    id: 'third',
    name: 'Concourse Level',
    size: '3,000 sq ft',
    capacity: { max: 200, seated: 150, cocktail: 200 },
    ceiling: '14 ft',
    features: [
      'Divisible into 6 breakout rooms',
      'Flexible meeting configurations',
      'Theater and classroom setups',
      '200 Guests Capacity',
      'Professional AV capabilities',
      'Intimate event space option',
      'Perfect for workshops and sessions',
    ],
    blueprint: '/floor-plans/concourse-vault.svg',
    furnished: '/floor-plans/fcl.png',
    model3DEmpty: '/floor-plans/e.glb',
    model3DFurnished: '/floor-plans/f.glb',
  },
];

// ---- Event brochures (flipbook) -------------------------------------------
const generalBrochurePages = Array.from({ length: 38 }, (_, i) => ({
  id: i + 1,
  image: `/brochures/general/page-${String(i + 1).padStart(2, '0')}.jpg`,
}));

const holidayBrochurePages = Array.from({ length: 42 }, (_, i) => ({
  id: i + 1,
  image: `/brochures/holiday/page-${String(i + 1).padStart(2, '0')}.jpg`,
}));

const vaultBrochurePages = Array.from({ length: 28 }, (_, i) => ({
  id: i + 1,
  image: `/brochures/vault/page-${String(i + 1).padStart(2, '0')}.jpg`,
}));

export const generalBrochure = {
  title: 'Explore Our Venue',
  subtitle: '48 Wall Street • Digital Brochure',
  downloadUrl: '/brochures/general/48-wall-street-brochure.pdf',
  shareSlug: 'explore-our-venue',
  pages: generalBrochurePages,
};

export const holidayBrochure = {
  title: 'Holiday Events Guide',
  subtitle: '48 Wall Street • Holiday Guide 2026',
  downloadUrl: '/brochures/holiday/48-wall-holiday-guide-2026.pdf',
  shareSlug: 'holiday-events-guide',
  pages: holidayBrochurePages,
};

export const vaultBrochure = {
  title: 'The Vault on Wall Street',
  subtitle: 'A Historic Space, Reimagined for Extraordinary Events',
  downloadUrl: '/brochures/vault/the-vault-on-wall-street.pdf',
  shareSlug: 'the-vault-on-wall-street',
  pages: vaultBrochurePages,
};

// Registry of shareable brochures, keyed by their public share slug. The
// /b/[slug] shared-link viewer looks brochures up here so a client sees a
// clean navbar + brochure + footer page for the link they were given.
export const shareableBrochures = {
  [generalBrochure.shareSlug]: generalBrochure,
  [holidayBrochure.shareSlug]: holidayBrochure,
  [vaultBrochure.shareSlug]: vaultBrochure,
} as const;

export type ShareableBrochureSlug = keyof typeof shareableBrochures;

// ---- Client logos ---------------------------------------------------------
export const brandClientLogos = [
  { src: '/clients/brands/aarp.webp', name: 'AARP' },
  { src: '/clients/brands/allianz.png', name: 'Allianz' },
  { src: '/clients/brands/bank-of-america.png', name: 'Bank of America' },
  { src: '/clients/brands/botify.png', name: 'Botify' },
  { src: '/clients/brands/fin-tech.png', name: 'Fin.Tech' },
  { src: '/clients/brands/fsuite.png', name: 'FSuite' },
  { src: '/clients/brands/netflix-logo.png', name: 'Netflix' },
  { src: '/clients/brands/okx.png', name: 'OKX' },
  { src: '/clients/brands/open-text.png', name: 'OpenText' },
  { src: '/clients/brands/pyramid.jpg', name: 'Pyramid' },
  {
    src: '/clients/brands/samsung-smart-tv.png',
    name: 'Samsung Smart TV',
  },
  { src: '/clients/brands/sandmark.jpg', name: 'Sandmark' },
  { src: '/clients/brands/vml.png', name: 'VML' },
  { src: '/clients/brands/wells-fargo.jpg', name: 'Wells Fargo' },
];

export const nonProfitClientLogos = [
  {
    src: '/clients/non-profit/american-composers.png',
    name: 'American Composers',
  },
  {
    src: '/clients/non-profit/answer-the-call.png',
    name: 'Answer the Call',
  },
  {
    src: '/clients/non-profit/carnegie-mellon-university.png',
    name: 'Carnegie Mellon University',
  },
  {
    src: '/clients/non-profit/determine-to-educate.jpg',
    name: 'Determine to Educate',
  },
  { src: '/clients/non-profit/family-kind.png', name: 'Family Kind' },
  { src: '/clients/non-profit/hellenic.png', name: 'Hellenic' },
  {
    src: '/clients/non-profit/horace-mann-school.jpg',
    name: 'Horace Mann School',
  },
  { src: '/clients/non-profit/isffa.jpg', name: 'ISFFA' },
  { src: '/clients/non-profit/jamaica-hospital.png', name: 'Jamaica Hospital' },
  { src: '/clients/non-profit/jcp-downtown.png', name: 'JCP Downtown' },
  { src: '/clients/non-profit/jfk.jpg', name: 'JFK' },
  { src: '/clients/non-profit/maggies-mission.jpg', name: "Maggie's Mission" },
  { src: '/clients/non-profit/mama.png', name: 'MAMA' },
  { src: '/clients/non-profit/nest.png', name: 'Nest' },
  { src: '/clients/non-profit/nyu.png', name: 'NYU' },
  { src: '/clients/non-profit/pace-university.png', name: 'Pace University' },
  { src: '/clients/non-profit/pan-nam.png', name: 'Pan Nam' },
  {
    src: '/clients/non-profit/parent-child-plus.png',
    name: 'Parent Child Plus',
  },
  {
    src: '/clients/non-profit/ps-is-battery-park.png',
    name: 'PS/IS Battery Park',
  },
  { src: '/clients/non-profit/sphoe-gerson.png', name: 'Sphoe Gerson' },
  {
    src: '/clients/non-profit/stephane-matteau.webp',
    name: 'Stephane Matteau',
  },
  { src: '/clients/non-profit/success-academy.png', name: 'Success Academy' },
  { src: '/clients/non-profit/the-safe-center.png', name: 'The Safe Center' },
  {
    src: '/clients/non-profit/westbury-high-school.jpg',
    name: 'Westbury High School',
  },
  {
    src: '/clients/non-profit/wings-over-wall-street.png',
    name: 'Wings Over Wall Street',
  },
  { src: '/clients/non-profit/wlda-tech.png', name: 'WLDA Tech' },
  { src: '/clients/non-profit/women-on-boards.png', name: 'Women on Boards' },
  { src: '/clients/non-profit/ymca.jpg', name: 'YMCA' },
];

// One place for room sizes and capacities, so every table agrees.
const roomFacts = {
  mezzanine: {
    name: 'Grand Mezzanine Banking Hall',
    href: '/spaces/grand-mezzanine',
    size: '9,000 sq ft, 30-foot ceilings',
    seated: '350',
    standing: '500',
  },
  concourse: {
    name: 'Concourse Vault Level',
    href: '/spaces/concourse-level',
    size: '3,000 sq ft, 14-foot ceilings',
    seated: '150',
    standing: '200',
  },
  upper: {
    name: 'Upper Mezzanine',
    href: '/spaces/upper-mezzanine',
    size: 'Overlooks the banking hall',
    seated: 'Ask us',
    standing: 'Ask us',
  },
  ballroom: {
    name: 'Alexander Hamilton Ballroom',
    href: '/spaces/5th-floor',
    size: '14,444 sq ft, fifth floor',
    seated: 'Ask us',
    standing: 'Ask us',
  },
  office: {
    name: 'The Alexander Hamilton Office',
    href: '/spaces/hamilton-room',
    size: 'Private room overlooking Wall Street',
    seated: '4 to 8 for dinner',
    standing: 'Ask us',
  },
};

export const homeRooms = [
  {
    ...roomFacts.mezzanine,
    use: 'The main hall for galas, weddings, conferences and receptions.',
  },
  {
    ...roomFacts.concourse,
    use: 'Six breakout rooms, or one room for cocktails and smaller parties.',
  },
  {
    ...roomFacts.office,
    use: 'Board meetings, private dinners and VIP receptions.',
  },
];

export const weddingData: EventShowcaseProps = {
  brochure: generalBrochure,
  title: "Historic Wedding Venue in NYC's Financial District",
  subtitle: 'A Timeless Setting for the Beginning of Forever',
  servicesVariant: 'sections',
  description:
    "48 Wall Street is a historic wedding venue in New York City's Financial District for 50 to 500 guests. You can hold the ceremony, cocktail hour and reception in one building, with up to 350 guests seated for dinner in a 1927 banking hall.\n\nOriginally built in 1927 as the Bank of New York and Trust Company, this landmark destination offers a level of grandeur, romance, and historic elegance that modern ballrooms simply cannot recreate. From the moment your guests arrive, they are welcomed into a breathtaking setting defined by soaring 30-foot ceilings, a grand marble staircase, Palladian windows, original crystal chandeliers, and timeless architectural details in the heart of Lower Manhattan.\n\nWhether you envision an intimate ceremony, a black-tie seated dinner, a lavish cocktail reception, or a full-scale wedding celebration, 48 Wall Street provides an extraordinary canvas for a day that feels deeply personal and unforgettable. Our experienced hospitality, culinary, design, and production teams thoughtfully curate every detail, from ceremony flow and floral design to lighting, entertainment, dining, and the final send-off.\n\nAt 48 Wall Street, your wedding is more than an event. It is a beautifully orchestrated experience where history, elegance, and modern luxury come together to create moments you and your guests will remember for a lifetime.",
  images: [
    {
      src: '/events/wedding/gallery-01.jpg',
      alt: 'Wedding celebration at 48 Wall Street',
    },
    {
      src: '/events/wedding/gallery-02.jpg',
      alt: 'Elegant wedding reception',
    },
    {
      src: '/events/wedding/gallery-03.jpg',
      alt: 'Wedding ceremony in the historic banking hall',
    },
    {
      src: '/events/wedding/gallery-04.jpg',
      alt: 'Wedding portrait on the grand marble staircase',
    },
    {
      src: '/events/wedding/gallery-05.jpg',
      alt: 'Wedding celebration under crystal chandeliers',
    },
    {
      src: '/events/wedding/gallery-06.jpg',
      alt: 'Luxury wedding at 48 Wall Street',
    },
  ],
  tags: [
    'Ceremonies',
    'Receptions',
    'Full Planning',
    'Catering',
    'Custom Decor',
    'AV Production',
    'Day-of Coordination',
    'Rehearsal Dinners',
  ],
  stats: [
    { value: '1000+', label: 'Events Hosted' },
    { value: '30+', label: 'Years of Experience' },
    { value: '500', label: 'Guest Capacity' },
  ],
  rooms: {
    heading: 'Where Each Part of a 48 Wall Street Wedding Happens',
    intro:
      'Use the main hall for dinner and dancing, then choose a second space for the ceremony or cocktail hour.',
    rows: [
      {
        ...roomFacts.mezzanine,
        use: 'Dinner and dancing, or the ceremony with an entrance on the marble staircase.',
      },
      {
        ...roomFacts.concourse,
        use: 'A separate cocktail hour while the main hall is set for dinner.',
      },
      {
        ...roomFacts.upper,
        use: 'Cocktails and photos with a view over the hall.',
      },
    ],
  },
  related: [
    {
      label: 'Wedding catering',
      href: '/services/catering',
      text: "Menus by Tardi's Catering, including kosher, halal, vegan and gluten-free options.",
    },
    {
      label: 'Engagement parties and private events',
      href: '/events/private-parties',
      text: 'Celebrations before the wedding, from the Vault to the main hall.',
    },
    {
      label: 'Location and directions',
      href: '/location',
      text: 'Subway stations, parking garages and hotels near 48 Wall Street.',
    },
  ],
  info: [
    {
      heading: 'How much does it cost to have a wedding at 48 Wall Street?',
      body: 'Every wedding at 48 Wall Street is quoted individually, so there is no fixed package price. The quote depends on your date, day of the week, guest count, menu, and the decor and production you want. Call 877.885.0705 or send an inquiry with those details to get a price.',
    },
    {
      heading: 'How many guests can 48 Wall Street accommodate for a wedding?',
      body: 'The Grand Mezzanine Banking Hall seats up to 350 guests for a formal dinner reception and accommodates up to 500 for a cocktail style celebration. The Concourse Level can serve as a separate cocktail hour or breakout space, giving you additional flexibility in how you use the venue.',
    },
    {
      heading: 'Can we hold the ceremony and reception in the same venue?',
      body: 'Yes, and many couples choose to do exactly that. The venue has distinct areas that work beautifully as separate ceremony and reception spaces, so your guests never have to leave the building. It makes for a seamless evening and reduces stress on the day.',
    },
    {
      heading: 'How far in advance should we book?',
      body: 'Spring and fall weekends fill up fast, so we recommend reaching out 12 to 18 months ahead if you have a specific date in mind. That said, we do occasionally have availability on shorter notice. Contact us and we will let you know what we have open.',
    },
    {
      heading: 'What is included in your wedding planning services?',
      body: 'We handle everything from initial venue walkthrough and floor plan design to vendor coordination, catering, AV and production setup, and day-of management. Our goal is to make sure you are not managing logistics on your wedding day. You focus on celebrating while our team handles the details.',
    },
  ],
  primaryCta: {
    label: 'Schedule a Tour',
    href: '/contact',
  },
  secondaryCta: {
    label: 'View Wedding Gallery',
    href: '/gallery?tab=wedding',
  },
  services: [
    {
      title: 'Wedding Ceremonies at 48 Wall Street',
      subtitle:
        "Exchange Your Vows in One of New York City's Most Iconic Historic Landmarks",
      body: "Your ceremony is the heart of your wedding day, a moment that deserves a setting as extraordinary as the commitment you are making. At 48 Wall Street, couples exchange their vows surrounded by the timeless beauty of one of Manhattan's most celebrated architectural landmarks.\n\nBeneath soaring 30-foot ceilings, magnificent crystal chandeliers, grand Palladian windows, and elegant marble architecture, every ceremony is framed by an atmosphere of romance, sophistication, and historic grandeur. The iconic marble staircase provides a breathtaking entrance for the bridal procession and creates unforgettable photographic moments that are uniquely New York.\n\nWhether you envision an intimate gathering or a grand celebration, our experienced wedding professionals will thoughtfully design every detail of your ceremony to reflect your personal style and traditions. Following your vows, the space is seamlessly transformed into an elegant cocktail reception and luxury wedding celebration, allowing you and your guests to enjoy a flawless transition without ever leaving the venue.\n\nFrom your first walk down the aisle to your final dance, 48 Wall Street offers an extraordinary setting where timeless architecture, impeccable hospitality, and unforgettable moments come together to create the wedding celebration of a lifetime.",
    },
    {
      title: 'Luxury Wedding Receptions',
      subtitle: 'Celebrate Your First Evening Together in Timeless Elegance',
      body: "Your wedding reception is more than a celebration, it is the beginning of your life's greatest journey together. At 48 Wall Street, every reception is thoughtfully designed to reflect your unique love story, surrounded by the timeless grandeur of one of New York City's most iconic historic landmarks.\n\nFor more than three decades, our magnificent Grand Mezzanine has served as the setting for distinguished galas, elegant celebrations, and unforgettable occasions. Today, it provides an extraordinary backdrop for luxury weddings, where soaring 30-foot ceilings, sparkling crystal chandeliers, grand marble architecture, and breathtaking historic details create an atmosphere of unparalleled romance and sophistication.\n\nWhether you envision an intimate candlelit dinner, an elegant seated reception for up to 350 guests, or a vibrant cocktail celebration for up to 500 guests, our experienced hospitality professionals will curate every detail with impeccable precision. From award-winning culinary experiences and bespoke floral design to immersive lighting, live entertainment, custom staging, and world-class event production, every element is flawlessly orchestrated to reflect your vision.\n\nFrom your grand entrance and first dance to heartfelt toasts and the final farewell, our dedicated team ensures every moment unfolds seamlessly, allowing you to celebrate with family and friends while creating memories that will be cherished for generations.",
    },
    {
      title: 'A Timeless Setting for Unforgettable Wedding Photography',
      body: "Your wedding photographs should be as extraordinary as the day itself. At 48 Wall Street, every architectural detail provides a breathtaking backdrop, transforming each moment into a work of art that will be treasured for generations.\n\nFrom the grandeur of the iconic marble staircase and soaring Palladian windows to the elegance of hand-carved marble columns, magnificent crystal chandeliers, and timeless Beaux-Arts architecture, every corner of our historic landmark is designed to inspire unforgettable imagery. The venue offers an exceptional collection of indoor portrait locations, allowing your photographer to capture stunning editorial-style photographs without ever leaving the property.\n\nWhether it's an intimate first look, romantic portraits, family photographs, or your grand entrance, 48 Wall Street offers a setting unlike any other in New York City. Every image reflects the beauty, sophistication, and timeless romance of your celebration, creating a wedding album that is as iconic as the venue itself.\n\nAt 48 Wall Street, your wedding is more than beautifully photographed, it is captured within one of New York City's most celebrated architectural landmarks, where every frame tells a story of elegance, romance, and enduring love.",
    },
  ],
};

export const corporateData: EventShowcaseProps = {
  brochure: generalBrochure,
  clientLogos: brandClientLogos,
  title: "Corporate Event Venue in New York City's Financial District",
  subtitle: 'Where Business, Innovation & Excellence Come Together',
  servicesVariant: 'sections',
  description:
    "48 Wall Street is a corporate event venue in New York City's Financial District with event spaces for 50 to 500 guests. It has a 9,000 square foot main hall, six breakout rooms, and in-house catering, AV and production, steps from the Wall Street 2 and 3 subway station.\n\nOriginally built in 1927 as the Bank of New York & Trust Company, 48 Wall Street has long stood as a symbol of leadership, commerce, and financial excellence. Today, its magnificent Banking Hall continues that legacy by hosting executive conferences, investor meetings, annual general meetings, product launches, leadership summits, client receptions, shareholder events, award ceremonies, and corporate celebrations in an environment unlike any traditional hotel ballroom or convention center.\n\nFrom intimate executive board meetings to conferences accommodating hundreds of attendees, our versatile event spaces are supported by a full-service team dedicated to flawless execution. We provide comprehensive event planning, award-winning culinary experiences, audiovisual production, intelligent lighting, staging, scenic fabrication, branding, registration services, entertainment, and on-site event management, ensuring every detail is executed with precision and professionalism.\n\nWith soaring 30-foot ceilings, grand marble architecture, Palladian windows, crystal chandeliers, and state-of-the-art production capabilities, 48 Wall Street delivers an atmosphere that inspires collaboration, elevates presentations, and leaves a lasting impression on clients, colleagues, and distinguished guests alike.\n\nAt 48 Wall Street, every corporate event becomes an opportunity to inspire, connect, and lead within one of New York City's most iconic business landmarks.",
  images: [
    {
      src: '/gallery/corporate/corporate-11.jpg',
      alt: 'Champagne wall with greenery and a neon Cheers sign at a reception',
    },
    {
      src: '/gallery/corporate/corporate-15.jpg',
      alt: 'Round tables facing a summit stage and screen in the banking hall',
    },
    {
      src: '/gallery/corporate/corporate-13.jpg',
      alt: 'Panel stage with screens and round tables under pink light',
    },
    {
      src: '/gallery/corporate/corporate-14.jpg',
      alt: 'Rows of chairs facing a main stage at a company meeting',
    },
    {
      src: '/events/corporate/gallery-03.jpg',
      alt: 'Sponsor and exhibitor booths at a corporate summit',
    },
    {
      src: '/events/corporate/gallery-04.jpg',
      alt: 'Registration desks under the marble staircase at an investor summit',
    },
  ],
  tags: [
    'Product Launches',
    'Annual Conferences',
    'Awards Ceremonies',
    'Executive Dinners',
    'Investor Events',
    'Town Halls',
    'Brand Activations',
    'Client Receptions',
  ],
  stats: [
    { value: '1000+', label: 'Events Hosted' },
    { value: '30+', label: 'Years of Experience' },
    { value: '500', label: 'Guest Capacity' },
  ],
  rooms: {
    heading: 'Corporate Event Spaces and Capacities',
    intro:
      'Use one room or combine them. The main hall and the Concourse Level are joined by the marble staircase and an elevator.',
    rows: [
      {
        ...roomFacts.mezzanine,
        use: 'Town halls, award dinners, product launches and client receptions.',
      },
      {
        ...roomFacts.concourse,
        use: 'Six breakout rooms, a registration area or a smaller company event.',
      },
      {
        ...roomFacts.upper,
        use: 'VIP receptions, registration and cocktails above the main hall.',
      },
      {
        ...roomFacts.office,
        use: 'Board meetings, executive dinners and speaker green rooms.',
      },
      {
        ...roomFacts.ballroom,
        use: 'An open floor with natural light for conferences and company celebrations.',
      },
    ],
  },
  related: [
    {
      label: 'Conferences and meetings',
      href: '/events/conferences',
      text: 'Main stage, breakout rooms and full-day catering for conferences.',
    },
    {
      label: 'Galas and awards dinners',
      href: '/events/galas',
      text: 'How a seated dinner with a stage program runs in the banking hall.',
    },
    {
      label: 'Corporate holiday parties',
      href: '/events/holiday-events',
      text: 'Parties in the main hall, plus a speakeasy in the bank vault.',
    },
  ],
  info: [
    {
      heading: 'Which room works best for a corporate event of 200 people?',
      body: 'For 200 people seated at dinner, use the Grand Mezzanine Banking Hall, which seats up to 350. For a standing reception of 200, the Concourse Vault Level is the closer fit because 200 is its full standing capacity. The two floors can also be used together for a program that needs a main room and breakouts.',
    },
    {
      heading: 'What types of corporate events do you host?',
      body: 'We host the full range of corporate gatherings at 48 Wall Street including product launches, industry conferences, shareholder meetings, executive dinners, company galas, awards ceremonies, investor events, and holiday parties. Each event is planned and produced by our in-house team so you have one point of contact from start to finish.',
    },
    {
      heading: 'What does the venue include for corporate events?',
      body: 'The Grand Mezzanine Banking Hall gives you 9,000 square feet with 30-foot ceilings, flexible seating for up to 350 at round tables or 500 for a standing reception, and full AV infrastructure including projection, sound, and professional lighting. The Concourse Level adds 3,000 additional square feet with breakout room capability for smaller sessions or a separate registration area.',
    },
    {
      heading: 'Do you provide AV and production support?',
      body: 'Yes. Our production partner MME Worldwide operates in-house at the venue and handles everything from basic presentation setups to full stage productions with custom lighting rigs, LED walls, and live streaming. You are not hiring an outside crew who has never seen the space. Our team knows the building and can execute your vision efficiently.',
    },
    {
      heading: 'How do I get pricing for a corporate event?',
      body: 'Pricing depends on the date, event type, guest count, and services required. The best starting point is a quick conversation with our events team. Send an inquiry from the contact page or call 877.885.0705 and we will put together a proposal based on your specific needs.',
    },
    {
      heading: 'Can we hold a product launch at 48 Wall Street?',
      body: 'Yes. The venue hosts product launches, brand activations and press events. MME Worldwide builds stage sets, branded backdrops, signage and LED displays, and runs the sound and lighting. Send custom staging and fabrication requests at least three weeks before the event. The building is a landmark, so nothing can be attached to walls or columns without consent. Plan on freestanding pieces, screens and light for your branding.',
    },
    {
      heading: 'How far in advance should we book a corporate event?',
      body: 'Three to six months ahead is typical for corporate events. Shorter timelines can sometimes work, so ask about open dates. December dates often book out by September.',
    },
  ],
  primaryCtas: [
    { label: 'Audio Visual', href: '/services/production' },
    { label: 'Food & Beverage', href: '/services/catering' },
  ],
  secondaryCta: {
    label: 'View Corporate Gallery',
    href: '/gallery?tab=corporate',
  },
  services: [
    {
      title: 'Conferences, Leadership Summits & Executive Meetings',
      subtitle: 'A Landmark Setting for Ideas That Shape the Future',
      body: "The most influential conversations deserve an equally distinguished setting. At 48 Wall Street, conferences, executive summits, shareholder meetings, leadership forums, and industry gatherings take place within one of New York City's most prestigious historic landmarks. Timeless architecture and modern production capabilities create an environment that inspires innovation, collaboration, and leadership.\n\nThe magnificent 9,000-square-foot Grand Banking Hall accommodates a wide range of event formats, including theater-style conferences, keynote presentations, executive panels, investor meetings, annual general meetings, product launches, educational forums, and multi-day corporate summits. With flexible seating configurations, custom staging, state-of-the-art audiovisual technology, intelligent lighting, LED displays, and high-speed connectivity, the venue supports presentations of every scale with exceptional precision.\n\nOur experienced event and production professionals oversee every aspect of the experience, from registration and guest arrival to audiovisual production, live streaming, staging, branding, catering, and event management. This allows your team to remain focused on delivering meaningful content while we manage every operational detail behind the scenes.\n\nSurrounded by soaring 30-foot ceilings, grand marble architecture, Palladian windows, and iconic crystal chandeliers, your attendees are welcomed into an environment that reflects the significance of your organization and the importance of your message.\n\nAt 48 Wall Street, conferences become more than meetings. They become extraordinary experiences where visionary ideas are presented in one of New York City's most iconic centers of commerce and innovation.",
    },
    {
      title: 'Gala Dinners & Awards Evenings',
      subtitle: 'Celebrate Achievement in a Setting of Distinction',
      image: '/events/corporate/gallery-01.jpg',
      imageAlt:
        'Formal gala dinner and awards evening in the Banking Hall at 48 Wall Street',
      body: "A company gala or awards evening deserves a venue that reflects the importance of the occasion. At 48 Wall Street, every guest enters an atmosphere of timeless elegance. The grand marble staircase, soaring ceilings, crystal chandeliers, Palladian windows, and historic architectural details create an immediate sense of prestige.\n\nWhether honoring leadership, recognizing top performers, celebrating company milestones, or hosting a formal black-tie dinner, our landmark venue provides a sophisticated backdrop for an unforgettable evening. The grandeur of the space elevates every arrival, toast, presentation, and award moment, ensuring the event feels significant from beginning to end.\n\nOur experienced hospitality and production teams manage every detail with precision, including chef-curated catering, premium bar service, custom décor, floral design, entertainment, staging, lighting, audiovisual production, and seamless event coordination. From the first guest arrival to the final applause, every element is thoughtfully orchestrated to exceed expectations and create a celebration worthy of your organization's success.\n\nAt 48 Wall Street, gala dinners and awards evenings become more than corporate events. They become extraordinary experiences that honor achievement, inspire pride, and leave a lasting impression.",
    },
    {
      title: 'Product Launches & Client Events',
      subtitle:
        "Introduce Your Brand in One of New York City's Most Iconic Landmark Venues",
      image: '/events/corporate/gallery-02.jpg',
      imageAlt: 'Branded product launch and client reception at 48 Wall Street',
      body: "Every successful product launch begins with an unforgettable first impression. Whether unveiling a new product, introducing an innovative service, hosting an executive client reception, or celebrating a major company milestone, 48 Wall Street provides a prestigious setting that reflects the strength, sophistication, and vision of your brand.\n\nLocated in the heart of Manhattan's Financial District, our historic landmark offers an extraordinary backdrop where timeless architecture meets modern event production. Soaring 30-foot ceilings, grand marble staircases, Palladian windows, and magnificent crystal chandeliers create an atmosphere of distinction that immediately elevates every guest experience and reinforces the value of your brand.\n\nOur experienced event professionals collaborate closely with your marketing, communications, and production teams to transform the venue into a fully branded environment. From custom scenic fabrication, large-format graphics, LED displays, and immersive lighting to audiovisual production, interactive demonstrations, luxury catering, entertainment, and guest registration, every detail is meticulously designed to support your launch objectives and enhance audience engagement.\n\nWhether hosting media representatives, investors, strategic partners, VIP clients, or industry leaders, we ensure every aspect of your event is flawlessly executed. Behind the scenes, our dedicated hospitality and production teams manage every logistical detail with precision, allowing your team to focus on delivering your message, building relationships, and showcasing your brand with confidence.",
    },
  ],
};

export const conferenceData: EventShowcaseProps = {
  brochure: generalBrochure,
  clientLogos: brandClientLogos,
  title: 'Conference and Meeting Space in NYC',
  subtitle: 'A Historic Conference Venue on Wall Street',
  description:
    "48 Wall Street is a conference and meeting space in New York City's Financial District for 50 to 500 attendees. The main program runs in a 9,000 square foot hall from 1927, and six breakout rooms sit one floor below on the 3,000 square foot Concourse Level.\n\nOur in-house team handles AV, staging, lighting and catering, so you can focus on the speakers and the agenda.",
  images: [
    {
      src: '/gallery/corporate/corporate-14.jpg',
      alt: 'Rows of chairs facing a conference stage and screen in the banking hall',
    },
    {
      src: '/spaces/concourse-level/hero-02.jpg',
      alt: 'Concourse Level breakout room with rows of chairs and a podium',
    },
    {
      src: '/gallery/corporate/corporate-20.jpg',
      alt: 'Panelists in white armchairs on a conference stage',
    },
    {
      src: '/gallery/corporate/corporate-07.jpg',
      alt: 'Conference hall with rows of chairs, a camera platform and a stage',
    },
    {
      src: '/gallery/corporate/corporate-06.jpg',
      alt: 'Round tables and a panel stage with screens under pink light',
    },
    {
      src: '/gallery/corporate/corporate-02.jpg',
      alt: 'Round tables facing a large presentation screen under blue light',
    },
  ],
  tags: [
    'Industry Conferences',
    'Annual Meetings',
    'Board Meetings',
    'Panel Discussions',
    'Symposiums',
    'Workshops',
    'Summit Events',
    'Training Sessions',
  ],
  stats: [
    { value: '1000+', label: 'Events Hosted' },
    { value: '30+', label: 'Years of Experience' },
    { value: '500', label: 'Guest Capacity' },
  ],
  rooms: {
    heading: 'Meeting Space at 48 Wall Street',
    intro:
      'Run the keynote upstairs and breakouts downstairs, or book a single space for a smaller meeting.',
    rows: [
      {
        ...roomFacts.mezzanine,
        use: 'Keynotes, panels, plenary sessions and the closing reception.',
      },
      {
        ...roomFacts.concourse,
        use: 'Divides into six rooms for breakouts, workshops and training.',
      },
      {
        ...roomFacts.office,
        use: 'Board sessions, interviews and a speaker green room.',
      },
    ],
  },
  related: [
    {
      label: 'Corporate events',
      href: '/events/corporate',
      text: 'Town halls, product launches, client receptions and company dinners.',
    },
    {
      label: 'AV and event production',
      href: '/services/production',
      text: 'Sound, screens, lighting, staging and live streaming by MME Worldwide.',
    },
    {
      label: 'Floor plans',
      href: '/about/floor-plans',
      text: 'See each level before you plan the agenda.',
    },
  ],
  info: [
    {
      heading: 'What is the capacity for conferences at 48 Wall Street?',
      body: 'The Grand Mezzanine Banking Hall seats up to 350 and holds up to 500 for a standing reception. The Concourse Level beneath it seats 150 or holds 200 standing, and divides into six breakout rooms. Seat counts change with the stage, screens and camera positions, so send us your layout and we will confirm the number.',
    },
    {
      heading: 'Can we book 48 Wall Street for a smaller meeting?',
      body: 'Yes. The Concourse Level can be set in theater, classroom, boardroom or U-shaped layouts for meetings and training sessions, and The Alexander Hamilton Office suits a board meeting. Most events here start at 50 guests, so tell us your number and we will say which room fits.',
    },
    {
      heading: 'Is there Wi-Fi for attendees and live streaming?',
      body: 'Yes. A shared Wi-Fi network covers the venue for guests. Private networks, dedicated bandwidth and hardwired internet are available at extra cost for live streams and hybrid sessions. Request them at least two weeks before the event.',
    },
    {
      heading: 'What AV and production capabilities are available?',
      body: 'Our in-house production team MME Worldwide handles all conference AV needs including main stage sound and presentation systems, projection or LED screens, professional lighting, live streaming setup, and technical support staff on the day. They have worked in this building extensively and can execute complex multi-room setups efficiently.',
    },
    {
      heading: 'Is catering available for conferences?',
      body: 'Yes. Our catering partner provides everything from morning continental spreads and working lunches to full seated dinners for end-of-day networking events. We can configure food and beverage service to fit around your program schedule so meals and breaks keep your attendees energized without disrupting the flow of the day.',
    },
    {
      heading: 'How do I request pricing for a conference?',
      body: 'Pricing is based on your event date, attendee count, program duration, and the services you need. Reach out through our contact form or call us directly. We will follow up with a proposal that reflects your specific requirements.',
    },
  ],
  primaryCta: {
    label: 'Request a Proposal',
    href: '/contact',
  },
  secondaryCta: {
    label: 'View Conference Gallery',
    href: '/gallery?tab=corporate',
  },
  services: [
    {
      title: 'Main Stage Conferences',
      body: 'The Banking Hall at 48 Wall Street is one of the most architecturally distinctive conference venues in New York City. It has room for a full stage, large screens and a camera platform, with 30-foot ceilings above the audience. Our production team is on site to handle everything from opening remarks to the final Q and A.',
    },
    {
      title: 'Breakout Sessions and Workshops',
      body: 'The Concourse Level gives your conference a dedicated space for parallel sessions, workshops, and smaller working groups. It divides into six separate rooms and sits directly beneath the main hall, so moving between the two levels is seamless. Rooms can be set theater style, as a classroom, as a boardroom or in a U shape, so each session gets the layout it needs.',
    },
    {
      title: 'Networking and Dining',
      body: 'Some of the most valuable conversations at any conference happen during the meals and breaks. We configure the Grand Mezzanine to encourage that kind of engagement, whether it is a standing cocktail reception after the final session or a seated dinner that gives your speakers and sponsors time to connect with attendees in a more relaxed setting.',
    },
  ],
};

export const fashionData: EventShowcaseProps = {
  brochure: generalBrochure,
  title: 'Iconic Fashion Show Venue on Wall Street',
  subtitle: 'A Historic Runway Destination in the Financial District',
  servicesVariant: 'sections',
  description:
    "Fashion is more than what appears on the runway, it is the atmosphere, architecture, lighting, energy, and story surrounding every look. At 48 Wall Street, designers and brands are welcomed into one of New York City's most visually powerful event spaces, where historic grandeur creates a dramatic stage for unforgettable fashion moments.\n\nSet within a landmark 1920s banking hall in the heart of the Financial District, 48 Wall Street offers a cinematic runway environment defined by soaring 30-foot ceilings, a grand marble staircase, Palladian windows, original crystal chandeliers, and timeless architectural detail. Every entrance, runway walk, and collection reveal is elevated by a setting that feels both iconic and distinctly New York.\n\nWhether producing a full New York Fashion Week runway show, an intimate designer presentation, a luxury showroom experience, a press preview, or a high-profile brand activation, our in-house event and production teams manage every element with precision. From custom staging and runway builds to lighting design, audiovisual production, backstage support, hospitality, catering, and guest flow, every detail is expertly coordinated so your creative team can remain focused on the collection.\n\nAt 48 Wall Street, fashion is presented with scale, sophistication, and impact, making it one of the most distinctive runway and presentation venues in Lower Manhattan.",
  images: [
    {
      src: '/events/fashion/gallery-03.jpg',
      alt: 'Fashion presentation in the historic banking hall',
    },
    {
      src: '/gallery/fashion/fashion-02.jpg',
      alt: 'Runway show at 48 Wall Street',
    },
    {
      src: '/gallery/fashion/fashion-04.jpg',
      alt: 'Designer showcase at 48 Wall Street',
    },
    {
      src: '/events/fashion/gallery-05.jpg',
      alt: 'Runway production under crystal chandeliers',
    },
    {
      src: '/gallery/fashion/fashion-12.jpg',
      alt: 'Fashion event on the runway',
    },
    {
      src: '/gallery/fashion/fashion-08.jpg',
      alt: 'Live performance at a fashion event at 48 Wall Street',
    },
  ],
  tags: [
    'Runway Productions',
    'Fashion Week Shows',
    'Collection Launches',
    'Trunk Shows',
    'Brand Activations',
    'Designer Presentations',
    'Buyer Showrooms',
    'Press Events',
  ],
  stats: [
    { value: '1000+', label: 'Events Hosted' },
    { value: '30+', label: 'Years of Experience' },
    { value: '500', label: 'Guest Capacity' },
  ],
  info: [
    {
      heading: 'What makes 48 Wall Street a strong choice for fashion events?',
      body: 'The architecture does a lot of the work. The 30-foot ceilings give you the vertical space to design dramatic lighting rigs. The long, open floor plan accommodates a proper runway without compromise. The marble and original detailing creates a backdrop that photographs beautifully regardless of the lighting approach. And because our production team works in this building regularly, the technical execution is efficient.',
    },
    {
      heading: 'Can the venue support a full New York Fashion Week production?',
      body: 'Yes. We have hosted runway shows, collection presentations, and brand events during Fashion Week at this venue. Our production partner MME Worldwide has extensive experience with fashion event staging including custom runway builds, specialized lighting configurations, backstage coordination areas, and front-of-house guest management.',
    },
    {
      heading: 'What about smaller presentations and showroom events?',
      body: 'The space works just as well for intimate buyer showrooms, press previews, and collection presentations as it does for full runway productions. We can configure the floor plan around what your event actually needs rather than forcing it into a standard setup.',
    },
    {
      heading: 'Is there space for backstage operations?',
      body: 'Yes. The Concourse Level below the main hall can serve as a dedicated backstage area with space for wardrobe, hair and makeup, and model staging. This keeps the front-of-house experience clean and professional while giving your team everything they need to run a smooth show.',
    },
  ],
  primaryCta: {
    label: 'Schedule a Tour',
    href: '/contact',
  },
  secondaryCta: {
    label: 'View Fashion Gallery',
    href: '/gallery?tab=fashion',
  },
  services: [
    {
      title: 'Luxury Runway Productions',
      subtitle: 'Where Visionary Collections Meet an Iconic New York Stage',
      body: "Every exceptional fashion show begins with an extraordinary venue. At 48 Wall Street, the historic Grand Banking Hall provides a dramatic runway environment where architecture and couture come together to create unforgettable fashion experiences.\n\nThe expansive venue comfortably accommodates custom runway installations with front-row seating, VIP hospitality lounges, press platforms, media positions, and standing-room guest experiences, offering complete flexibility for productions of every scale. Framed by soaring 30-foot ceilings, magnificent marble columns, grand staircases, Palladian windows, and sparkling crystal chandeliers, every collection is showcased against one of New York City's most breathtaking architectural backdrops.\n\nOur in-house production professionals provide comprehensive runway solutions, including custom stage and catwalk fabrication, intelligent lighting design, LED video integration, immersive audiovisual production, backstage infrastructure, power distribution, technical rehearsals, and live show management. Every cue, lighting sequence, music transition, and runway reveal is meticulously programmed to ensure flawless execution from the opening walk to the designer's final bow.\n\nWhether producing a New York Fashion Week runway presentation, luxury couture showcase, ready-to-wear collection, international designer debut, or global brand launch, 48 Wall Street delivers a world-class production environment where creativity is elevated by timeless architecture, cutting-edge technology, and unparalleled hospitality.\n\nAt 48 Wall Street, every runway becomes a stage for unforgettable fashion moments, where iconic design meets iconic architecture.",
    },
    {
      title: 'Luxury Showrooms & Brand Activations',
      subtitle:
        'An Iconic Destination for Fashion, Retail & Experiential Marketing',
      body: "Not every fashion event takes place on a runway. From luxury showroom presentations and press previews to product launches, retail experiences, influencer events, and immersive brand activations, 48 Wall Street provides an exceptional environment where brands connect with buyers, media, and consumers in one of New York City's most distinguished historic landmarks.\n\nLocated in the heart of the Financial District, our iconic venue combines timeless Beaux-Arts architecture with contemporary production capabilities, creating an atmosphere that immediately elevates every brand experience. The grandeur of soaring 30-foot ceilings, marble columns, grand staircases, Palladian windows, and original crystal chandeliers establishes a sophisticated setting where products, collections, and brand stories become the center of attention.\n\nOur versatile event spaces can be customized to accommodate private buying appointments, wholesale showrooms, media previews, VIP receptions, influencer activations, pop-up retail experiences, experiential marketing campaigns, product unveilings, and luxury brand showcases. Every floor plan is thoughtfully designed to optimize guest flow, product merchandising, networking opportunities, and immersive engagement.\n\nSupported by our full-service production and hospitality teams, we provide custom scenic fabrication, luxury furnishings, audiovisual production, intelligent lighting, branded environments, catering, security, registration services, and event management, ensuring every activation is executed with precision and reflects the highest standards of luxury.\n\nAt 48 Wall Street, your showroom or brand activation becomes more than an event, it becomes an immersive brand experience set within one of New York City's most iconic architectural landmarks.",
    },
    {
      title: 'Lighting & Production',
      subtitle: 'Where Fashion Is Illuminated with Precision and Drama',
      body: "In fashion, lighting is never an afterthought, it is an essential part of the creative vision. The right lighting defines texture, movement, silhouette, mood, and the emotional impact of every look. At 48 Wall Street, our exclusive production partner, MME Worldwide, specializes in the sophisticated lighting design and technical execution required for runway shows, designer presentations, luxury brand activations, and high-profile fashion events.\n\nFrom dramatic runway spotlights and high-contrast editorial lighting to immersive ambient transformations, architectural uplighting, video-ready illumination, and full-room scenic design, every lighting concept is carefully crafted to complement both the collection and the historic grandeur of the venue.\n\nWith extensive experience producing events inside 48 Wall Street, MME Worldwide understands how to use the venue's soaring ceilings, marble architecture, grand staircase, and Palladian windows to enhance the visual storytelling of each presentation. Every cue, color, angle, and transition is thoughtfully programmed to support the designer's vision while creating a flawless experience for guests, photographers, press, and production teams.\n\nAt 48 Wall Street, fashion is not simply shown, it is staged, lit, and produced with intention, artistry, and unforgettable impact.",
    },
  ],
};

export const nonprofitData: EventShowcaseProps = {
  brochure: generalBrochure,
  clientLogos: nonProfitClientLogos,
  title: 'Non-Profit Event Venue in Lower Manhattan',
  subtitle: 'A Landmark Setting That Elevates Your Mission',
  servicesVariant: 'sections',
  description:
    'Every fundraising event begins with a message. The venue you choose sets the tone before the first welcome remark is made, and at 48 Wall Street, your cause is presented with the dignity, elegance, and importance it deserves.\n\nSet within a historic 1927 banking hall in the heart of Lower Manhattan, 48 Wall Street offers a remarkable backdrop for non-profit galas, benefit dinners, charity auctions, donor receptions, awareness events, and mission-driven celebrations. With its grand marble staircase, soaring ceilings, original architectural details, and timeless New York sophistication, the venue creates an atmosphere that inspires connection, generosity, and impact.\n\nFor more than three decades, our team has supported distinguished non-profit organizations throughout the Financial District, understanding the careful balance between guest experience, donor engagement, program flow, and fundraising goals. From elegant dining and thoughtful room design to audiovisual production, stage moments, auctions, entertainment, and sponsor recognition, every detail is managed with precision and purpose.\n\nAt 48 Wall Street, your event becomes more than a gathering, it becomes a powerful experience that honors your mission, celebrates your supporters, and leaves guests inspired to give.',
  images: [
    {
      src: '/events/nonprofit/gallery-01.jpg',
      alt: 'Non-profit gala at 48 Wall Street',
    },
    {
      src: '/events/nonprofit/gallery-02.jpg',
      alt: 'Fundraising dinner in the historic banking hall',
    },
    {
      src: '/events/nonprofit/gallery-03.jpg',
      alt: 'Charity benefit reception at 48 Wall Street',
    },
    {
      src: '/gallery/non/nonprofit-01.jpg',
      alt: 'Donor reception setup',
    },
    {
      src: '/gallery/non/nonprofit-02.jpg',
      alt: 'Benefit gala seating',
    },
    {
      src: '/events/nonprofit/gallery-04.jpg',
      alt: 'Non-profit event stage and lighting',
    },
  ],
  tags: [
    'Charity Galas',
    'Fundraising Dinners',
    'Benefit Auctions',
    'Donor Receptions',
    'Awards Evenings',
    'Awareness Events',
    'Foundation Events',
    'Board Receptions',
  ],
  stats: [
    { value: '1000+', label: 'Events Hosted' },
    { value: '30+', label: 'Years of Experience' },
    { value: '500', label: 'Guest Capacity' },
  ],
  info: [
    {
      heading: 'What types of non-profit events do you host?',
      body: 'We host charity galas, fundraising dinners, benefit auctions, donor cultivation receptions, awards ceremonies, foundation events, and awareness evenings at 48 Wall Street. Our team has worked with non-profits of all sizes across many sectors and understands how to structure an event program around both a guest experience and a fundraising goal.',
    },
    {
      heading: 'Do you offer special rates for non-profit organizations?',
      body: 'We recognize that non-profit budgets require more careful management than corporate ones. Contact our events team directly to discuss your organization and what you are planning. We will work with you honestly on what is possible within your budget.',
    },
    {
      heading: 'Can the venue support live auctions and award presentations?',
      body: 'Yes. The Grand Mezzanine is well suited for live auctions and award moments. Our production team can configure staging, sound, and lighting to support a program that moves between dinner service, a live auction, speaker presentations, and entertainment. The grand staircase also makes for a memorable moment during award presentations.',
    },
    {
      heading: 'What is the capacity for a non-profit gala at 48 Wall Street?',
      body: 'We accommodate seated gala dinners for up to 350 guests and cocktail receptions for up to 500 in the Grand Mezzanine. For smaller donor cultivation events or board receptions, the space can be configured to feel appropriately intimate. We have hosted non-profit events ranging from 75 to 450 guests in this venue.',
    },
  ],
  related: [
    {
      label: 'Galas and awards dinners',
      href: '/events/galas',
      text: 'Room flow, stage and menu planning for any gala, charity or company.',
    },
    {
      label: 'Event production',
      href: '/services/production',
      text: 'Sound, screens and lighting for auctions and speeches.',
    },
    {
      label: 'Catering',
      href: '/services/catering',
      text: "Seated dinners and receptions by Tardi's Catering.",
    },
  ],
  primaryCta: {
    label: 'Schedule a Tour',
    href: '/contact',
  },
  secondaryCta: {
    label: 'View Event Gallery',
    href: '/gallery?tab=corporate',
  },
  services: [
    {
      title: 'Charity Galas & Fundraising Dinners',
      subtitle: 'Inspire Generosity in an Unforgettable Setting',
      body: "A successful fundraising gala is about more than bringing people together, it is about creating an experience that inspires generosity, celebrates your mission, and leaves a lasting impression on every guest. At 48 Wall Street, our historic Banking Hall provides an extraordinary backdrop where timeless elegance and purpose come together to elevate your organization's most important events.\n\nThe magnificent 9,000-square-foot Grand Mezzanine accommodates up to 350 guests for an elegant seated gala or 500 guests for a sophisticated cocktail reception, offering the ideal setting for benefit dinners, black-tie galas, donor appreciation events, and philanthropic celebrations. Surrounded by soaring ceilings, magnificent marble architecture, grand staircases, and sparkling crystal chandeliers, your supporters are welcomed into an atmosphere of distinction from the moment they arrive.\n\nOur award-winning hospitality team collaborates with your organization to curate every aspect of the experience, from chef-crafted culinary menus and premium beverage service to custom decor, floral design, immersive lighting, audiovisual production, live entertainment, and seamless event management. We also provide comprehensive support for fundraising initiatives, including live and silent auctions, paddle raises, mission-driven presentations, sponsor recognition, keynote speakers, and multimedia storytelling.\n\nAt 48 Wall Street, every detail is thoughtfully orchestrated to create an elegant and inspiring evening that strengthens donor engagement, celebrates your organization's impact, and helps maximize your fundraising goals.",
    },
    {
      title: 'Donor Receptions & Cultivation Events',
      subtitle: 'Cultivate Meaningful Relationships in an Inspiring Setting',
      body: "Strong philanthropic organizations are built on lasting relationships. Donor cultivation events provide a meaningful opportunity to engage benefactors, recognize leadership, and strengthen the connections that advance your mission. At 48 Wall Street, we provide an elegant and intimate setting where every conversation is elevated by the prestige of one of New York City's most iconic historic landmarks.\n\nWhether hosting a private donor appreciation dinner, leadership reception, foundation gathering, board event, or exclusive cultivation experience, our beautifully appointed event spaces offer an atmosphere of sophistication, warmth, and timeless elegance. Surrounded by grand marble architecture, soaring ceilings, and magnificent crystal chandeliers, guests are welcomed into an environment that reflects the significance of your organization's work and the generosity of those who support it.\n\nOur experienced hospitality professionals thoughtfully curate every detail, from chef-inspired culinary experiences and premium beverage service to customized room layouts, audiovisual presentations, branded decor, and personalized guest experiences. Whether your gathering is designed for twenty distinguished guests or several hundred supporters, every event is executed with impeccable service and attention to detail.\n\nAt 48 Wall Street, donor receptions become more than networking events, they become memorable experiences that deepen relationships, celebrate generosity, and inspire continued investment in your mission for years to come.",
    },
    {
      title: 'Benefit Auctions & Mission-Driven Events',
      subtitle: 'Inspire Giving. Celebrate Impact. Advance Your Mission.',
      body: 'A successful fundraising event is built on more than an inspiring program, it is designed to engage supporters, encourage participation, and maximize charitable giving. At 48 Wall Street, our historic venue provides the ideal setting for benefit auctions, awareness campaigns, fundraising initiatives, and mission-driven events that leave a lasting impression on every guest.\n\nThe expansive Grand Mezzanine offers exceptional flexibility for live auctions, silent auctions, paddle raises, donor recognition ceremonies, and immersive awareness experiences. Thoughtfully designed floor plans allow for elegant auction displays, sponsor activations, branded exhibits, and seamless guest circulation while maintaining clear sightlines to the stage and presentation areas.\n\nOur award-winning production team delivers flawless audiovisual support, ensuring every keynote address, mission video, beneficiary story, auctioneer presentation, and fundraising appeal is presented with exceptional clarity and impact. From custom staging and theatrical lighting to LED video displays, live streaming, and interactive donor engagement, every production element is carefully orchestrated to elevate your message and inspire generosity.\n\nAt 48 Wall Street, we create more than memorable events, we design transformative experiences that strengthen donor engagement, amplify your mission, and help your organization achieve meaningful fundraising success.',
    },
  ],
};

export const mitzvahData: EventShowcaseProps = {
  brochure: generalBrochure,
  title: 'Bar & Bat Mitzvah Celebrations at 48 Wall Street',
  subtitle: 'Celebrate a Cherished Tradition in an Iconic New York Landmark',
  servicesVariant: 'sections',
  description:
    "A Bar or Bat Mitzvah is more than a celebration, it is a once-in-a-lifetime milestone that honors family, faith, and tradition while marking the beginning of an exciting new chapter. At 48 Wall Street, we provide an extraordinary setting where timeless elegance meets personalized celebration, creating an unforgettable experience for every generation.\n\nThe magnificent 9,000-square-foot Grand Mezzanine, with its soaring ceilings, crystal chandeliers, grand marble architecture, and historic banking hall, offers a breathtaking backdrop for celebrations of every style. Whether you envision a sophisticated black-tie reception, a vibrant themed celebration, or an immersive interactive experience, our team will thoughtfully bring your vision to life.\n\nOur experienced hospitality and event professionals manage every detail from beginning to end, allowing your family to focus on celebrating this meaningful occasion. From custom decor and floral design to award-winning catering, entertainment, audiovisual production, lighting, staging, and interactive experiences, every element is carefully curated to reflect your family's traditions, personality, and style.\n\nAt 48 Wall Street, every Bar and Bat Mitzvah is designed to be as unique as the young person being honored, creating an elegant celebration filled with unforgettable memories that will be cherished for generations.",
  images: [
    {
      src: '/events/mitzvah/gallery-01.jpg',
      alt: 'Bar or Bat Mitzvah celebration at 48 Wall Street',
    },
    {
      src: '/events/mitzvah/gallery-02.jpg',
      alt: 'Themed Mitzvah reception in the Grand Mezzanine',
    },
    {
      src: '/events/mitzvah/gallery-03.jpg',
      alt: 'Mitzvah celebration with custom decor',
    },
    {
      src: '/events/mitzvah/gallery-04.jpg',
      alt: 'Mitzvah party under crystal chandeliers',
    },
    {
      src: '/events/mitzvah/gallery-05.jpg',
      alt: 'Immersive Mitzvah event design',
    },
    {
      src: '/gallery/bar/bar-02.jpg',
      alt: 'Bar Mitzvah celebration',
    },
  ],
  tags: [
    'Bar Mitzvahs',
    'Bat Mitzvahs',
    'Custom Themes',
    'Teen Entertainment',
    'Ceremony and Reception',
    'Catering',
    'Decor Design',
    'Full Planning',
  ],
  stats: [
    { value: '1000+', label: 'Events Hosted' },
    { value: '30+', label: 'Years of Experience' },
    { value: '500', label: 'Guest Capacity' },
  ],
  info: [
    {
      heading:
        'How many guests can 48 Wall Street hold for a Bar or Bat Mitzvah?',
      body: 'The venue hosts Bar and Bat Mitzvahs for 50 to 500 guests. The Grand Mezzanine seats up to 350 for dinner or holds 500 standing, and the Concourse Level seats up to 150 for a service or a separate party area for teens.',
    },
    {
      heading: 'Is kosher catering available?',
      body: "Yes. Tardi's Catering, the venue's catering partner, can provide kosher and non-kosher menus and works around dietary restrictions.",
    },
    {
      heading: 'Can we hold the service and the reception at 48 Wall Street?',
      body: 'Yes. The venue has distinct areas on separate levels that work well as a service space and a reception space. Your guests can move from one to the other without leaving the building, which simplifies logistics significantly for the family and keeps the energy of the day flowing naturally from ceremony into celebration.',
    },
    {
      heading: 'What theme and decor options are available?',
      body: 'Our production and decor team has built everything from sports-themed ballrooms to Hollywood glamour setups to classic elegant designs. Because we work in this space regularly, we know how to use the architecture to your advantage and layer your theme on top of it in a way that looks intentional rather than forced. We sit down with the family and the teen early in the planning process to get a real sense of their vision.',
    },
    {
      heading:
        'How do you keep both teens and adults engaged throughout the night?',
      body: 'The best Bar and Bat Mitzvah celebrations have a clear flow that gives each generation what they came for. We help design the programming, entertainment choices, and space configuration so that teens have a high-energy area to celebrate while adults have comfortable space to connect. There are also moments built specifically to bring everyone together.',
    },
    {
      heading: 'How far in advance should we book?',
      body: 'Saturdays in spring and fall go quickly, especially if your date is tied to a religious calendar. We recommend reaching out at least 12 to 18 months before your target date. That also gives our team enough time to properly plan the decor and coordinate all vendors without rushing.',
    },
  ],
  primaryCta: {
    label: 'Schedule a Tour',
    href: '/contact',
  },
  secondaryCta: {
    label: 'View Event Gallery',
    href: '/gallery?tab=bar',
  },
  services: [
    {
      title: 'A Celebration Space Unlike Any Other in New York',
      body: "The Grand Mezzanine at 48 Wall Street offers a Bar or Bat Mitzvah setting with a sense of grandeur, meaning, and celebration that traditional banquet halls simply cannot replicate. With soaring 30-foot ceilings, a dramatic marble staircase, original crystal chandeliers, and timeless architectural details, the space creates an unforgettable backdrop from the moment guests arrive.\n\nOur design and production team builds upon this iconic setting to create a celebration that feels entirely personal to your family. Whether your vision is sleek and modern, warm and traditional, vibrant and themed, or fully immersive, the Grand Mezzanine can be transformed to reflect your style while preserving the elegance of one of New York City's most distinguished historic venues.",
    },
    {
      title: 'Bespoke Themes & Immersive Event Design',
      body: "Every Bar and Bat Mitzvah at 48 Wall Street is thoughtfully designed to celebrate the individuality of your child while honoring the significance of this once-in-a-lifetime milestone. Our award-winning creative team specializes in transforming ideas into extraordinary, immersive environments that reflect your family's personality, traditions, and vision.\n\nFrom sophisticated luxury celebrations to imaginative themed experiences inspired by sports, travel, fashion, music, gaming, film, art, and global destinations, every detail is custom designed and flawlessly executed. The timeless architecture of our historic 1927 Banking Hall, with its soaring ceilings, grand marble staircase, crystal chandeliers, and elegant architectural details, provides an iconic canvas that elevates every design concept beyond the ordinary.\n\nSupported by MME Worldwide's in-house design studio, custom fabrication shop, floral atelier, scenic production team, and extensive inventory of luxury furnishings, specialty props, designer decor, intelligent lighting, and custom branding elements, we create one-of-a-kind environments that are as distinctive as the young person being celebrated.\n\nFrom the grand entrance and cocktail reception to interactive lounges, custom dance floors, immersive photo experiences, and breathtaking room reveals, every space is carefully curated to create unforgettable moments for family and guests alike. At 48 Wall Street, we don't simply decorate a room, we design extraordinary celebrations that become cherished memories for generations.",
    },
    {
      title: 'Ceremony & Celebration, Seamlessly Connected',
      subtitle: 'One Extraordinary Destination for an Unforgettable Milestone',
      body: 'Celebrate every meaningful moment in one iconic setting. At 48 Wall Street, families can host both the Bar or Bat Mitzvah ceremony and the reception under one roof, creating a seamless experience that allows everyone to focus on what matters most, celebrating together.\n\nThe elegant Concourse Level provides a sophisticated and intimate setting for religious services, family gatherings, and ceremonial traditions, while the breathtaking Grand Mezzanine welcomes guests into an extraordinary reception surrounded by soaring ceilings, magnificent marble architecture, grand staircases, and crystal chandeliers.\n\nWith every element thoughtfully coordinated by our experienced hospitality and event professionals, transitions between the ceremony, cocktail reception, and celebration are effortless. Guests enjoy a natural flow throughout the day without the need for transportation, multiple venues, or complex logistics, allowing the occasion to unfold with grace, comfort, and timeless elegance.\n\nFrom the first blessing to the final dance, 48 Wall Street offers a refined, all-inclusive experience where tradition, luxury, and exceptional hospitality come together to create memories your family will treasure for generations.',
    },
    {
      title: 'Our Bar & Bat Mitzvah Services Include',
      body: "Ceremony and reception planning, award-winning kosher and custom catering, luxury cocktail receptions and seated dinners, custom theme design and event styling, floral design and luxury decor, interactive entertainment and games, live bands, DJs and specialty performers, LED video walls and intelligent lighting, custom staging and dance floors, photo booths and interactive guest experiences, custom signage, branding and fabrication, event rentals and designer lounge furniture, and professional event management with white-glove hospitality.\n\nCelebrate tradition with timeless elegance in one of New York City's most prestigious historic venues.",
    },
  ],
};

export const holidayData: EventShowcaseProps = {
  brochure: holidayBrochure,
  title: 'Corporate Holiday Party Venue in NYC',
  subtitle: 'Celebrate the Season in Timeless New York Elegance',
  servicesVariant: 'sections',
  description:
    "48 Wall Street is a corporate holiday party venue in New York City's Financial District for 50 to 500 guests. Book the 1927 banking hall for a full company party, the bank vault for up to 200 guests, or a private room for a dinner of 4 to 8.\n\nFrom corporate holiday parties and client appreciation receptions to year-end galas and festive private celebrations, our team curates every detail with precision and style. Through exquisite catering, custom decor, immersive lighting, live entertainment, and full-scale event production, we transform each holiday gathering into a polished, memorable experience worthy of the season.\n\nWith decades of expertise hosting distinguished celebrations in the Financial District, 48 Wall Street offers more than a venue, it offers a complete holiday experience where your guests feel celebrated, your brand feels elevated, and the evening becomes the event everyone remembers.",
  images: [
    {
      src: '/events/holiday/gallery-01.jpg',
      alt: 'Holiday celebration at 48 Wall Street',
    },
    {
      src: '/events/holiday/gallery-02.jpg',
      alt: 'Year-end gala in the historic banking hall',
    },
    {
      src: '/events/holiday/gallery-03.jpg',
      alt: 'Festive holiday reception under crystal chandeliers',
    },
    {
      src: '/events/holiday/gallery-04.jpg',
      alt: 'Corporate holiday party at 48 Wall Street',
    },
    {
      src: '/gallery/holiday/holiday-03.jpg',
      alt: 'Holiday party',
    },
    {
      src: '/gallery/holiday/holiday-02.jpg',
      alt: 'Holiday party',
    },
  ],
  tags: [
    'Corporate Holiday Parties',
    'End-of-Year Galas',
    'Client Receptions',
    'Company Celebrations',
    'Themed Decor',
    'Live Entertainment',
    'Holiday Catering',
    'New Year Events',
  ],
  stats: [
    { value: '1000+', label: 'Events Hosted' },
    { value: '30+', label: 'Years of Experience' },
    { value: '500', label: 'Guest Capacity' },
  ],
  rooms: {
    heading: 'Pick a Room for Your Company Holiday Party',
    intro:
      'Match the room to your guest count first, then choose the theme and menu.',
    rows: [
      {
        ...roomFacts.mezzanine,
        use: 'Large company parties and year-end galas under the chandeliers.',
      },
      {
        ...roomFacts.concourse,
        use: 'The Vault, set as a 1920s speakeasy or a winter wonderland.',
      },
      {
        ...roomFacts.office,
        use: 'A private team or client dinner, from $500 per person before fees and tax.',
      },
    ],
  },
  related: [
    {
      label: 'Galas and black tie dinners',
      href: '/events/galas',
      text: 'Planning a year-end gala with awards, speeches and dancing.',
    },
    {
      label: 'Corporate events',
      href: '/events/corporate',
      text: 'Spaces and capacities for company events all year.',
    },
    {
      label: 'The Vault on the Concourse Level',
      href: '/spaces/concourse-level',
      text: 'Photos, floor plan and holiday themes for the bank vault level.',
    },
  ],
  info: [
    {
      heading: 'When should we book a holiday party at 48 Wall Street?',
      body: 'Start planning in spring or early summer. November and December book faster than any other time of year, and December dates often book out by September. If you are asking later than that, call 877.885.0705 to check what is still open.',
    },
    {
      heading: 'Can you handle the decor and entertainment as well?',
      body: 'Yes. Our in-house production team MME Worldwide coordinates themed decor, lighting, and entertainment so you are not managing multiple vendors. We can build out a full holiday atmosphere using the natural grandeur of the banking hall as a foundation, then layer in your specific vision on top of it.',
    },
    {
      heading: 'How many people can attend a holiday party at 48 Wall Street?',
      body: 'The Grand Mezzanine accommodates up to 500 guests for a cocktail style party and up to 350 for a seated dinner. If your event is smaller we can configure the space to feel appropriately intimate rather than oversized. We have hosted company parties of 80 people and company galas of 450 in the same room.',
    },
    {
      heading: 'Can you incorporate company branding into the event design?',
      body: 'Absolutely. We work with companies that want their logo and brand colors woven into the decor, and we can create branded signage, custom lighting projections, and tailored food and beverage programs that reflect your company identity. The goal is to make the event feel genuinely connected to your team.',
    },
    {
      heading: 'What is the Hidden Holiday Speakeasy?',
      body: 'It is a Prohibition inspired private event space in The Vault, the original bank vault level beneath the Banking Hall. It has a custom wooden bar, barrel highboy tables, lounge seating and a black and white dance floor, with a DJ and live entertainment. It holds up to 200 guests and is available from November 1, 2026.',
    },
    {
      heading: 'How do I book a private holiday dinner?',
      body: 'Reserve The Alexander Hamilton Private Dinner online at 48wallnyc.com. It costs $500 per person, plus a 24% administrative fee and 8.875% New York sales tax, so a party of six pays $4,050.15 in total. The room seats 4 to 8 guests and is never shared. Two hour seatings begin at 4pm, 6pm or 8pm on Mondays, Tuesdays and Saturdays from September 23 to December 30, 2026.',
    },
  ],
  primaryCta: {
    label: 'Schedule a Tour',
    href: '/contact',
  },
  secondaryCta: {
    label: 'View Holiday Gallery',
    href: '/gallery?tab=holiday',
  },
  services: [
    {
      title: 'Corporate Holiday Celebrations',
      subtitle: 'Celebrate a Year of Success in Unparalleled Elegance',
      body: "A corporate holiday celebration is more than an event, it's an opportunity to recognize achievements, strengthen relationships, and honor the people who drive your organization's success. At 48 Wall Street, we transform year-end gatherings into extraordinary occasions within one of New York City's most iconic historic landmarks.\n\nThe magnificent Banking Hall accommodates up to 350 guests for an elegant seated dinner or 500 guests for a sophisticated cocktail reception, surrounded by soaring 30-foot ceilings, grand marble architecture, shimmering crystal chandeliers, and timeless gilded details. The result is an atmosphere of prestige and celebration that leaves a lasting impression on employees, clients, and distinguished guests alike.\n\nFrom bespoke holiday decor and award-winning culinary experiences to immersive entertainment, premium bar service, and world-class event production, our team orchestrates every detail with impeccable precision. Whether hosting an intimate executive soiree or a grand company gala, 48 Wall Street delivers a seamless celebration where exceptional hospitality, refined luxury, and unforgettable moments come together to conclude the year in spectacular fashion.",
    },
    {
      title: 'A Setting That Captivates',
      body: "The holiday season comes to life at 48 Wall Street, where the timeless grandeur of the historic Grand Mezzanine creates an atmosphere of effortless elegance. Beneath soaring ceilings, sparkling crystal chandeliers, hand-crafted marble architecture, and rich gilded details, every celebration is surrounded by a setting that embodies the magic and sophistication of New York during the holidays.\n\nOur award-winning design and production team enhances this iconic backdrop with bespoke seasonal decor, dramatic architectural lighting, luxurious floral installations, custom holiday styling, and curated entertainment tailored to your organization's vision. The result is a truly immersive celebration where every detail reflects refinement, warmth, and exceptional hospitality.\n\nWhether hosting an intimate executive gathering or a spectacular company gala, 48 Wall Street provides a breathtaking setting where the spirit of the season is elevated into an unforgettable luxury experience.",
    },
    {
      title: 'End-of-Year Galas',
      subtitle: 'Close the Year with Distinction',
      body: "For organizations looking to conclude the year with elegance, gratitude, and impact, an end-of-year gala at 48 Wall Street offers an unforgettable setting for celebration. Surrounded by the grandeur of our historic Banking Hall, guests are welcomed into an atmosphere of sophistication, prestige, and timeless New York charm.\n\nOur experienced event team manages every element with white-glove precision, including multi-course culinary experiences, premium bar service, live entertainment, awards presentations, recognition moments, staging, lighting, audiovisual production, and custom decor. Every detail is thoughtfully orchestrated to reflect your company's culture, accomplishments, and vision for the year ahead.\n\nFrom executive leadership to valued employees, clients, and partners, your guests can simply enjoy the evening while our team delivers a seamless gala experience worthy of the occasion.",
    },
  ],
};

export const galaData: EventShowcaseProps = {
  brochure: generalBrochure,
  title: "Gala Venue in NYC's Financial District",
  subtitle: 'Black Tie Dinners Under 30-Foot Ceilings',
  servicesVariant: 'sections',
  description:
    "48 Wall Street is a gala venue in New York City's Financial District that seats up to 350 guests for dinner or holds up to 500 for a standing reception. Galas take place in the Grand Mezzanine Banking Hall, a 9,000 square foot room from 1927 with a marble staircase, crystal chandeliers and Palladian windows.\n\nThe hall already looks dressed, so many of the choices come down to lighting, linens and flowers. Catering, bar, AV, staging, decor and entertainment come from partners who work in the building, and one events team plans the evening with you from the first walkthrough to the end of the night.",
  images: [
    {
      src: '/gallery/corporate/corporate-31.jpg',
      alt: 'Gala tables with gold chargers and dark linens under a chandelier',
    },
    {
      src: '/gallery/corporate/corporate-25.jpg',
      alt: 'Red carpet with the 48 Wall Street logo between the curved staircases',
    },
    {
      src: '/gallery/corporate/corporate-39.jpg',
      alt: 'Dinner tables and a podium in the banking hall under blue light',
    },
    {
      src: '/gallery/non/nonprofit-05.jpg',
      alt: 'Banking hall set for a gala dinner with amber uplighting',
    },
    {
      src: '/gallery/corporate/corporate-08.jpg',
      alt: 'White linen tables facing a stage with gold balloon letters',
    },
    {
      src: '/gallery/corporate/corporate-21.jpg',
      alt: 'Dinner tables, a stage and a podium beneath the paneled ceiling',
    },
  ],
  tags: [
    'Black Tie Dinners',
    'Awards Nights',
    'Company Galas',
    'Anniversary Galas',
    'Charity Galas',
    'Alumni Dinners',
    'Year-End Galas',
    'Cocktail Receptions',
  ],
  stats: [
    { value: '1000+', label: 'Events Hosted' },
    { value: '30+', label: 'Years of Experience' },
    { value: '500', label: 'Guest Capacity' },
  ],
  rooms: {
    heading: 'Gala Rooms and Capacities',
    intro:
      'Dinner goes in the main hall. The other spaces give cocktails and VIP guests a floor of their own.',
    rows: [
      {
        ...roomFacts.mezzanine,
        use: 'Seated dinner, stage program and dancing.',
      },
      {
        ...roomFacts.concourse,
        use: 'Cocktail hour for up to 200, or a separate private dining room.',
      },
      {
        ...roomFacts.upper,
        use: 'A sponsor or VIP reception looking over the dinner tables.',
      },
      {
        ...roomFacts.ballroom,
        use: 'An open fifth floor room with its own entrance, pantry and coat check.',
      },
    ],
  },
  info: [
    {
      heading: 'How many guests can a gala at 48 Wall Street seat?',
      body: 'The Grand Mezzanine Banking Hall seats up to 350 guests for a gala dinner and holds up to 500 for a standing reception. A large stage, dance floor or auction display takes space from the tables, so share your program early and the team will draw a floor plan with a real seat count.',
    },
    {
      heading: 'Can cocktails and dinner be in separate rooms?',
      body: 'Yes. Guests can have cocktails on the Concourse Level, which holds 200 standing, then walk up the marble staircase to dinner. The Upper Mezzanine also works for cocktails or a VIP reception. For a guest list over 200, ask about splitting the cocktail hour between spaces.',
    },
    {
      heading: 'How far in advance should we book a gala venue in NYC?',
      body: 'Three to six months is typical for a company event at 48 Wall Street. For a December gala, start in spring or early summer, because December dates often book out by September.',
    },
    {
      heading: 'How much does a gala at 48 Wall Street cost?',
      body: 'Each gala is quoted individually. The price depends on the date, day of the week, guest count, menu, and how much staging, lighting and decor you need. Call 877.885.0705 or send an inquiry with those details to get a proposal.',
    },
    {
      heading: 'Can we use candles, confetti or special effects?',
      body: 'Candles need to be enclosed in approved glass containers. Confetti cannons, glitter, sparklers and pyrotechnics are prohibited unless the venue and the authorities approve them in writing, and haze or fog also needs approval first. Lighting design, projections and LED screens are simpler ways to create a big moment in the room.',
    },
    {
      heading: 'Can our own planner or production crew work here?',
      body: "Your event designer can work with the venue's exclusive vendors, and you may bring a technical director and a lead audio engineer to supervise sound. The venue's partners supply and run the AV, lighting, staging, decor and rentals.",
    },
  ],
  related: [
    {
      label: 'Charity galas and fundraisers',
      href: '/events/non-profit',
      text: 'Auctions, paddle raises and donor receptions for non-profits.',
    },
    {
      label: 'Corporate events',
      href: '/events/corporate',
      text: 'Meetings, launches and client receptions in the same building.',
    },
    {
      label: 'Holiday galas',
      href: '/events/holiday-events',
      text: 'Year-end company parties and the holiday speakeasy.',
    },
  ],
  primaryCta: {
    label: 'Plan Your Gala',
    href: '/contact',
  },
  secondaryCta: {
    label: 'View Event Gallery',
    href: '/gallery?tab=corporate',
  },
  services: [
    {
      title: 'How a Gala Evening Flows',
      subtitle: 'Arrival, Cocktails, Dinner, Program',
      image: '/gallery/bar/bar-10.jpg',
      imageAlt:
        'Red carpet at the foot of the marble staircase, seen from above',
      body: 'Guests check in near the marble staircase, where there is room for a red carpet and a photo backdrop. Coat check attendants are available.\n\nCocktails can run on the Concourse Level or the Upper Mezzanine while the dinner tables are finished. When it is time to sit, guests take the staircase into the banking hall and find the room already lit.\n\nDinner, speeches, awards and dancing all happen in that one room, so nobody has to move again.',
    },
    {
      title: 'Stage, Screens and Lighting',
      subtitle: 'Run in House by MME Worldwide',
      image: '/gallery/gallery-05.webp',
      imageAlt:
        'Gala tables facing a podium and large screens under blue light',
      body: 'MME Worldwide, the production partner on site, provides the stage, sound, wireless microphones, screens or LED walls, and lighting. They can also record the program or stream it live.\n\nA few dates keep the show on track. Send custom staging and scenic requests at least three weeks ahead, lighting and color requests two weeks ahead, and final videos and slides one week ahead.\n\nUplighting does a lot here. The arches and the ceiling take color well, so the room can change between dinner, awards and dancing without moving any furniture.',
    },
    {
      title: 'Dinner, Bar and Table Design',
      subtitle: "Catering by Tardi's Catering",
      image: '/events/nonprofit/gallery-02.jpg',
      imageAlt:
        'Dinner table with a crystal centerpiece and gold chargers near the stage',
      body: "Tardi's Catering plans the menu with you, from passed hors d'oeuvres to a seated dinner with full waitstaff and bartenders. Kosher, halal, vegan, gluten-free and allergy needs can be covered.\n\nTables, chairs, linens, china, glassware and lounge furniture come from the venue's rental partner, and flowers and decor are handled by its design partners. The events team keeps all of it on one plan.\n\nFinal guest counts and menus are due two weeks before the event.",
    },
  ],
};

export const privatePartyData: EventShowcaseProps = {
  brochure: generalBrochure,
  title: 'Private Event Space in NYC for Milestone Parties',
  subtitle: 'Sweet 16s, Quinceañeras, Birthdays and Engagements',
  servicesVariant: 'sections',
  description:
    '48 Wall Street is a private event space in Lower Manhattan for birthdays, anniversaries, Sweet 16s, quinceañeras and engagement parties of 50 to 500 guests. You can book the 1927 banking hall for a big celebration or the bank vault level below it for a party of up to 200.\n\nThe events team plans the party with you and brings in the catering, bar, DJ, dance floor, lighting and decor. You choose the theme and the guest list, and they handle the vendors, the floor plan and the timing on the day.',
  images: [
    {
      src: '/gallery/bar/bar-11.jpg',
      alt: 'Party tables with white feather centerpieces beside a dance floor',
    },
    {
      src: '/gallery/bar/bar-09.jpg',
      alt: 'Red carpet leading to the double marble staircase with movie posters',
    },
    {
      src: '/gallery/bar/bar-08.jpg',
      alt: 'White lounge seating around a glowing table by the arched windows',
    },
    {
      src: '/gallery/bar/bar-07.jpg',
      alt: 'New York themed party with a Statue of Liberty prop in the banking hall',
    },
    {
      src: '/gallery/bar/bar-20.jpg',
      alt: 'Dance floor and white lounge seating under blue light in the banking hall',
    },
    {
      src: '/spaces/hamilton-room/hero-02.jpg',
      alt: 'The Alexander Hamilton Office with red striped seating and a fireplace',
    },
  ],
  tags: [
    'Sweet 16s',
    'Quinceañeras',
    'Birthday Parties',
    'Engagement Parties',
    'Anniversary Parties',
    'Private Dinners',
    'Family Celebrations',
    'Themed Parties',
  ],
  stats: [
    { value: '1000+', label: 'Events Hosted' },
    { value: '30+', label: 'Years of Experience' },
    { value: '500', label: 'Guest Capacity' },
  ],
  rooms: {
    heading: 'Which Private Event Space Fits Your Party',
    intro:
      'Start with your guest count. Every space is in the same building, so larger parties can use more than one.',
    rows: [
      {
        ...roomFacts.concourse,
        use: 'Birthdays and engagement parties of 50 to 200, with a speakeasy look if you want it.',
      },
      {
        ...roomFacts.mezzanine,
        use: 'Sweet 16s, quinceañeras and family parties with dinner, a stage and dancing.',
      },
      {
        ...roomFacts.office,
        use: 'A birthday or anniversary dinner for a very small group.',
      },
    ],
  },
  info: [
    {
      heading: 'How many guests do you need for a private party?',
      body: 'Parties at 48 Wall Street usually start at 50 guests and go up to 500. The Concourse Vault Level seats 150 or holds 200 standing, and the Grand Mezzanine seats 350 or holds 500 standing. For a very small group, The Alexander Hamilton Office seats 4 to 8 for a private dinner.',
    },
    {
      heading: 'Can we host a Sweet 16 or quinceañera at 48 Wall Street?',
      body: 'Yes. The Grand Mezzanine has a double marble staircase for the entrance, plus room for dinner tables, a stage and a dance floor. The team can arrange a DJ, photo booths, themed decor and lighting in your colors.',
    },
    {
      heading: 'Can we bring our own DJ, band or decorator?',
      body: "Entertainment and decor come through the venue's exclusive partners, who can book DJs, bands, dancers and specialty acts. If you have a performer in mind, ask before you sign with them. Any approved outside performer must send a certificate of insurance at least three weeks before the party.",
    },
    {
      heading: 'Are sparklers, confetti or candles allowed?',
      body: 'Plan without sparklers, confetti cannons and glitter. They are prohibited in this landmark building unless the venue and the authorities approve them in writing. Table candles need to be enclosed in approved glass containers. If you want birthday cake candles, ask the events team before the day.',
    },
    {
      heading: 'How much does it cost to rent a private event space here?',
      body: 'There is no fixed rental rate. Each party is quoted from the date, day of the week, guest count, menu, entertainment and decor. Call 877.885.0705 or send an inquiry with your date and guest count for a quote.',
    },
    {
      heading: 'How early should we book a private party?',
      body: 'Ask as soon as you have a date, especially for a weekend in spring or fall. Weddings and Bar or Bat Mitzvahs reserve those weekends 12 to 18 months ahead. Shorter timelines can sometimes work.',
    },
  ],
  related: [
    {
      label: 'Bar and Bat Mitzvahs',
      href: '/events/bar-bat-mitzvahs',
      text: 'The service and the party in one building, with kosher catering available.',
    },
    {
      label: 'Weddings',
      href: '/events/weddings',
      text: 'Ceremonies and receptions for 50 to 500 guests.',
    },
    {
      label: 'Private holiday dinners',
      href: '/events/holiday-events',
      text: 'Dates, prices and booking for dinners of 4 to 8 guests.',
    },
  ],
  primaryCta: {
    label: 'Ask About a Date',
    href: '/contact',
  },
  secondaryCta: {
    label: 'View Party Gallery',
    href: '/gallery?tab=bar',
  },
  services: [
    {
      title: 'Sweet 16s and Quinceañeras',
      subtitle: 'An Entrance, a Dance Floor and Room for Family',
      image: '/gallery/bar/bar-04.jpg',
      imageAlt:
        'Lit dance floor and DJ booth with pink uplighting and feather centerpieces',
      body: 'The double marble staircase gives the guest of honor a real entrance, and it makes a strong spot for photos with the family or the court.\n\nDinner tables, a DJ booth and a dance floor fit in the same room, with lounge seating for relatives who would rather sit and talk. For a quinceañera, tell the team the order of the entrance, the waltz and the toast so the floor plan and lighting follow it.\n\nThemes can go as far as you like. MME Worldwide keeps an inventory of props and furniture and can build custom signs, backdrops and photo walls.',
    },
    {
      title: 'Birthday, Anniversary and Engagement Parties',
      subtitle: 'A Cocktail Party in the Bank Vault',
      image: '/spaces/concourse-level/gallery-06.jpg',
      imageAlt:
        'Speakeasy set with a brick entrance, barrels and an oversized champagne bottle',
      body: "The Concourse Vault Level suits a standing party with a bar, food stations and music. It is the original bank vault level of the building, with 14-foot ceilings and 3,000 square feet of floor.\n\nIt can also be set as a 1920s speakeasy with a wooden bar, barrel tables, lounge seating and a black and white dance floor. That works well for a birthday where the theme does half the hosting.\n\nTardi's Catering plans the menu, from passed bites to a seated dinner, and provides the bartenders and waitstaff.",
    },
    {
      title: 'What the Team Takes Care Of',
      subtitle: 'One Plan From Walkthrough to Breakdown',
      image: '/gallery/bar/bar-12.jpg',
      imageAlt:
        'Gold accent chairs and buffet stations in the banking hall before a party',
      body: "The events team handles the floor plan, vendor schedule, setup and breakdown, with an event manager on site during the party.\n\nCatering, bar, AV, lighting, entertainment, flowers and rentals are arranged through the venue's partners. Coat check attendants are available, and an elevator connects the main hall and the Concourse Level for guests who prefer not to use the stairs.\n\nFinal guest counts and menus are due two weeks before the party. Start with a tour in person or online, then send your date and guest count for a quote.",
    },
  ],
};

export const filmtvData: EventShowcaseProps = {
  brochure: generalBrochure,
  title: 'Film Location & Production Venue in New York City',
  subtitle: 'An Iconic Landmark Designed for the Screen',
  servicesVariant: 'sections',
  description:
    "Few locations in New York City offer the architectural grandeur, authenticity, and cinematic presence of 48 Wall Street. Originally constructed in 1927 as the Bank of New York & Trust Company, this nationally recognized landmark provides filmmakers with an extraordinary backdrop that embodies the timeless elegance and financial legacy of Lower Manhattan.\n\nFrom its soaring 30-foot ceilings, magnificent marble columns, and grand ceremonial staircase to its Palladian windows, original crystal chandeliers, and Beaux-Arts architecture, every space within the building offers a visually compelling setting that captures the unmistakable character of New York City. Whether producing a feature film, television series, streaming production, commercial, fashion campaign, music video, documentary, or editorial photo shoot, 48 Wall Street delivers a cinematic environment rarely found in today's production landscape.\n\nBeyond the location itself, our experienced production team understands the unique demands of the entertainment industry. We provide comprehensive support for on-location filming, production offices, cast and crew holding areas, wardrobe and hair & makeup rooms, green rooms, equipment staging, catering, security, and production logistics. Our team works seamlessly with location managers, producers, and production coordinators to ensure efficient scheduling, discreet operations, and a smooth filming experience.\n\nIn addition to on-location productions, 48 Wall Street is an exceptional destination for film premieres, private screenings, wrap parties, press events, media receptions, cast celebrations, and entertainment industry gatherings. With award-winning hospitality, full-service production capabilities, and one of New York City's most distinguished historic interiors, 48 Wall Street offers filmmakers and storytellers a setting where every frame is elevated by timeless architecture and every production is supported with world-class service.",
  images: [
    {
      src: '/gallery/film/film-01.jpg',
      alt: 'Red carpet premiere',
    },
    {
      src: '/gallery/film/film-02.jpg',
      alt: 'Film screening event',
    },
    {
      src: '/gallery/film/film-03.jpg',
      alt: 'Entertainment industry party',
    },
    {
      src: '/gallery/film/film-04.jpg',
      alt: 'Movie theater premiere',
    },
    {
      src: '/gallery/film/film-05.jpg',
      alt: 'VIP after party',
    },
    {
      src: '/gallery/film/film-06.jpg',
      alt: 'Production wrap party',
    },
  ],
  tags: [
    'Film Location Rentals',
    'TV Production',
    'Holding Space',
    'Wrap Parties',
    'Premieres',
    'Screening Events',
    'Commercial Shoots',
    'Photo Shoots',
  ],
  stats: [
    { value: '1000+', label: 'Events Hosted' },
    { value: '30+', label: 'Years of Experience' },
    { value: '9000', label: 'Sq Ft on Main Level' },
  ],
  info: [
    {
      heading: 'What kinds of productions has 48 Wall Street been used for?',
      body: 'The venue has been used for film and television productions, commercial shoots, photo shoots, and music video productions. The 1920s banking hall architecture is particularly sought after for period pieces, financial industry settings, prestige drama sequences, and any production that needs a location that reads as authentically New York.',
    },
    {
      heading: 'Is there space for holding, wardrobe, and hair and makeup?',
      body: 'Yes. The Concourse Level provides a large separate space below the main hall that works well for production base camp operations including wardrobe, hair and makeup stations, talent holding, and catering. This keeps the filming area clean and organized while giving your crew everything they need in a central location.',
    },
    {
      heading: 'Can 48 Wall Street be used for wrap parties and premieres?',
      body: 'The venue works beautifully for industry events. The grand staircase, high ceilings, and dramatic architecture create the right atmosphere for a premiere or a wrap celebration. We handle catering, lighting, and event production so the crew gets a proper send-off in a space that matches the scale of what they produced.',
    },
    {
      heading:
        'How do I inquire about using the venue for a film or photo shoot?',
      body: 'Contact our events team with your project details including dates, duration, crew size, and what the space will be used for. We will put together a proposal based on your production needs and timeline.',
    },
  ],
  primaryCta: {
    label: 'Schedule a Tour',
    href: '/contact',
  },
  secondaryCta: {
    label: 'View Gallery',
    href: '/gallery',
  },
  services: [
    {
      title: 'On-Location Film & Television Production',
      subtitle: 'A Landmark Location That Delivers Unmatched Production Value',
      body: "48 Wall Street offers filmmakers, studios, and production companies an extraordinary opportunity to capture the timeless character of New York City within one of its most iconic historic landmarks. The magnificent 9,000-square-foot Banking Hall provides an authentic architectural setting that eliminates the need for costly scenic construction while delivering exceptional production value on screen.\n\nFeaturing 30-foot coffered ceilings, grand marble columns, a monumental ceremonial staircase, Palladian windows, original crystal chandeliers, and meticulously preserved Beaux-Arts architecture, the venue offers a cinematic backdrop rarely found in Lower Manhattan. Every angle of the space has been designed by history, providing directors, cinematographers, and production designers with visually striking environments that elevate feature films, television series, streaming productions, commercials, fashion campaigns, music videos, and editorial photography.\n\nUnderstanding the fast-paced demands of the entertainment industry, our experienced production team works closely with location managers, producers, assistant directors, and studio executives to coordinate every aspect of your production. From location access, load-in logistics, production offices, cast and crew holding areas, wardrobe and hair & makeup rooms to catering, security, parking coordination, and technical support, every detail is professionally managed to maximize efficiency and minimize downtime.\n\nAt 48 Wall Street, we provide more than an exceptional filming location, we deliver a full-service production environment where world-class hospitality, operational expertise, and one of New York City's most recognizable historic interiors come together to support productions of every scale with discretion, flexibility, and uncompromising excellence.",
    },
    {
      title: 'Holding Areas & Full-Service Production Support',
      subtitle:
        'A Seamless Production Environment Designed for the Entertainment Industry',
      body: "Successful productions require more than an exceptional filming location, they require a well-organized operational environment that supports every department from call time through wrap. At 48 Wall Street, our dedicated Concourse Level serves as a private, climate-controlled production support area, allowing cast, crew, and production teams to operate efficiently while keeping the primary filming location uninterrupted.\n\nThe flexible space can be configured to accommodate talent holding, green rooms, wardrobe, hair and makeup, production offices, craft services, crew catering, equipment staging, client hospitality, and department workspaces, all within the same secure facility. Housing every aspect of the production under one roof minimizes transportation logistics, streamlines communication, and maximizes valuable production time.\n\nSupported by our experienced venue operations team, 48 Wall Street provides comprehensive logistical coordination, including load-in and load-out management, production scheduling, security, power distribution, internet connectivity, catering, and on-site technical support. Every detail is thoughtfully managed to ensure your production remains efficient, organized, and on schedule.\n\nWhether supporting a feature film, television series, commercial campaign, fashion production, or streaming content, 48 Wall Street delivers a turnkey production environment where historic architecture, modern infrastructure, and world-class operational support come together to meet the demands of today's entertainment industry.",
    },
    {
      title: 'Wrap Parties, Film Premieres & Entertainment Industry Events',
      subtitle:
        'Celebrate the Success of Every Production in an Iconic New York Landmark',
      body: 'Every successful production deserves an unforgettable finale. Whether celebrating the completion of a feature film, premiering a highly anticipated project, or hosting an exclusive industry reception, 48 Wall Street provides an extraordinary setting where the entertainment community comes together in timeless style.\n\nThe historic Grand Banking Hall, with its soaring 30-foot ceilings, magnificent marble architecture, grand staircase, and sparkling crystal chandeliers, creates a sophisticated backdrop for wrap parties, red-carpet premieres, cast and crew celebrations, studio receptions, press junkets, media events, and private industry gatherings. The venue offers an atmosphere of prestige and elegance that reflects the creativity and dedication behind every production.\n\nOur experienced hospitality and production professionals manage every aspect of the event, including luxury catering, premium bar service, red carpet arrivals, step-and-repeat installations, custom branding, theatrical lighting, audiovisual production, live entertainment, screening support, staging, decor, security, and guest logistics. From intimate executive receptions to large-scale industry celebrations, every detail is meticulously orchestrated to deliver a seamless and memorable experience.\n\nFrom the final scene to the standing ovation, 48 Wall Street provides an exceptional destination where the film and entertainment industry celebrates its most memorable moments.',
    },
  ],
};

export const brochurePages = Array.from({ length: 38 }, (_, i) => ({
  id: i + 1,
  image: `/brochures/general/page-${String(i + 1).padStart(2, '0')}.jpg`,
}));

export const menuPages = [
  { id: 1, image: '/menu/page-02.jpg' },
  { id: 2, image: '/menu/page-03.jpg' },
  { id: 3, image: '/menu/page-04.jpg' },
  { id: 4, image: '/menu/page-05.jpg' },
  { id: 5, image: '/menu/page-06.jpg' },
  { id: 6, image: '/menu/page-07.jpg' },
  { id: 7, image: '/menu/page-08.jpg' },
  { id: 8, image: '/menu/page-09.jpg' },
  { id: 9, image: '/menu/page-10.jpg' },
  { id: 10, image: '/menu/page-11.jpg' },
  { id: 11, image: '/menu/page-12.jpg' },
  { id: 12, image: '/menu/page-13.jpg' },
  { id: 13, image: '/menu/page-14.jpg' },
  { id: 14, image: '/menu/page-15.jpg' },
  { id: 15, image: '/menu/page-16.jpg' },
  { id: 16, image: '/menu/page-17.jpg' },
  { id: 17, image: '/menu/page-18.jpg' },
  { id: 18, image: '/menu/page-19.jpg' },
  { id: 19, image: '/menu/page-20.jpg' },
  { id: 20, image: '/menu/page-21.jpg' },
  { id: 21, image: '/menu/page-22.jpg' },
  { id: 22, image: '/menu/page-23.jpg' },
  { id: 23, image: '/menu/page-24.jpg' },
  { id: 24, image: '/menu/page-25.jpg' },
  { id: 25, image: '/menu/page-26.jpg' },
  { id: 26, image: '/menu/page-27.jpg' },
  { id: 27, image: '/menu/page-28.jpg' },
  { id: 28, image: '/menu/page-29.jpg' },
  { id: 29, image: '/menu/page-30.jpg' },
  { id: 30, image: '/menu/page-31.jpg' },
];

export const items = [
  {
    images: [
      '/events/featured/cornell/4.jpg',
      '/events/featured/cornell/2.jpg',
      '/events/featured/cornell/3.jpg',
    ],
    title: 'Cornell Alumni Conference',
    category: 'Conferences',
    location: 'Cornell',
    tagline: 'Where Great Minds Reunite in Timeless Surroundings',
  },
  {
    images: [
      '/events/featured/mc/1.jpg',
      '/events/featured/mc/2.jpg',
      '/events/featured/mc/3.jpg',
    ],
    title: 'Market Movers Investor Summit',
    category: 'Corporate',
    location: 'Money Channel',
    tagline: "Where Wall Street's Legacy Inspires Extraordinary Events",
  },
  {
    images: [
      '/gallery/fashion/fashion-03.jpg',
      '/gallery/fashion/fashion-20.jpg',
      '/gallery/fashion/fashion-08.jpg',
    ],
    title: 'Runway Fashion Show',
    category: 'Fashion Shows',
    location: 'New York Fashion Week',
    tagline: 'Where Bold Vision Meets an Iconic Runway',
  },

  {
    images: ['/events/featured/ymca/1.jpg', '/events/featured/ymca/2.jpg'],
    title: 'YMCA Charity Benefit Gala',
    category: 'Non-Profit',
    location: 'YMCA',
    tagline: 'Celebrating Impact in Historic Elegance',
  },
  {
    images: [
      '/events/featured/wedding/gallery-01.jpg',
      '/events/featured/wedding/gallery-02.jpg',
      '/events/featured/wedding/gallery-03.jpg',
    ],
    title: 'Wedding Ceremony',
    category: 'Wedding',
    tagline: 'Where Forever Begins in Historic Splendor',
  },
];

export const eventProductionData = {
  title: 'Luxury Event Production at 48 Wall Street',
  subtitle:
    "From intimate executive gatherings to spectacular galas and large-scale corporate productions, 48 Wall Street delivers a seamless fusion of timeless architecture, innovative event technology, and impeccable white-glove service. Our full-service production team transforms historic spaces into extraordinary experiences. We offer bespoke event design, state-of-the-art audiovisual solutions, luxury furnishings, and flawless execution all under one iconic roof in the heart of New York City's Financial District.",
  heroImage: '/home/videos/ep.mp4',
  leadTitle: 'Everything Your Event Needs, Under One Roof',
  leadDescription:
    "From intimate executive gatherings to spectacular galas and large scale corporate productions, 48 Wall Street seamlessly blends timeless architecture, innovative event technology, and impeccable white glove service. Our full service production partner transforms this historic landmark into extraordinary experiences with bespoke event design, state of the art audiovisual solutions, luxury furnishings, and flawless execution all under one iconic roof in the heart of New York City's Financial District.",
  leadDescription2:
    "Unlike many venues that require outside production companies, 48 Wall Street offers a fully integrated, turn key solution through our exclusive production partner, MME Worldwide. With unmatched knowledge of the building's infrastructure, acoustics, and event capabilities, the team delivers seamless AV, staging, lighting, custom fabrication, décor, and entertainment all managed by one experienced team from planning through execution for a flawless guest experience.",
  sections: [
    {
      id: 'design',
      title: 'Design & Decor',
      description:
        "Our award-winning in-house design team transforms historic spaces into unforgettable experiences. Inspired by the timeless elegance of 48 Wall Street, our designers create bespoke environments that complement the venue's iconic architecture while reflecting each client's unique vision and brand.<br><br>From exquisite floral installations and luxury furnishings to immersive décor, scenic fabrication, and branded environments, every detail is thoughtfully curated to elevate executive conferences, luxury weddings, galas, fashion shows, and brand activations.<br><br>Backed by our in-house production studio and one of the region's largest private inventories of premium décor, furnishings, props, and custom scenic elements, MME Worldwide delivers exceptional creative flexibility, bespoke fabrication, and flawless execution. The result is an immersive event experience where inspired design, historic grandeur, and impeccable craftsmanship come together to create celebrations as iconic as the venue itself.",
      images: [
        '/services/production/design/gallery-01.jpg',
        '/services/production/design/gallery-02.jpg',
        '/services/production/design/gallery-03.jpg',
        '/services/production/design/gallery-04.jpg',
        '/services/production/design/gallery-05.jpg',
      ],
      imageAlts: [
        'Custom event design and decor in the Grand Mezzanine at 48 Wall Street, NYC',
        'Luxury floral installation and tablescape at 48 Wall Street, Financial District',
        'Branded scenic environment designed for an event at 48 Wall Street',
        'Lounge furniture and decor styling at 48 Wall Street, Lower Manhattan',
        'Immersive event decor in the historic Banking Hall at 48 Wall Street',
      ],
    },
    {
      id: 'audio-visual',
      title: 'Audio Visual',
      description:
        'Our team of experienced audiovisual engineers delivers sophisticated production solutions designed to elevate every presentation, conference, and executive gathering. From immersive keynote experiences to seamless panel discussions and hybrid broadcasts, we curate tailored AV solutions that align with your vision, objectives, and investment. Utilizing state-of-the-art technology and meticulous execution, we manage every element with precision, ensuring flawless delivery, crystal-clear communication, and an unforgettable guest experience.',
      images: [
        '/services/production/av/gallery-01.jpg',
        '/services/production/av/gallery-02.jpg',
        '/services/production/av/gallery-03.jpg',
        '/services/production/av/gallery-04.jpg',
        '/services/production/av/gallery-05.webp',
      ],
      imageAlts: [
        'Audio visual production and LED screen setup at 48 Wall Street, NYC',
        'Conference AV and presentation technology at 48 Wall Street, Financial District',
        'Sound system and stage engineering at 48 Wall Street, Lower Manhattan',
        'Projection and video display in the Banking Hall at 48 Wall Street',
        'Live event AV control and technical direction at 48 Wall Street, NYC',
      ],
    },
    {
      id: 'lighting',
      title: 'Lighting',
      description:
        'Lighting is the defining element of every extraordinary event, transforming historic architecture into an unforgettable experience.  Award-winning lighting designers craft bespoke environments that enhance the timeless elegance of 48 Wall Street, accentuating its soaring ceilings, marble finishes, and iconic architectural details. From refined ambient illumination to breathtaking, immersive productions, every lighting design is thoughtfully curated to complement your vision and create an atmosphere of sophistication, drama, and lasting impression. Our state-of-the-art technology and expert production team ensure every moment is flawlessly illuminated, leaving your guests captivated from arrival to the final farewell.',
      images: [
        '/services/production/light/gallery-01.jpg',
        '/services/production/light/gallery-02.jpg',
        '/services/production/light/gallery-03.jpg',
        '/services/production/light/gallery-04.jpg',
        '/services/production/light/gallery-05.jpg',
      ],
      imageAlts: [
        'Architectural event lighting in the Grand Mezzanine at 48 Wall Street, NYC',
        'Uplighting and color wash on historic columns at 48 Wall Street',
        'Custom gobo and logo projection at 48 Wall Street, Financial District',
        'Stage and scenic lighting design at 48 Wall Street, Lower Manhattan',
        'Dramatic event lighting beneath 30-foot ceilings at 48 Wall Street',
      ],
    },
    {
      id: 'staging',
      title: 'Staging',
      description:
        "Every remarkable event begins with a commanding stage. We design and fabricate bespoke staging solutions that become the centerpiece of unforgettable experiences. From elegant presentation platforms and executive conference stages to dramatic fashion runways, custom-built environments, and immersive performance spaces, our production specialists bring your vision to life with exceptional craftsmanship and precision. Every stage is thoughtfully engineered to complement the grandeur of 48 Wall Street's historic architecture while delivering flawless sightlines, seamless functionality, and striking visual impact. Whether hosting a global product launch, luxury gala, fashion show, or keynote presentation, our staging solutions create an extraordinary platform where every moment takes center stage.",
      images: [
        '/services/production/staging/gallery-01.jpg',
        '/services/production/staging/gallery-02.jpg',
        '/services/production/staging/gallery-03.jpg',
        '/services/production/staging/gallery-04.jpg',
        '/services/production/staging/gallery-05.jpg',
      ],
      imageAlts: [
        'Custom stage build for a corporate presentation at 48 Wall Street, NYC',
        'Fashion show runway staging at 48 Wall Street, Financial District',
        'Branded stage set and backdrop at 48 Wall Street, Lower Manhattan',
        'Presentation platform and lectern staging at 48 Wall Street, NYC',
        'LED integrated staging in the Banking Hall at 48 Wall Street',
      ],
    },
    {
      id: 'custom-fabrication',
      title: 'Custom Fabrication',
      description:
        "At 48 Wall Street, custom fabrication and premium printing services allow every event to become a fully branded, immersive experience. Supported by MME Worldwide’s in-house creative team and design shop, we transform ideas into extraordinary environments through custom-built scenic elements, branded installations, large-format graphics, signage, step-and-repeats, dimensional displays, and bespoke décor features. From executive meetings and product launches to luxury galas, fashion presentations, and private celebrations, every detail is thoughtfully designed, expertly produced, and flawlessly installed to complement the venue's historic grandeur while bringing your brand or vision to life with sophistication and impact.",
      images: [
        '/services/production/cf/gallery-01.jpg',
        '/services/production/cf/gallery-02.jpg',
        '/services/production/cf/gallery-04.jpeg',
        '/services/production/cf/gallery-03.jpg',
      ],
      imageAlts: [
        'Custom fabricated scenic element for a branded event at 48 Wall Street, NYC',
        'Large-format printed graphics and signage at 48 Wall Street, Financial District',
        'Branded step and repeat backdrop at 48 Wall Street, Lower Manhattan',
        'Custom built installation and dimensional display at 48 Wall Street',
      ],
    },
    {
      id: 'entertainment',
      title: 'Entertainment',
      description:
        "Extraordinary entertainment transforms an event into an unforgettable experience. As the Exclusive Venue Partner, MME Worldwide curates world-class entertainment tailored to your occasion's style and sophistication. From elegant solo musicians, jazz ensembles, string quartets, contemporary bands, and high-energy dance orchestras to internationally acclaimed DJs and immersive themed performers, every act is carefully selected to captivate your guests.<br><br>Our entertainment specialists produce bespoke performances featuring cultural artists, aerialists, cirque performers, Broadway-caliber talent, strolling entertainers, interactive characters, and custom-themed experiences that seamlessly complement your event's vision. Whether hosting an intimate executive reception, a luxury wedding, a fashion gala, or a large-scale corporate celebration, we create performances that elevate every moment.<br><br>For clients seeking an exceptional statement, MME Worldwide also manages celebrity talent, keynote speakers, headline performers, and exclusive artist bookings. From contract negotiations and technical riders to backstage logistics and show production, our experienced team oversees every detail with discretion, precision, and white-glove service, delivering a seamless entertainment experience worthy of one of New York City's most iconic historic venues.",
      images: [
        '/services/production/entertainment/gallery-01.jpg',
        '/services/production/entertainment/gallery-02.png',
        '/services/production/entertainment/gallery-03.webp',
      ],
      imageAlts: [
        'Live band performance at an event in 48 Wall Street, Financial District NYC',
        'Specialty performer entertaining guests at 48 Wall Street, Lower Manhattan',
        'DJ and dance floor entertainment at 48 Wall Street, historic NYC venue',
      ],
    },
  ],
  ctaTitle: 'Ready to plan the event',
  ctaDescription:
    'Allow our expert event team to transform your vision into an extraordinary experience, from inspired design and seamless production to the unforgettable moments your guests will remember long after the event ends.',
};

export const eventCateringData = {
  title: 'Event Catering at 48 Wall Street',
  subtitle: 'Elevated Dining. Exceptional Hospitality.',
  leadTitle: 'Culinary Experiences',
  leadSubtitle: 'Elevated Dining. Exceptional Hospitality.',
  heroImage: '/home/videos/ec.mp4',
  justifyLead: true,
  leadDescription:
    "At 48 Wall Street, every menu is thoughtfully crafted to complement the sophistication of your event. In partnership with one of New York City's premier hospitality teams, we deliver refined culinary experiences as memorable as the venue itself.",
  leadDescription2:
    'From elegant plated dinners and elevated cocktail receptions to chef-curated tasting menus, immersive international food stations, executive breakfasts, and lavish gala banquets, every offering is customized to reflect your vision, brand, and guest experience. Using the finest seasonal ingredients and impeccable presentation, our culinary team creates dining experiences that seamlessly blend creativity, luxury, and exceptional service.',
  leadDescription3:
    'With more than three decades of experience serving distinguished corporate clients, nonprofit organizations, fashion houses, financial institutions, and luxury weddings throughout Lower Manhattan, our hospitality professionals understand that flawless execution extends far beyond the cuisine. Every course is carefully timed, every table meticulously presented, and every guest served with the highest level of professionalism.',
  leadDescription4:
    'At 48 Wall Street, dining is more than a meal. It is an unforgettable experience designed to leave a lasting impression.',
  ctaTitle: "Let's Craft Something Extraordinary",
  ctaDescription:
    'At 48 Wall Street, we believe every event should be as distinctive as the people who host it. Our award-winning team combines exceptional hospitality, bespoke culinary experiences, immersive production, and timeless elegance to create celebrations that leave a lasting impression.',
  ctaButtonLabel: 'Schedule a private consultation',
  sections: [
    {
      id: 'breakfast',
      title: 'Breakfast',
      subtitle: 'Elevate the Morning Experience',
      description:
        "Begin the day with a thoughtfully curated breakfast designed to inspire productivity, connection, and conversation. At 48 Wall Street, our culinary team transforms the traditional morning meal into an elevated dining experience, featuring artisanal pastries, seasonal fruits, chef-inspired breakfast specialties, gourmet coffee selections, fresh-pressed juices, and elegant hot breakfast presentations.\n\nWhether hosting an executive board meeting, investor summit, leadership conference, or company-wide gathering, our customized breakfast menus are crafted with the finest ingredients and impeccable presentation, ensuring every guest begins the day with exceptional hospitality in one of New York City's most iconic historic venues.",
      images: [
        '/services/catering/breakfast/breakfast-01.jpg',
        '/services/catering/breakfast/breakfast-02.jpg',
        '/services/catering/breakfast/breakfast-03.jpg',
        '/services/catering/breakfast/breakfast-04.jpg',
      ],
      imageAlts: [
        'Elegant breakfast presentation',
        'Artisanal breakfast pastries',
        'Gourmet breakfast display',
        'Executive breakfast spread',
      ],
    },
    {
      id: 'lunch',
      title: 'Lunch',
      subtitle: 'Elevate the Midday Experience',
      description:
        'Transform your luncheon into a memorable culinary occasion where exceptional cuisine meets impeccable hospitality. At 48 Wall Street, our chefs create seasonally inspired lunch menus that balance sophistication with flavor, featuring beautifully presented plated meals, executive buffets, interactive chef stations, globally inspired cuisine, and fresh market selections.\n\nWhether entertaining clients or hosting executive meetings, corporate conferences, nonprofit galas, or full-day summits, we thoughtfully tailor every lunch experience to your event. Paired with refined service and the timeless elegance of our historic venue, each menu is designed to energize your guests, encourage meaningful connections, and leave a lasting impression long after the final course.',
      images: [
        '/services/catering/lunch/lunch-01.jpg',
        '/services/catering/lunch/lunch-02.jpg',
        '/services/catering/lunch/lunch-03.jpg',
      ],
      imageAlts: [
        'Elevated plated lunch',
        'Executive lunch buffet',
        'Seasonal lunch presentation',
      ],
    },
    {
      id: 'cocktail-reception',
      title: 'Cocktail Reception ',
      subtitle: 'Elevate the Cocktail Experience',
      description:
        "Celebrate in timeless style with a cocktail reception that blends exceptional cuisine, handcrafted cocktails, and refined hospitality. At 48 Wall Street, our culinary and beverage teams curate sophisticated receptions featuring artfully passed hors d'oeuvres, elegant chef-attended stations, premium charcuterie and seafood displays, seasonal small plates, and expertly crafted signature cocktails.\n\nWhether hosting a corporate reception, product launch, networking event, fashion show, gala, or wedding celebration, every cocktail experience is thoughtfully tailored to reflect your vision and impress your guests. Set against the iconic marble architecture and historic grandeur of 48 Wall Street, our white-glove service, premium bar program, and impeccable presentation create an atmosphere of effortless luxury, where every toast becomes part of an unforgettable evening.",
      images: [
        '/services/catering/cocktail-reception/cocktail-01.jpg',
        '/services/catering/cocktail-reception/cocktail-02.jpg',
        '/services/catering/cocktail-reception/cocktail-03.jpg',
        '/services/catering/cocktail-reception/cocktail-04.jpg',
      ],
      imageAlts: [
        'Cocktail reception at 48 Wall Street',
        'Elegant cocktail hour setup',
        'Guests enjoying a cocktail reception',
        'Signature cocktails and hors d’oeuvres',
      ],
    },
    {
      id: 'seated-dinner',
      title: 'Seated Dinners',
      subtitle: 'An Elevated Fine Dining Experience',
      description:
        "Celebrate life's most memorable occasions with an elegant seated dining experience crafted to impress. At 48 Wall Street, every course is thoughtfully prepared using the finest seasonal ingredients and presented with impeccable attention to detail. From intimate executive dinners and black-tie galas to luxury weddings and charitable celebrations, our culinary team creates bespoke multi-course menus paired with exceptional wines and white-glove service. Surrounded by the timeless grandeur of our historic venue, every dinner becomes an unforgettable expression of sophistication and hospitality.",
      images: [
        '/services/catering/seated-dinner/dinner-01.jpg',
        '/services/catering/seated-dinner/dinner-02.jpg',
        '/services/catering/seated-dinner/dinner-03.jpg',
        '/services/catering/seated-dinner/dinner-04.jpg',
        '/services/catering/seated-dinner/dinner-05.jpg',
        '/services/catering/seated-dinner/dinner-06.jpg',
      ],
      imageAlts: [
        'Elegant seated dinner service',
        'Fine dining table setting',
        'Multi-course plated dinner',
        'Black-tie gala dinner',
        'Luxury wedding dinner',
        'Seated dinner at 48 Wall Street',
      ],
    },
    {
      id: 'curated-dining-stations',
      title: 'Curated Dining Stations',
      subtitle: 'Interactive Culinary Experiences',
      description:
        'Redefine traditional dining with a collection of beautifully designed chef-attended culinary stations that encourage guests to explore, engage, and indulge. From premium carving stations and fresh seafood displays to handcrafted pasta, global cuisine, artisan charcuterie, and decadent dessert presentations, each station is thoughtfully curated to deliver an immersive dining experience.\n\nPerfect for corporate receptions, luxury galas, weddings, and social celebrations, our interactive culinary experiences combine exceptional cuisine with elegant presentation, creating a vibrant atmosphere that inspires conversation and unforgettable moments.',
      images: [
        '/services/catering/curated-dining-stations/station-01.jpg',
        '/services/catering/curated-dining-stations/station-02.jpg',
        '/services/catering/curated-dining-stations/station-03.jpg',
        '/services/catering/curated-dining-stations/station-04.jpg',
        '/services/catering/curated-dining-stations/station-05.jpg',
      ],
      imageAlts: [
        'Curated dining station',
        'Chef-attended culinary station',
        'Interactive food station display',
        'Artisan station presentation',
        'Curated tasting station',
      ],
    },
  ],
  gallery: {
    title: 'Catering Gallery',
    subtitle:
      'A glimpse of the culinary experiences and celebrations we’ve crafted at 48 Wall Street.',
    images: [
      {
        src: '/services/catering/gallery/MOAF-0140.jpg',
        alt: 'Catering at 48 Wall Street',
        orientation: 'landscape',
      },
      {
        src: '/services/catering/gallery/MOAF-0144.jpg',
        alt: 'Event dining at 48 Wall Street',
        orientation: 'landscape',
      },
      {
        src: '/services/catering/gallery/JSV_3775.jpg',
        alt: 'Elegant catering setup',
        orientation: 'landscape',
      },
      {
        src: '/services/catering/gallery/IMG_0556.jpeg',
        alt: 'Catering presentation',
        orientation: 'landscape',
      },
      {
        src: '/services/catering/gallery/IMG_0665.jpeg',
        alt: 'Culinary display',
        orientation: 'landscape',
      },
      {
        src: '/services/catering/gallery/IMG_0667.jpeg',
        alt: 'Gourmet food display',
        orientation: 'landscape',
      },
      {
        src: '/services/catering/gallery/IMG_2458.jpeg',
        alt: 'Plated dish',
        orientation: 'portrait',
      },
      {
        src: '/services/catering/gallery/IMG_2459.jpeg',
        alt: 'Signature course',
        orientation: 'portrait',
      },
      {
        src: '/services/catering/gallery/IMG_2460.jpeg',
        alt: 'Chef-crafted plate',
        orientation: 'portrait',
      },
      {
        src: '/services/catering/gallery/IMG_2462.jpeg',
        alt: 'Culinary creation',
        orientation: 'landscape',
      },
      {
        src: '/services/catering/gallery/IMG_4522.jpeg',
        alt: 'Fine dining detail',
        orientation: 'portrait',
      },
      {
        src: '/services/catering/gallery/IMG_4527.jpeg',
        alt: 'Elevated dining detail',
        orientation: 'portrait',
      },
      {
        src: '/services/catering/gallery/IMG_7078.jpeg',
        alt: 'Catering course',
        orientation: 'portrait',
      },
      {
        src: '/services/catering/gallery/IMG_7082.jpeg',
        alt: 'Plated presentation',
        orientation: 'portrait',
      },
      {
        src: '/services/catering/gallery/IMG_7087.jpeg',
        alt: 'Gourmet plating',
        orientation: 'portrait',
      },
      {
        src: '/services/catering/gallery/IMG_7094.jpeg',
        alt: 'Reception spread',
        orientation: 'landscape',
      },
      {
        src: '/services/catering/gallery/IMG_7265.jpeg',
        alt: 'Dining experience',
        orientation: 'portrait',
      },
      {
        src: '/services/catering/gallery/IMG_7266.jpeg',
        alt: 'Culinary artistry',
        orientation: 'portrait',
      },
      {
        src: '/services/catering/gallery/IMG_7267.jpeg',
        alt: 'Event catering',
        orientation: 'landscape',
      },
      {
        src: '/services/catering/gallery/IMG_7268.jpeg',
        alt: 'Catering service',
        orientation: 'landscape',
      },
      {
        src: '/services/catering/gallery/IMG_7438.jpeg',
        alt: 'Refined dining moment',
        orientation: 'portrait',
      },
    ] as const,
  },
};

export const eventRentalsData = {
  title: 'Event Rentals & Decor in Lower Manhattan',
  subtitle: 'Transforming a Historic Downtown Venue',
  leadTitle: 'Premium Event Rentals',
  heroImage: '/home/videos/er.mp4',
  leadDescription:
    'MME Worldwide is an industry leader for exclusive furniture and prop rentals, bringing over three decades of expertise to our historic downtown venue. They possess an inventory of unique props that can transform 48 Wall Street into anything from a winter wonderland to a tropical escape. Whether you envision a vibrant, modern setting or a sleek, elegant atmosphere, we understand how to complement the architecture of this unique event space. The space is as vast as our imagination, allowing us to outfit your corporate or private event on Wall Street with luxurious furniture and design elements that set the perfect stage.',
  sections: [
    {
      id: 'decor-rentals',
      title: 'Decor Rentals',
      description:
        'When it comes to transforming the space at 48 Wall Street, our team knows how to deliver a breathtaking experience for your guests. With a variety of décor accents and life-like props, MMEink will help you customize the look for your event. MMEink maintains an elite line of scenic décor that allows us to take your event to the next level. Our exclusive inventory is composed of chic lounges and décor accents that offer a variety of exciting furnishings to choose from. With a complete line of luxury rentals our fashionable décor items make styling your next event stress-free.',
      images: [
        '/services/production/decor/gallery-01.jpg',
        '/services/production/decor/gallery-02.jpg',
        '/services/production/decor/gallery-03.jpg',
      ],
      imageAlts: [
        'Luxury lounge furniture rental at 48 Wall Street, Financial District NYC',
        'Scenic decor and prop rentals at 48 Wall Street, Lower Manhattan',
        'Custom themed decor styling at 48 Wall Street, historic NYC venue',
      ],
    },
    {
      id: 'staging-rentals',
      title: 'Staging Rentals',
      description:
        'We provide a variety of staging services essential for a professional conference space in NYC. Whether it is a basic platform for a keynote speaker, a runway for a fashion show, or an elaborate setup for a musical performance, our design team and in-house custom fabrication shop handcraft the perfect solution. We help you determine the perfect look, ensuring that the focal point of your event commands attention.',
      images: [
        '/services/production/staging/gallery-06.jpg',
        '/services/production/staging/gallery-07.jpg',
        '/services/production/staging/gallery-08.jpg',
      ],
      imageAlts: [
        'Modular stage platform rental at 48 Wall Street, Financial District NYC',
        'Runway staging rental for fashion events at 48 Wall Street',
        'Custom stage decking and risers at 48 Wall Street, Lower Manhattan',
        'Keynote presentation staging at 48 Wall Street, historic NYC venue',
        'Performance stage setup at 48 Wall Street, Wall Street event space',
      ],
    },
    {
      id: 'catering-rentals',
      title: 'Catering Rentals',
      description:
        '48 Wall Street accommodates all your service needs with a full line of catering rentals. We provide turnkey solutions for events, ranging from "back of the house" kitchen equipment like ovens and warmers to "front of the house" necessities. We ensure that your linens, tables, chairs, flatware, and stemware exude the style and elegance expected of a premier historic downtown venue, ensuring a seamless dining experience for your guests.',
      images: [
        '/services/catering/gallery-25.jpg',
        '/services/catering/gallery-26.jpg',
        '/services/catering/gallery-27.jpg',
        '/services/catering/gallery-28.jpg',
        '/services/catering/gallery-29.jpg',
      ],
      imageAlts: [
        'Catering rental china, flatware and stemware at 48 Wall Street, NYC',
        'Banquet table and linen rentals at 48 Wall Street, Financial District',
        'Bar and cocktail station rentals at 48 Wall Street, Lower Manhattan',
        'Catering service setup at 48 Wall Street, historic NYC event venue',
        'Dining furniture and place settings at 48 Wall Street, Wall Street NYC',
      ],
    },
  ],
};

export const services = [
  {
    title: 'Dedicated Event Experts',
    body: 'Our staff brings decades of hospitality and production expertise to your event, ensuring flawless execution. We assist at every stage, managing complex logistics and operations so you can enjoy a completely stress-free and successful occasion.',
  },
  {
    title: 'Production & AV',
    body: 'Bring your event to life with cutting-edge audio-visual technology, professional lighting, and seamless production management. Our technical experts ensure flawless execution, from sound systems and LED displays to live streaming and immersive stage design.',
  },
  {
    title: 'Culinary & Mixology',
    body: 'Delight your guests with exceptional cuisine and handcrafted cocktails tailored to your event theme. Our culinary partners create memorable dining experiences, from elegant plated dinners to interactive food stations and signature drink menus.',
  },
];

export const videoGallery = [
  {
    src: 'https://vimeo.com/686078385/829c7b3957',
    alt: '48 Wall Sizzle',
    categories: 'special',
  },
  {
    src: 'https://vimeo.com/589508161/6fb71525d0',
    alt: '48 Wall Walkthrough',
    categories: 'special',
  },
  {
    src: 'https://vimeo.com/192678532/c1ec68adce',
    alt: 'Concourse Walkthrough',
    categories: 'special',
  },
  {
    src: 'https://vimeo.com/684435438/aacf6a4c59',
    alt: 'Cena Negra 2021 - 48 Wall',
    categories: 'special',
  },
  {
    src: 'https://vimeo.com/769214822/ccfb31f657',
    alt: 'Cena Negra 2022 - 48 Wall',
    categories: 'special',
  },
  {
    src: 'https://vimeo.com/795045791/91e67fc4dd',
    alt: 'Mongo DB - NYC Holiday REEL',
    categories: 'corporate',
  },
  {
    src: 'https://vimeo.com/787648338/f4be058968',
    alt: 'OKX - REEL',
    categories: 'corporate',
  },
  {
    src: 'https://vimeo.com/768701775/e039743fe9',
    alt: 'Answer the Call',
    categories: 'corporate',
  },
  {
    src: 'https://vimeo.com/764235747/213ddeb0d7',
    alt: 'Botify',
    categories: 'corporate',
  },
  {
    src: 'https://vimeo.com/762753010/2d966a69ed',
    alt: 'PIMCO - REEL',
    categories: 'corporate',
  },
  {
    src: 'https://vimeo.com/798551991/eef8a509ec',
    alt: 'NYC Juniors',
    categories: 'special',
  },
  {
    src: 'https://vimeo.com/868805662/eb1d32f592',
    alt: 'Work-Bench',
    categories: 'corporate',
  },
  {
    src: 'https://vimeo.com/828408575/165c2f95fb',
    alt: 'Cornell',
    categories: 'corporate',
  },
  {
    src: 'https://vimeo.com/839172315/d7befe76de',
    alt: 'SANYFW at 48 Wall Street',
    categories: 'special',
  },
  {
    src: 'https://vimeo.com/844376960/19bc7adcb4',
    alt: 'Wedding Walk Through',
    categories: 'wedding',
  },
  {
    src: 'https://vimeo.com/844376623/042e93122f',
    alt: 'Holiday Event Walk Through',
    categories: 'special',
  },
  {
    src: 'https://vimeo.com/1100132573/dd6080d494',
    alt: 'FPM',
    categories: 'corporate',
  },
  {
    src: 'https://vimeo.com/905757796/a0c8c40141',
    alt: 'Wieden+Kennedy Holiday Event',
    categories: 'corporate',
  },
  {
    src: 'https://vimeo.com/1019542531/db334a1c87',
    alt: 'OpenText',
    categories: 'corporate',
  },
];

export const sampleHotspots: Hotspot[] = [
  {
    id: 'hotspot-1',
    position: new THREE.Vector3(5, 1.5, 3),
    title: 'Master Bedroom',
    description:
      'Spacious master bedroom with ensuite bathroom and walk-in closet. Features large windows with natural light and premium hardwood flooring.',
    category: 'room' as const,
  },
  {
    id: 'hotspot-2',
    position: new THREE.Vector3(-4, 1.5, 2),
    title: 'Gourmet Kitchen',
    description:
      'Modern kitchen with stainless steel appliances, granite countertops, and custom cabinetry. Open concept design perfect for entertaining.',
    category: 'room' as const,
  },
  {
    id: 'hotspot-3',
    position: new THREE.Vector3(0, 1.5, -5),
    title: 'Living Room',
    description:
      'Open and bright living room with vaulted ceilings and fireplace. Perfect for family gatherings and relaxation.',
    category: 'room' as const,
  },
  {
    id: 'hotspot-4',
    position: new THREE.Vector3(3, 1, 4),
    title: 'Smart Home System',
    description:
      'Integrated smart home technology including climate control, security system, and automated lighting throughout the property.',
    category: 'feature' as const,
  },
  {
    id: 'hotspot-5',
    position: new THREE.Vector3(-3, 1, 1),
    title: 'Premium Appliances',
    description:
      'High-end appliances including double oven, wine cooler, and professional-grade range. All Energy Star certified.',
    category: 'appliance' as const,
  },
  {
    id: 'hotspot-6',
    position: new THREE.Vector3(2, 1.5, -3),
    title: 'Home Office',
    description:
      'Dedicated home office space with built-in shelving and desk. Perfect for remote work with excellent natural lighting.',
    category: 'room' as const,
  },
];

export const exportFormats = [
  {
    id: 'json' as ExportFormat,
    name: 'JSON',
    description: 'Full floor plan data with all settings',
    recommended: true,
  },
  {
    id: 'svg' as ExportFormat,
    name: 'SVG',
    description: 'Vector format for designers (no header)',
  },
  {
    id: 'png' as ExportFormat,
    name: 'PNG',
    description: 'Presentation-ready image with header & signature line',
  },
  {
    id: 'pdf' as ExportFormat,
    name: 'PDF',
    description: 'Client-ready PDF with header & approval section',
  },
];

export const sampleViewPoints: ViewPoint[] = [
  {
    id: 'view-1',
    name: 'Living Room View',
    position: new THREE.Vector3(-7, 1.5, 0),
    target: new THREE.Vector3(0, 1.5, 0),
  },
];

export const LEGEND_ITEMS: LegendItemConfig[] = [
  {
    category: 'Seating',
    label: 'Seating',
    color: '#2BACE2',
  },
  {
    category: 'Black Highboys',
    label: 'BLACK HIGH BOYS WITH STOOLS',
    color: '#000000',
  },
  {
    category: '36" Round Tables',
    label: '36" ROUND TABLES',
    color: '#2BACE2',
  },
  {
    category: '54" Round Tables',
    label: '54" ROUND TABLES',
    color: '#2BACE2',
  },
  {
    category: '60" Round Tables',
    label: '60" ROUND TABLES',
    color: '#2BACE2',
  },
  {
    category: '72" Round Tables',
    label: '72" ROUND TABLES',
    color: '#2BACE2',
  },
  {
    category: 'Swag Table',
    label: 'SWAG TABLE',
    color: '#2E3192',
  },
  {
    category: 'Award Table',
    label: 'AWARD TABLE',
    color: '#F9ED32',
  },
  {
    category: 'Square Table',
    label: 'Square Table',
    color: '#1E88E5',
  },
  {
    category: 'Auction Tables',
    label: 'AUCTION TABLES',
    color: '#6BC5A8',
  },
  {
    category: 'Registration',
    label: 'REGISTRATION TABLE',
    color: '#662D91',
  },
  {
    category: 'Conference Table',
    label: 'Conference Table',
    color: '#26A69A',
  },
  {
    category: 'Exhibitor Table 6ft',
    label: 'Exhibitor Table 6ft',
    color: '#FFCA28',
  },
  {
    category: 'Exhibitor Table 8ft',
    label: 'Exhibitor Table 8ft',
    color: '#FFA726',
  },
  {
    category: 'Sponsor Table 6ft',
    label: 'Sponsor Table 6ft',
    color: '#FF7043',
  },
  {
    category: 'Sponsor Table 8ft',
    label: 'Sponsor Table 8ft',
    color: '#EC407A',
  },
  {
    category: 'Banquet Table 6ft',
    label: 'Banquet Table 6ft',
    color: '#AB47BC',
  },
  {
    category: 'Banquet Table 8ft',
    label: 'Banquet Table 8ft',
    color: '#7E57C2',
  },
  {
    category: '4 ft Table',
    label: '4 ft Table',
    color: '#66BB6A',
  },
  {
    category: '6 ft Table',
    label: '6 ft Table',
    color: '#9CCC65',
  },
  {
    category: '8 ft Table',
    label: '8 ft Table',
    color: '#D4E157',
  },
  {
    category: 'Staging-1',
    label: "8'X8' STAGE",
    color: '#00A651',
  },
  {
    category: 'Staging-2',
    label: "8'X16' STAGE",
    color: '#00A651',
  },
  {
    category: 'Staging-3',
    label: "8'X24' STAGE",
    color: '#00A651',
  },
  {
    category: 'Podium / Mic',
    label: 'PODIUM / MIC',
    color: '#F7941D',
  },
  {
    category: "6' Bar",
    label: "6' BAR",
    color: '#4B77BE',
  },
  {
    category: "12' Bar",
    label: "12' BAR",
    color: '#00A79D',
  },
  {
    category: "18' Bar",
    label: "18' BAR",
    color: '#9E1F63',
  },
  {
    category: "24' Bar",
    label: "24' BAR",
    color: '#E67E22',
  },
  {
    category: 'Coffee',
    label: 'COFFEE',
    color: '#355855',
  },
  {
    category: 'Red Carpet',
    label: 'RED CARPET',
    color: '#AF2025',
  },
  {
    category: 'Blue Carpet',
    label: 'BLUE CARPET',
    color: '#0000FF',
  },
  {
    category: 'asian station',
    label: 'ASIAN STATION',
    color: '#39B54A',
  },
  {
    category: 'latin station',
    label: 'LATIN STATION',
    color: '#603913',
  },
  {
    category: 'pasta station',
    label: 'PASTA STATION',
    color: '#92278F',
  },
  {
    category: 'kosher station',
    label: 'KOSHER STATION',
    color: '#FFEA00',
  },
];

const USED_COLORS = [
  '#2BACE2', // Tables/Seating
  '#2E3192', // Swag Table
  '#00A651', // Staging
  '#F7941D', // Podium/Mic
  '#F9ED32', // Award Table
  '#355855', // Coffee
  '#39B54A', // Food 1
  '#6BC5A8', // Auction Tables
  '#4B77BE', // 6' Bar
  '#00A79D', // 12' Bar
  '#9E1F63', // 18' Bar
  '#E67E22', // 24' Bar
  '#662D91', // Registration
  '#AF2025', // Red Carpet
  '#603913', // Food 2
  '#92278F', // Food 3
  '#000000', // Black Highboys
];

export const CUSTOM_TABLE_COLORS = [
  '#8B4789',
  '#E91E63',
  '#9C27B0',
  '#673AB7',
  '#3F51B5',
  '#00BCD4',
  '#009688',
  '#4CAF50',
  '#8BC34A',
  '#CDDC39',
  '#FFC107',
  '#FF9800',
  '#FF5722',
  '#795548',
  '#607D8B',
  '#E53935',
  '#D81B60',
  '#8E24AA',
  '#5E35B1',
  '#3949AB',
];

export const tools: { id: Tool; label: string; icon: React.ReactElement }[] = [
  // {
  //   id: 'select',
  //   label: 'Select',
  //   icon: (
  //     <svg
  //       className="h-5 w-5"
  //       fill="none"
  //       stroke="currentColor"
  //       viewBox="0 0 24 24"
  //     >
  //       <path
  //         strokeLinecap="round"
  //         strokeLinejoin="round"
  //         strokeWidth={2}
  //         d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"
  //       />
  //     </svg>
  //   ),
  // },
  // {
  //   id: 'wall',
  //   label: 'Wall',
  //   icon: (
  //     <svg
  //       xmlns="http://www.w3.org/2000/svg"
  //       width="24"
  //       height="24"
  //       viewBox="0 0 24 24"
  //       fill="none"
  //       stroke="currentColor"
  //       strokeWidth="2"
  //       strokeLinecap="round"
  //       strokeLinejoin="round"
  //     >
  //       <circle cx="19" cy="5" r="2" />
  //       <circle cx="5" cy="19" r="2" />
  //       <path d="M5 17A12 12 0 0 1 17 5" />
  //     </svg>
  //   ),
  // },
  // {
  //   id: 'door',
  //   label: 'Door',
  //   icon: (
  //     <svg
  //       xmlns="http://www.w3.org/2000/svg"
  //       width="24"
  //       height="24"
  //       viewBox="0 0 24 24"
  //       fill="none"
  //       stroke="currentColor"
  //       strokeWidth="2"
  //       strokeLinecap="round"
  //       strokeLinejoin="round"
  //     >
  //       <path d="M10 12h.01" />
  //       <path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14" />
  //       <path d="M2 20h20" />
  //     </svg>
  //   ),
  // },
  // {
  //   id: 'window',
  //   label: 'Window',
  //   icon: (
  //     <svg
  //       className="h-5 w-5"
  //       fill="none"
  //       stroke="currentColor"
  //       viewBox="0 0 24 24"
  //     >
  //       <path
  //         strokeLinecap="round"
  //         strokeLinejoin="round"
  //         strokeWidth={2}
  //         d="M4 5a1 1 0 011-1h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5z M12 5v14 M4 12h16"
  //       />
  //     </svg>
  //   ),
  // },

  {
    id: 'pan',
    label: 'Pan',
    icon: (
      <svg
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11"
        />
      </svg>
    ),
  },
  // {
  //   id: 'curve-wall',
  //   label: 'Curved Wall',
  //   icon: (
  //     <svg
  //       xmlns="http://www.w3.org/2000/svg"
  //       width="24"
  //       height="24"
  //       viewBox="0 0 24 24"
  //       fill="none"
  //       stroke="currentColor"
  //       strokeWidth="2"
  //       strokeLinecap="round"
  //       strokeLinejoin="round"
  //     >
  //       <path d="M7 3.5c5-2 7 2.5 3 4C1.5 10 2 15 5 16c5 2 9-10 14-7s.5 13.5-4 12c-5-2.5.5-11 6-2" />
  //     </svg>
  //   ),
  // },
];

export const sidebarSocialLinks = [
  {
    name: 'Facebook',
    icon: '/shared/icons/facebook.svg',
    href: 'https://www.facebook.com/48wallst/',
  },
  {
    name: 'Instagram',
    icon: '/shared/icons/instagram.svg',
    href: 'https://www.instagram.com/48wallst/',
  },
];

export const vendorsData = {
  hero: {
    images: [
      '/vendors/hero-01.webp',
      '/vendors/hero-02.png',
      '/vendors/hero-03.webp',
      '/vendors/hero-04.webp',
    ],
    eyebrow: '48 Wall Street',
    title: 'Exclusive Event Partners',
  },
  intro: [
    'At 48 Wall Street, extraordinary events are made possible through an exclusive collection of trusted hospitality, culinary, entertainment, and production partners. Together, our preferred partners deliver a seamless, full-service experience, combining world-class cuisine, award-winning production, innovative design, and exceptional entertainment under one historic roof.',
    'From intimate executive gatherings to international conferences, luxury weddings, fashion shows, and gala celebrations, our exclusive partners ensure every detail is executed with precision, creativity, and uncompromising excellence.',
  ],
  vendors: [
    {
      id: 'fidi-hospitality',
      name: 'FiDi Hospitality',
      tagline: 'Hospitality Management & Guest Experience',
      logo: '/shared/logo/fidi-hospitality.png',
      href: 'https://www.fidihospitality.com/',
      description: [
        'FiDi Hospitality is the exclusive hospitality management company for 48 Wall Street, delivering exceptional guest experiences from planning through execution. Every event is supported by experienced hospitality professionals who oversee operations, logistics, staffing, concierge services, and event management with meticulous attention to detail.',
        "Whether hosting an executive conference, luxury wedding, nonprofit gala, or international product launch, FiDi Hospitality ensures flawless execution and personalized service worthy of one of Manhattan's most prestigious event destinations.",
      ],
      servicesLabel: 'Services Include',
      services: [
        'Event Management',
        'Hospitality Operations',
        'Guest Experience',
        'Venue Logistics',
        'Concierge Services',
        'Staffing Solutions',
        'VIP & Executive Hospitality',
      ],
    },
    {
      id: 'tardis-catering',
      name: "Tardi's Catering",
      tagline: 'Luxury Catering & Culinary Experiences',
      logo: '/shared/logo/tardis-catering.png',
      href: 'https://www.tardiscatering.com/',
      description: [
        "For more than 30 years, Tardi's Catering has been creating exceptional culinary experiences throughout New York. Renowned for impeccable cuisine and white-glove hospitality, the team specializes in executive meetings, luxury weddings, corporate galas, fundraising events, and private celebrations.",
        "From elegant plated dinners and chef-curated tasting menus to lavish cocktail receptions and custom culinary concepts, every menu is thoughtfully crafted using the finest seasonal ingredients and tailored to each client's vision.",
      ],
      servicesLabel: 'Signature Services',
      services: [
        'Luxury Catering',
        'Corporate Dining',
        'Weddings & Social Celebrations',
        'Cocktail Receptions',
        'Chef Action Stations',
        'Premium Beverage Programs',
        'White-Glove Hospitality',
      ],
    },
    {
      id: 'mme-worldwide',
      name: 'MME Worldwide',
      tagline: 'Creative Production • Audio Visual • Design',
      logo: '/shared/logo/mme-worldwide.png',
      darkLogoBg: true,
      href: 'https://www.mmeink.com/',
      description: [
        'MME Worldwide is the exclusive creative production partner of 48 Wall Street, providing comprehensive event production, immersive design, and technical execution for extraordinary events. Our award-winning team transforms ideas into unforgettable experiences through innovative technology, custom fabrication, and world-class production services.',
        'From corporate conferences and fashion shows to luxury weddings, brand activations, and experiential marketing events, MME Worldwide delivers every detail with creativity, precision, and flawless execution.',
      ],
      servicesLabel: 'Production & Creative Services',
      services: [
        'Audio Visual Production',
        'Intelligent Lighting Design',
        'Custom Staging & Runways',
        'LED Video Walls & Presentation Technology',
        'Scenic Design & Custom Fabrication',
        'Large Format Printing & Event Branding',
        'Floral Design & Luxury Décor',
        'Event Rentals & Specialty Furnishings',
        'Custom Props & Scenic Elements',
        'Rigging & Production Management',
        'Technical Direction & Show Calling',
      ],
    },
    {
      id: 'mikey-mike-entertainment',
      name: 'Mikey Mike Entertainment',
      tagline: 'Entertainment • Live Music • Interactive Experiences',
      logo: '/shared/logo/mikey-mike-events.png',
      href: 'https://www.mikeymikeevents.com/',
      description: [
        'Mikey Mike Entertainment delivers unforgettable performances and immersive guest experiences that transform every celebration into a one-of-a-kind event. From sophisticated cocktail entertainment to headline performances, our curated roster features exceptional talent for every occasion.',
        "Whether you're seeking an elegant jazz trio, an award-winning dance band, celebrity DJ, cultural performers, strolling entertainers, or interactive themed experiences, our entertainment specialists create unforgettable moments that captivate every audience.",
      ],
      servicesLabel: 'Entertainment Services',
      services: [
        'Live Bands',
        'Solo Musicians',
        'Jazz Ensembles & Classical Performers',
        'International & Celebrity DJs',
        'Themed Strolling Performers',
        'Cultural Entertainment',
        'Interactive Games & Attractions',
        'Casino Nights',
        'Specialty Acts & Cirque Performers',
        'Celebrity Talent & Speakers',
        "Children's Entertainment",
        'Holiday & Seasonal Productions',
        'Custom Entertainment Programming',
      ],
    },
  ],
  closing: {
    title: 'One Venue. One Team. Endless Possibilities.',
    description:
      'With our exclusive collection of hospitality, culinary, entertainment, and production partners, 48 Wall Street offers a truly turnkey event experience, where every service is thoughtfully curated, expertly managed, and delivered with the highest standards of luxury, creativity, and professionalism.',
  },
};
