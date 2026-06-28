import { Place } from '../types/places';

export const placesData: Place[] = [
  // --- Kolkata ---
  {
    id: 'KOL01',
    name: {
      en: 'Victoria Memorial',
      local: 'ভিক্টোরিয়া মেমোরিয়াল',
    },
    city: 'Kolkata',
    image: 'https://images.unsplash.com/photo-1558432223-2831b0c33a9c',
    description: 'An iconic marble monument and museum dedicated to Queen Victoria.',
    rating: 4.8,
    safety: {
      level: 'high',
      label: 'high safety',
    },
    visitDuration: '2-3 hours',
    entryFee: '₹30 for Indians, ₹500 for foreigners',
    timings: '10:00 AM - 6:00 PM (Closed Mondays)',
    safetyTips: ['Well-lit and patrolled gardens', 'Ideal for evening walks around the perimeter'],
    cautions: ['Very crowded on weekends and holidays', 'Bags are scanned at the entrance'],
    location: {
      area: 'Central Kolkata',
      coordinates: {
        latitude: 22.5448,
        longitude: 88.3426,
      },
    },
  },
  
  {
    id: 'KOL02',
    name: {
      en: 'Howrah Bridge',
      local: 'হাওড়া ব্রিজ',
    },
    city: 'Kolkata',
    image: 'https://images.unsplash.com/photo-1623567167533-33b6a48956e8',
    description: 'A massive cantilever bridge over the Hooghly River, an icon of the city.',
    rating: 4.6,
    safety: {
      level: 'medium',
      label: 'medium safety',
    },
    visitDuration: '30-60 mins',
    entryFee: 'Free',
    timings: '24 hours',
    safetyTips: ['Best viewed from a ferry or Mallik Ghat', 'Be mindful of your belongings in crowds'],
    cautions: ['Extremely heavy traffic at all times', 'Stopping for photos on the bridge is prohibited and unsafe'],
    location: {
      area: 'Howrah',
      coordinates: {
        latitude: 22.5853,
        longitude: 88.3468,
      },
    },
  },
  {
    id: 'KOL03',
    name: {
      en: 'Dakshineswar Kali Temple',
      local: 'দক্ষিণেশ্বর কালী মন্দির',
    },
    city: 'Kolkata',
    image: 'https://images.unsplash.com/photo-1628339523298-2a13a056586b',
    description: 'A famous Hindu temple dedicated to Bhavatarini, a form of Goddess Kali.',
    rating: 4.9,
    safety: {
      level: 'medium',
      label: 'medium safety',
    },
    visitDuration: '1-2 hours',
    entryFee: 'Free',
    timings: '6:00 AM - 12:30 PM, 3:00 PM - 8:30 PM',
    safetyTips: ['Dress modestly (covered shoulders and legs)', 'Follow the queue system for discipline'],
    cautions: ['Can be extremely crowded during festivals', 'Beware of touts offering "quick darshan" for money'],
    location: {
      area: 'Dakshineswar',
      coordinates: {
        latitude: 22.6552,
        longitude: 88.3574,
      },
    },
  },

  // --- Vrindavan ---
  {
    id: 'VRN01',
    name: {
      en: 'Banke Bihari Temple',
      local: 'बांके बिहारी मंदिर',
    },
    city: 'Vrindavan',
    image: 'https://i.pinimg.com/736x/43/52/17/4352173aa39bf60a3321383a144df369.jpg',
    description: 'A historic Hindu temple dedicated to Lord Krishna, known for its vibrant atmosphere.',
    rating: 4.9,
    safety: {
      level: 'medium',
      label: 'medium safety',
    },
    visitDuration: '1-2 hours',
    entryFee: 'Free',
    timings: '7:45 AM - 12:00 PM, 5:30 PM - 9:30 PM',
    safetyTips: ['Keep your valuables secure due to dense crowds', 'Hold onto your glasses and phones tightly'],
    cautions: ['Beware of aggressive monkeys that snatch belongings', 'The temple gets dangerously crowded during festivals'],
    location: {
      area: 'Godhapura',
      coordinates: {
        latitude: 27.5815,
        longitude: 77.6974,
      },
    },
  },
  {
    id: 'VRN02',
    name: {
      en: 'Prem Mandir',
      local: 'प्रेम मंदिर',
    },
    city: 'Vrindavan',
    image: 'https://images.unsplash.com/photo-1662376107358-21296a9234f1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJlbSUyMG1hbmRpcnxlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000',
    description: 'A stunningly beautiful and modern temple complex made of white Italian marble.',
    rating: 4.8,
    safety: {
      level: 'high',
      label: 'high safety',
    },
    visitDuration: '2-3 hours',
    entryFee: 'Free',
    timings: '5:30 AM - 12:00 PM, 4:30 PM - 8:30 PM',
    safetyTips: ['Very safe and well-maintained campus', 'Visit in the evening to see the spectacular light show'],
    cautions: ['Photography is restricted inside the main sanctum', 'Can have long queues during evening aarti'],
    location: {
      area: 'Raman Reti',
      coordinates: {
        latitude: 27.5629,
        longitude: 77.6817,
      },
    },
  },
  {
    id: 'VRN03',
    name: {
      en: 'ISKCON Vrindavan',
      local: 'इस्कॉन वृन्दावन',
    },
    city: 'Vrindavan',
    image: 'https://images.unsplash.com/photo-1588282322673-c31965a75c3e',
    description: 'Also known as Sri Krishna-Balaram Mandir, famous for its ecstatic kirtans.',
    rating: 4.7,
    safety: {
      level: 'high',
      label: 'high safety',
    },
    visitDuration: '1-2 hours',
    entryFee: 'Free',
    timings: '4:30 AM - 1:00 PM, 4:30 PM - 8:30 PM',
    safetyTips: ['Well-organized and secure premises', 'Enjoy a meal at the Govinda\'s Restaurant inside'],
    cautions: ['Bags and electronic devices must be deposited at the cloakroom', 'Avoid visiting during major ISKCON festivals if you dislike crowds'],
    location: {
      area: 'Raman Reti',
      coordinates: {
        latitude: 27.5639,
        longitude: 77.6830,
      },
    },
  },
];