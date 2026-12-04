import musicFestImg from '../assets/events/music-fest.jpg';
import techSummitImg from '../assets/events/tech-summit.jpg';
import digitalArtImg from '../assets/events/digital-art.jpg';
import nightMarketImg from '../assets/events/night-market.jpg';
import arenaSportsImg from '../assets/events/arena-sports.jpg';
import cinemaNightImg from '../assets/events/cinema-night.jpg';
import indieLiveImg from '../assets/events/indie-live.jpg';
import designConfImg from '../assets/events/design-conf.jpg';

export const EVENT_CATEGORIES = [
  'All',
  'Music',
  'Tech',
  'Art',
  'Food',
  'Sports',
  'Cinema',
];

export const HYDERABAD_AREAS = [
  'All Hyderabad',
  'Madhapur',
  'Raidurg',
  'Gachibowli',
  'Banjara Hills',
  'Necklace Road',
  'HITEC City',
];

export const EVENTS = [
  {
    id: 'evt-1',
    title: 'Deccan Pulse Synth & Lights Fest',
    subtitle: '3-stage nocturnal electronic music & laser showcase',
    category: 'Music',
    featured: true,
    date: '2026-12-19',
    time: '7:30 PM',
    venue: 'HITEX Exhibition Centre',
    area: 'Madhapur',
    city: 'Hyderabad, Telangana',
    organizer: { name: 'Vortex Live', badge: 'Verified Organizer' },
    image: musicFestImg,
    attendeesCount: 1420,
    highlights: [
      '360-degree kinetic laser and LED stage production',
      'Dolby Atmos outdoor spatial sound array across 3 stages',
      'Curated midnight food court and hydration lounges',
    ],
    description:
      'Step into an unforgettable night of synthwave, melodic techno, and synchronized visual architecture in Madhapur. Featuring six touring electronic acts, custom stage lighting, and immersive soundscapes under the Hyderabad winter sky.',
    tickets: [
      {
        id: 'ga',
        name: 'General Admission',
        description: 'Full access to all 3 open-air festival stages.',
        price: 39,
        available: 84,
      },
      {
        id: 'vip',
        name: 'VIP Deck Pass',
        description: 'Elevated viewing deck, express entry & lounge bar access.',
        price: 89,
        available: 24,
      },
      {
        id: 'backstage',
        name: 'Backstage Collective',
        description: 'Side-stage viewing zone, artist lounge & official merch kit.',
        price: 149,
        available: 8,
      },
    ],
  },
  {
    id: 'evt-2',
    title: 'Telangana AI & Builders Conclave',
    subtitle: 'Keynotes on design systems, engineering & agentic products',
    category: 'Tech',
    featured: true,
    date: '2026-12-14',
    time: '9:30 AM',
    venue: 'T-Hub',
    area: 'Raidurg',
    city: 'Hyderabad, Telangana',
    organizer: { name: 'Craft & Compute', badge: 'Official Partner' },
    image: techSummitImg,
    attendeesCount: 860,
    highlights: [
      '14 live product engineering and UX architecture sessions',
      'Interactive hands-on design systems and AI workflow clinics',
      'All-day specialty coffee and community networking lunch',
    ],
    description:
      'Join 800+ product designers, frontend engineers, and startup founders at T-Hub, Raidurg for a full-day conclave exploring human-centered interfaces, web performance, and modern AI-native software.',
    tickets: [
      {
        id: 'builder',
        name: 'Builder Pass',
        description: 'Access to main auditorium talks, expo booths & lunch.',
        price: 49,
        available: 52,
      },
      {
        id: 'pro',
        name: 'Pro Workshop Pass',
        description: 'Includes hands-on UI/UX labs, priority seating & recordings.',
        price: 99,
        available: 19,
      },
    ],
  },
  {
    id: 'evt-3',
    title: 'Lumina: Deccan Digital Art & Culture',
    subtitle: 'Immersive projection rooms & contemporary Telangana art',
    category: 'Art',
    featured: true,
    date: '2026-12-21',
    time: '5:00 PM',
    venue: 'Shilpakala Vedika',
    area: 'Madhapur',
    city: 'Hyderabad, Telangana',
    organizer: { name: 'Atelier Lumina', badge: 'Cultural Curator' },
    image: digitalArtImg,
    attendeesCount: 540,
    highlights: [
      '7 walk-through motion-reactive light and projection rooms',
      'Ambient soundscape blending classical motifs and modular synth',
      'Evening curator walkthrough included with every timed pass',
    ],
    description:
      'Wander through mirror-lined halls and reactive neon chambers at Shilpakala Vedika, Madhapur. Lumina brings together 12 contemporary visual artists pairing algorithmic light installations with regional cultural storytelling.',
    tickets: [
      {
        id: 'timed',
        name: 'Timed Gallery Entry',
        description: '90-minute evening access across all 7 exhibition rooms.',
        price: 24,
        available: 65,
      },
      {
        id: 'afterhours',
        name: 'After-Hours Curator Tour',
        description: 'Small-group evening walkthrough with artist Q&A & print.',
        price: 55,
        available: 14,
      },
    ],
  },
  {
    id: 'evt-4',
    title: 'Necklace Road Midnight Food Bazaar',
    subtitle: 'Lakeside culinary pop-up, Hyderabadi treats & acoustic sets',
    category: 'Food',
    featured: false,
    date: '2026-12-13',
    time: '6:30 PM',
    venue: 'Necklace Road Promenade',
    area: 'Necklace Road',
    city: 'Hyderabad, Telangana',
    organizer: { name: 'Table & Ember', badge: 'Local Favorite' },
    image: nightMarketImg,
    attendeesCount: 980,
    highlights: [
      '35 independent kitchens and signature Hyderabadi street food stalls',
      'Live lakeside acoustic sets from 8 PM onward',
      'Chef tasting voucher bundles available at checkout',
    ],
    description:
      'A vibrant lakeside night food bazaar glowing along Necklace Road, Hyderabad. Enjoy wood-fired dishes, Deccan street food classics, artisanal desserts, and specialty chai under warm festoon lights.',
    tickets: [
      {
        id: 'entry',
        name: 'Market Entry Pass',
        description: 'General festival entry plus 1 welcome beverage voucher.',
        price: 15,
        available: 120,
      },
      {
        id: 'tasting',
        name: 'Chef Tasting Bundle',
        description: 'Entry + 5 curated tasting vouchers across featured stalls.',
        price: 45,
        available: 38,
      },
    ],
  },
  {
    id: 'evt-5',
    title: 'Gachibowli Pro Hoops & Arena Clash',
    subtitle: 'Floodlit 5v5 basketball championship & halftime showcase',
    category: 'Sports',
    featured: true,
    date: '2026-12-27',
    time: '7:00 PM',
    venue: 'Gachibowli Stadium',
    area: 'Gachibowli',
    city: 'Hyderabad, Telangana',
    organizer: { name: 'Apex League', badge: 'Official Championship' },
    image: arenaSportsImg,
    attendeesCount: 2300,
    highlights: [
      'Championship finals inside Gachibowli Stadium under arena spotlights',
      'Halftime drone light show and interactive courtside fan zone',
      'Multiple bowl and floor-level seating tiers available',
    ],
    description:
      'Feel the roar of a packed indoor arena in Gachibowli as the top two regional squads clash in the season finale. Fast-paced 5v5 basketball action, live DJ breaks, and fan challenges all night.',
    tickets: [
      {
        id: 'upper',
        name: 'Upper Bowl Seat',
        description: 'Reserved panoramic seat with full stadium court view.',
        price: 29,
        available: 140,
      },
      {
        id: 'lower',
        name: 'Lower Bowl Club',
        description: 'Closer court-level seating with private concourse access.',
        price: 68,
        available: 42,
      },
      {
        id: 'courtside',
        name: 'Courtside VIP',
        description: 'Front-row floor seating with hospitality suite access.',
        price: 165,
        available: 6,
      },
    ],
  },
  {
    id: 'evt-6',
    title: 'Lamakaan Indie Cinema & Q&A Night',
    subtitle: 'Open-air regional indie screening & filmmaker conversation',
    category: 'Cinema',
    featured: false,
    date: '2026-12-16',
    time: '8:15 PM',
    venue: 'Lamakaan',
    area: 'Banjara Hills',
    city: 'Hyderabad, Telangana',
    organizer: { name: 'Celluloid Club', badge: 'Film Collective' },
    image: cinemaNightImg,
    attendeesCount: 190,
    highlights: [
      'Open-air Banjara Hills courtyard screening in crisp 4K projection',
      '30-minute post-screening cinematography conversation',
      'Complimentary snack combo & filter coffee included',
    ],
    description:
      'An intimate evening celebrating bold independent cinema at Lamakaan in Banjara Hills, featuring a special director cut screening followed by an open audience Q&A with the filmmaking crew.',
    tickets: [
      {
        id: 'standard',
        name: 'Standard Seating',
        description: 'Reserved courtyard seat + classic snack combo.',
        price: 18,
        available: 48,
      },
      {
        id: 'balcony',
        name: 'Director Circle',
        description: 'Front-row acoustic seating + signed limited-edition poster.',
        price: 34,
        available: 15,
      },
    ],
  },
  {
    id: 'evt-7',
    title: 'Shilparamam Velvet Indie & Soul Live',
    subtitle: 'Under-the-stars live band showcase & fusion acoustics',
    category: 'Music',
    featured: false,
    date: '2026-12-20',
    time: '8:00 PM',
    venue: 'Shilparamam Amphitheatre',
    area: 'HITEC City',
    city: 'Hyderabad, Telangana',
    organizer: { name: 'Soundhouse Collective', badge: 'Live Music Host' },
    image: indieLiveImg,
    attendeesCount: 310,
    highlights: [
      'Dual live indie and neo-soul sets in HITEC City',
      'Warm open-air amphitheatre acoustics with twilight stage lighting',
      'Intimate tiered seating for an up-close concert experience',
    ],
    description:
      'Enjoy rich vocals, brass grooves, and acoustic fusion in an atmospheric stone amphitheatre setting at Shilparamam, HITEC City, Hyderabad.',
    tickets: [
      {
        id: 'standing',
        name: 'Amphitheatre Lawn',
        description: 'General open seating near the main performance stage.',
        price: 28,
        available: 60,
      },
      {
        id: 'booth',
        name: 'Terrace Lounge Seat',
        description: 'Reserved elevated terrace view with refreshments.',
        price: 58,
        available: 16,
      },
    ],
  },
  {
    id: 'evt-8',
    title: 'Cyberabad Mobile UX & Prototype Forum',
    subtitle: 'Hands-on mobile flows, micro-interactions & usability labs',
    category: 'Tech',
    featured: false,
    date: '2026-12-23',
    time: '10:30 AM',
    venue: 'T-Hub Innovation Hall',
    area: 'Raidurg',
    city: 'Hyderabad, Telangana',
    organizer: { name: 'PixelCraft Guild', badge: 'Design Community' },
    image: designConfImg,
    attendeesCount: 410,
    highlights: [
      'Live Figma-to-React mobile interaction engineering teardowns',
      'Thumb-zone accessibility and responsive card layout clinic',
      'Certificate of participation included for attendees',
    ],
    description:
      'Crafted for UI/UX designers and front-end developers in Hyderabad building modern mobile-first web applications, covering design tokens, fluid typography, and responsive user journeys.',
    tickets: [
      {
        id: 'conference',
        name: 'Forum Ticket',
        description: 'Full-day auditorium talks & design community mixer.',
        price: 32,
        available: 74,
      },
      {
        id: 'studio',
        name: 'Studio Critique Pass',
        description: 'Includes 1-on-1 portfolio feedback session & resource kit.',
        price: 64,
        available: 18,
      },
    ],
  },
];

export const getStartingPrice = (event) =>
  Math.min(...event.tickets.map((ticket) => ticket.price));
