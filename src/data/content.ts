import { ServiceItem, Testimonial, FaqItem, ProcessStep, BeforeAfterItem } from '../types';

export const COMPANY_INFO = {
  name: 'Krowned Clean',
  tagline: 'Cleaning Fit for Royalty',
  subheadline: 'Professional Residential & Commercial Cleaning Services that leave every space sparkling.',
  phone: '(231) 282-1271',
  phoneRaw: '12312821271',
  email: 'krownedclean@gmail.com',
  address: 'Grand Rapids, MI & Surrounding Areas',
  whatsappNumber: '12312821271',
  whatsappMessage: 'Hello Krowned Clean! I would like to get a free quote for cleaning services.',
  hours: 'Mon - Fri 9am - 8pm Sat 10am - 3pm',
  serviceArea: 'Greater Grand Rapids, East Grand Rapids, Ada, Cascade, Rockford, Wyoming, Kentwood, Grandville & Walker',
};

export const TRUST_FEATURES = [
  {
    id: 'reliable',
    title: 'Reliable Professionals',
    description: 'Punctual, vetted, and dedicated specialists who treat your property with white-glove respect.',
    icon: 'ShieldCheck',
  },
  {
    id: 'eco',
    title: 'Eco-Friendly Cleaning',
    description: 'Non-toxic, sustainable solutions safe for pets, children, and delicate high-end surfaces.',
    icon: 'Leaf',
  },
  {
    id: 'guaranteed',
    title: 'Satisfaction Guaranteed',
    description: 'If you are not 100% delighted, we will re-clean any area within 24 hours at no extra charge.',
    icon: 'Sparkles',
  },
  {
    id: 'flexible',
    title: 'Flexible Scheduling',
    description: 'Custom frequencies—weekly, bi-weekly, monthly, or on-demand—tailored to your lifestyle.',
    icon: 'Calendar',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential',
    title: 'Residential',
    category: 'residential',
    description: 'Comprehensive deep cleaning and routine maintenance for homes, apartments, condos, and move-in/move-out properties.',
    iconName: 'Home',
    features: [
      'Homes, Apartments & Condos',
      'Move-In / Move-Out Deep Clean',
      'Recurring Weekly, Bi-Weekly, Monthly',
      'Kitchen, Bath, Baseboards & Ceiling Fans',
    ],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    popular: true,
  },
  {
    id: 'commercial',
    title: 'Commercial',
    category: 'commercial',
    description: 'Professional commercial sanitization elevating hygiene and professional standards for offices, retail stores, restaurants, and medical facilities.',
    iconName: 'Briefcase',
    features: [
      'Office Buildings & Retail Stores',
      'Medical Offices & Health Facilities',
      'Restaurants & Food Service Spaces',
      'Self Storage Units & Common Areas',
    ],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    popular: true,
  },
  {
    id: 'airbnb',
    title: 'AirB&B',
    category: 'commercial',
    description: 'Rapid, reliable turnover cleaning engineered to earn 5-star guest reviews and flawless host ratings on every stay.',
    iconName: 'Key',
    features: [
      'Linen Refresh & Bed Staging',
      'Restock Essentials & Guest Amenities',
      'Detailed Appliance & Bath Sanitization',
      'Photo-Ready Staging & Inspection',
    ],
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
    popular: true,
  },
];

export const WHY_CHOOSE_US_BULLETS = [
  'Fully Insured & Bonded for Peace of Mind',
  'Background Checked & Vetted Professionals',
  'Eco-friendly & Pet-Safe Cleaning Options',
  'Affordable & Transparent Pricing with No Hidden Fees',
  'Free Detailed Estimates Tailored to Your Space',
  'Friendly, Punctual & Uniformed Staff',
  'Flexible Scheduling Built Around Your Calendar',
];

export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: 'kitchen',
    title: 'Gourmet Kitchen Transformation',
    category: 'Residential',
    beforeImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'Deep degreasing of backsplashes, marble countertop restoration, and appliance polishing.',
  },
  {
    id: 'bathroom',
    title: 'Luxury Marble Bath Restored',
    category: 'Residential',
    beforeImage: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80',
    description: 'Hard water scale removal, glass shower enclosure shine, and grout line steam renewal.',
  },
  {
    id: 'office',
    title: 'Commercial Executive Suite',
    category: 'Commercial',
    beforeImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
    description: 'Complete office sanitization, floor buffing, dust eradication, and spotless glass windows.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: 'Krowned Clean exceeded our expectations. Our office has never looked this clean. Highly recommend!',
    author: 'Sarah M.',
    role: 'Office Operations Manager',
    rating: 5,
    location: 'Grand Rapids, MI',
  },
  {
    id: 't2',
    quote: 'They were on time, professional, and incredibly detailed. We\'ll definitely be scheduling recurring cleanings.',
    author: 'James R.',
    role: 'Homeowner',
    rating: 5,
    location: 'East Grand Rapids, MI',
  },
  {
    id: 't3',
    quote: 'Our Airbnb has received better reviews ever since hiring Krowned Clean.',
    author: 'Ashley T.',
    role: 'Superhost & Property Owner',
    rating: 5,
    location: 'Cascade, MI',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '①',
    title: 'Request a Quote',
    description: 'Fill out our quick online form or call us directly to get a transparent, custom estimate.',
    iconName: 'FileText',
  },
  {
    number: '②',
    title: 'Schedule Your Cleaning',
    description: 'Select your preferred date, time, and service details that seamlessly fit your routine.',
    iconName: 'CalendarCheck',
  },
  {
    number: '③',
    title: 'We Make Everything Sparkle',
    description: 'Our insured, background-checked team arrives equipped to deliver white-glove royal results.',
    iconName: 'Sparkle',
  },
  {
    number: '④',
    title: 'Enjoy Your Clean Space',
    description: 'Step into a spotless, refreshed environment backed by our 100% satisfaction guarantee.',
    iconName: 'Smile',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq1',
    question: 'Do you bring your own supplies?',
    answer: 'Yes! Krowned Clean brings all necessary commercial-grade, eco-friendly cleaning supplies and state-of-the-art equipment. If you have specific specialty products you prefer us to use for custom wood or marble surfaces, simply let us know.',
  },
  {
    id: 'faq2',
    question: 'Are you insured?',
    answer: 'Absolute safety and peace of mind are paramount. Krowned Clean is fully licensed, insured, and bonded. All of our cleaning specialists undergo strict background checks and comprehensive training before stepping foot on your property.',
  },
  {
    id: 'faq3',
    question: 'Do you offer recurring cleanings?',
    answer: 'Yes, we offer flexible recurring cleaning plans (Weekly, Bi-Weekly, or Monthly) with exclusive rate discounts for ongoing clients. You can adjust or pause your schedule at any time with minimal notice.',
  },
  {
    id: 'faq4',
    question: 'Do I need to be home?',
    answer: 'No, you do not need to be present! Many of our clients provide secure entry instructions, smart lock codes, or lockbox access. You can go about your workday or errands and return home to a perfectly royal space.',
  },
  {
    id: 'faq5',
    question: 'How do I get a quote?',
    answer: 'You can request a fast, free estimate by completing our online quote form below, calling us at (231) 282-1271, or sending us a message via WhatsApp. We typically respond with a detailed proposal within 15–30 minutes during business hours.',
  },
];
