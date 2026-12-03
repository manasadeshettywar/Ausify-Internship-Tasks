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
    subtitle: 'Fictional 3-stage nocturnal electronic music & laser showcase',
    category: 'Music',
    featured: true,
    date: '2026-12-19',
    time: '7:30 PM',
    venue: 'HITEX Exhibition Centre',
    area: 'Madhapur',
    city: 'Hyderabad, Telangana',
    organizer: { name: 'Vortex Live (Demo)', badge: 'Sample Event Host' },
    image: musicFestImg,
    attendeesCount: 1420,
    highlights: [
      'Sample prototype listing for mobile UI demonstration',
      '360-degree kinetic laser & outdoor stage concept',
      'Curated midnight refreshment & hydration zones',
    ],
    description:
      'Sample prototype event: Experience a fictional evening of synthwave, melodic techno, and synchronized visual architecture in Madhapur. Designed to demonstrate featured concert discovery and multi-tier pass booking inside the Evently prototype.',
    tickets: [
      {
        id: 'ga',
        name: 'General Admission',
        description: 'Demo entry pass to all open-air festival stages.',
        price: 39,
        available: 84,
      },
      {
        id: 'vip',
        name: 'VIP Deck Pass',
        description: 'Elevated viewing deck, fast-track entry & lounge access.',
        price: 89,
        available: 24,
      },
      {
        id: 'backstage',
        name: 'Backstage Collective',
        description: 'Side-stage viewing zone & sample festival merch kit.',
        price: 149,
        available: 8,
      },
    ],
  },
  {
    id: 'evt-2',
    title: 'Telangana AI & Builders Conclave',
    subtitle: 'Prototype tech summit on design systems & agentic products',
    category: 'Tech',
    featured: true,
    date: '2026-12-14',
    time: '9:30 AM',
    venue: 'T-Hub',
    area: 'Raidurg',
    city: 'Hyderabad, Telangana',
    organizer: { name: 'Craft & Compute (Demo)', badge: 'Prototype Partner' },
    image: techSummitImg,
    attendeesCount: 860,
    highlights: [
      'Sample prototype conference schedule at T-Hub, Raidurg',
      'Interactive UI/UX prototyping clinics & architecture talks',
      'All-day specialty coffee & community networking lounge',
    ],
    description:
      'Sample prototype event: A fictional full-day technology gathering at T-Hub bringing together product designers, frontend engineers, and startup builders to explore human-centered web and mobile interfaces.',
    tickets: [
      {
        id: 'builder',
        name: 'Builder Pass',
        description: 'Access to main auditorium sessions, demo booths & lunch.',
        price: 49,
        available: 52,
      },
      {
        id: 'pro',
        name: 'Pro Workshop Pass',
        description: 'Includes hands-on UI/UX labs & priority seating.',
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
    organizer: { name: 'Atelier Lumina (Demo)', badge: 'Sample Cultural Host' },
    image: digitalArtImg,
    attendeesCount: 540,
    highlights: [
      'Fictional gallery walkthrough with interactive light installations',
      'Ambient soundscape blending classical motifs and modular synth',
      'Evening curator talk included in prototype pass',
    ],
    description:
      'Sample prototype event: Wander through mirror-lined halls and reactive neon chambers at Shilpakala Vedika, Madhapur. This fictional cultural exhibition pairs algorithmic light art with regional visual storytelling.',
    tickets: [
      {
        id: 'timed',
        name: 'Timed Gallery Entry',
        description: '90-minute evening access across all installation rooms.',
        price: 24,
        available: 65,
      },
      {
        id: 'afterhours',
        name: 'After-Hours Curator Tour',
        description: 'Small-group evening walkthrough with souvenir print.',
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
    organizer: { name: 'Table & Ember (Demo)', badge: 'Sample Food Host' },
    image: nightMarketImg,
    attendeesCount: 980,
    highlights: [
      '35 fictional artisan kitchens & Hyderabadi street food stalls',
      'Live lakeside acoustic sets from 8 PM onward',
      'Sample tasting bundle tiers available in demo checkout',
    ],
    description:
      'Sample prototype event: A vibrant lakeside night market along Necklace Road, Hyderabad. Explore wood-fired snacks, modern Deccan street food, artisanal desserts, and chai bars under warm festival lights.',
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
        description: 'Entry + 5 sample tasting vouchers across featured stalls.',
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
    organizer: { name: 'Apex League (Demo)', badge: 'Sample Sports Host' },
    image: arenaSportsImg,
    attendeesCount: 2300,
    highlights: [
      'Fictional championship finale inside Gachibowli Stadium',
      'Halftime LED court show & interactive fan zone',
      'Multiple seating tiers for ticket price calculation demo',
    ],
    description:
      'Sample prototype event: Experience a high-energy indoor stadium atmosphere in Gachibowli as two fictional regional squads compete under arena spotlights with live DJ breaks and fan activities.',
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
        description: 'Closer court-level seating with concourse lounge access.',
        price: 68,
        available: 42,
      },
      {
        id: 'courtside',
        name: 'Courtside VIP',
        description: 'Front-row floor seating with demo hospitality access.',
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
    organizer: { name: 'Celluloid Club (Demo)', badge: 'Sample Film Host' },
    image: cinemaNightImg,
    attendeesCount: 190,
    highlights: [
      'Cozy Banjara Hills courtyard screening concept',
      '30-minute post-screening cinematography conversation',
      'Complimentary snack & filter coffee voucher in demo pass',
    ],
    description:
      'Sample prototype event: An intimate evening celebrating independent South Indian cinema at Lamakaan in Banjara Hills, featuring a fictional director cut screening followed by an open audience discussion.',
    tickets: [
      {
        id: 'standard',
        name: 'Standard Seating',
        description: 'Reserved screening seat + classic snack combo.',
        price: 18,
        available: 48,
      },
      {
        id: 'balcony',
        name: 'Director Circle',
        description: 'Front-row acoustic seating + signed prototype poster.',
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
    organizer: { name: 'Soundhouse Collective (Demo)', badge: 'Sample Music Host' },
    image: indieLiveImg,
    attendeesCount: 310,
    highlights: [
      'Dual live indie & neo-soul sets in HITEC City',
      'Warm amphitheatre acoustics with twilight stage lighting',
      'Limited demo capacity for intimate seating tiers',
    ],
    description:
      'Sample prototype event: Enjoy soulful vocals, brass grooves, and acoustic fusion in an open-air stone amphitheatre setting in HITEC City, Hyderabad.',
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
    organizer: { name: 'PixelCraft Guild (Demo)', badge: 'Sample Design Host' },
    image: designConfImg,
    attendeesCount: 410,
    highlights: [
      'Live Figma-to-React mobile prototype teardown',
      'Thumb-zone accessibility & responsive card clinic',
      'Demo participation pass for design interns & builders',
    ],
    description:
      'Sample prototype event: Crafted for UI/UX designers and front-end developers in Hyderabad building modern mobile-first web apps, covering visual design tokens, fluid layouts, and end-to-end user flows.',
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
