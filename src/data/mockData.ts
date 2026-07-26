import { 
  TurfListing, 
  PlatformUser, 
  BookingRecord, 
  PayoutRecord, 
  DisputeTicket, 
  PromoPost, 
  SystemBroadcast 
} from '../types';

export const initialTurfs: TurfListing[] = [
  {
    id: 'turf-1',
    name: 'Evergreen Arena XL',
    location: 'Greenwich, London',
    city: 'London',
    ownerName: 'Mark J. Peterson',
    ownerEmail: 'mark@evergreenarena.co.uk',
    sportTypes: ['5-a-side', 'Indoor', 'Football'],
    hourlyRate: 85,
    isFeatured: true,
    status: 'pending',
    photos: [
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['FIFA Grade Turf', 'LED Floodlights', 'Showers', 'Free Parking', 'Pro Netting'],
    dimensions: '40m x 25m',
    submittedAt: 'Oct 24, 2023, 14:30',
    description: 'State-of-the-art indoor 5-a-side football turf with climate control and high-definition match streaming capabilities.',
    rating: 4.9
  },
  {
    id: 'turf-2',
    name: 'Skyline Rooftop Courts',
    location: 'Manhattan, NYC',
    city: 'New York',
    ownerName: 'Sarah Collins',
    ownerEmail: 'sarah@skylinesports.com',
    sportTypes: ['Basketball', 'Rooftop', 'Multisport'],
    hourlyRate: 110,
    isFeatured: true,
    status: 'pending',
    photos: [
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Panoramic View', 'Glass Backboards', 'Locker Rooms', 'VIP Lounge'],
    dimensions: '28m x 15m',
    submittedAt: 'Oct 23, 2023, 18:15',
    description: 'Iconic rooftop basketball court overlooking Manhattan skyline with premium hardwood surface and night lighting.',
    rating: 4.8
  },
  {
    id: 'turf-3',
    name: 'Clay Master Park',
    location: 'Valencia, Spain',
    city: 'Valencia',
    ownerName: 'Roberto Garcia',
    ownerEmail: 'roberto@claymasters.es',
    sportTypes: ['Tennis', 'Padel', 'Outdoor'],
    hourlyRate: 65,
    isFeatured: false,
    status: 'pending',
    photos: [
      'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Red Clay Surface', 'Pro Coach Available', 'Gear Rental', 'Cafe'],
    dimensions: '23.77m x 10.97m',
    submittedAt: 'Oct 22, 2023, 09:40',
    description: 'Professional red clay tennis courts meticulously maintained according to ITF tournament standards.',
    rating: 4.7
  },
  {
    id: 'turf-4',
    name: 'Velocity Indoor Nets',
    location: 'Downtown, Dubai',
    city: 'Dubai',
    ownerName: 'Tariq Al-Mansoor',
    ownerEmail: 'tariq@velocitynets.ae',
    sportTypes: ['Cricket', 'Indoor'],
    hourlyRate: 95,
    isFeatured: true,
    status: 'approved',
    photos: [
      'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Bowling Machines', 'Video Analytics', 'Air Conditioned', 'Juice Bar'],
    dimensions: '30m x 4m per net',
    submittedAt: 'Oct 15, 2023, 11:20',
    description: 'Ultra-modern indoor cricket practice nets equipped with automated speed bowling machines and instant video playback.',
    rating: 4.93
  },
  {
    id: 'turf-5',
    name: 'Vanguard Sports Complex',
    location: 'Kensington, London',
    city: 'London',
    ownerName: 'James Rodriguez',
    ownerEmail: 'james@vanguardsports.co.uk',
    sportTypes: ['Football', '7-a-side', 'Outdoor'],
    hourlyRate: 120,
    isFeatured: true,
    status: 'approved',
    photos: [
      'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['All-Weather Synthetic Turf', 'Grandstand Seating', 'Physio Room', 'Cafe & Bar'],
    dimensions: '60m x 40m',
    submittedAt: 'Oct 10, 2023, 16:00',
    description: 'Premier 7-a-side football facility used for corporate leagues and professional academy training.',
    rating: 4.95
  }
];

export const initialUsers: PlatformUser[] = [
  {
    uid: 'usr-101',
    displayName: 'Alex Johnson',
    email: 'alex.j@gmail.com',
    phone: '+1 555-0192',
    role: 'player',
    status: 'active',
    isVerified: true,
    totalBookings: 18,
    createdAt: '2023-01-15'
  },
  {
    uid: 'usr-102',
    displayName: 'Marcus Rashford',
    email: 'marcus@manutd.com',
    phone: '+44 7700 900077',
    role: 'player',
    status: 'active',
    isVerified: true,
    totalBookings: 32,
    createdAt: '2023-02-01'
  },
  {
    uid: 'usr-103',
    displayName: 'James Rodriguez',
    email: 'james@vanguardsports.co.uk',
    phone: '+44 7700 900123',
    role: 'turf_manager',
    status: 'active',
    isVerified: true,
    totalBookings: 142,
    createdAt: '2022-11-10'
  },
  {
    uid: 'usr-104',
    displayName: 'Sarah Lopez',
    email: 'sarah.l@greenvalley.com',
    phone: '+1 555-0841',
    role: 'turf_manager',
    status: 'active',
    isVerified: true,
    totalBookings: 89,
    createdAt: '2023-03-12'
  },
  {
    uid: 'usr-105',
    displayName: 'Jon Doe (Suspended)',
    email: 'jondoe34@yahoo.com',
    phone: '+1 555-0999',
    role: 'player',
    status: 'suspended',
    isVerified: false,
    totalBookings: 4,
    createdAt: '2023-08-19'
  },
  {
    uid: 'usr-106',
    displayName: 'Elena Rostova',
    email: 'elena@turfhub.io',
    phone: '+34 612 345 678',
    role: 'turf_manager',
    status: 'pending_verification',
    isVerified: false,
    totalBookings: 0,
    createdAt: '2023-10-21'
  }
];

export const initialBookings: BookingRecord[] = [
  {
    id: 'bk-1',
    bookingCode: 'KM-92864',
    playerName: 'Alex Johnson',
    playerEmail: 'alex.j@gmail.com',
    turfName: 'Evergreen Arena XL',
    sport: 'Football 5-a-side',
    dateTime: 'Oct 28, 18:00 - 19:00',
    price: 85.00,
    paidAmount: 85.00,
    status: 'upcoming',
    createdAt: '2023-10-24'
  },
  {
    id: 'bk-2',
    bookingCode: 'KM-92863',
    playerName: 'Marcus Rashford',
    playerEmail: 'marcus@manutd.com',
    turfName: 'Vanguard Sports Complex',
    sport: 'Football 7-a-side',
    dateTime: 'Oct 27, 20:00 - 21:30',
    price: 180.00,
    paidAmount: 180.00,
    status: 'completed',
    createdAt: '2023-10-23'
  },
  {
    id: 'bk-3',
    bookingCode: 'KM-92862',
    playerName: 'Michael Chen',
    playerEmail: 'mchen@techcorp.io',
    turfName: 'Evergreen Arena XL',
    sport: 'Football 5-a-side',
    dateTime: 'Oct 26, 17:00 - 18:00',
    price: 85.00,
    paidAmount: 85.00,
    status: 'refund_pending',
    createdAt: '2023-10-22'
  },
  {
    id: 'bk-4',
    bookingCode: 'KM-92861',
    playerName: 'Sarah Jenkins',
    playerEmail: 'sjenkins@design.com',
    turfName: 'Skyline Rooftop Courts',
    sport: 'Basketball',
    dateTime: 'Oct 25, 19:00 - 20:00',
    price: 110.00,
    paidAmount: 110.00,
    status: 'refund_pending',
    createdAt: '2023-10-21'
  },
  {
    id: 'bk-5',
    bookingCode: 'KM-92860',
    playerName: 'Global FC Team',
    playerEmail: 'captain@globalfc.org',
    turfName: 'Vanguard Sports Complex',
    sport: 'Football 7-a-side',
    dateTime: 'Oct 24, 15:00 - 16:30',
    price: 180.00,
    paidAmount: 180.00,
    status: 'disputed',
    createdAt: '2023-10-20'
  }
];

export const initialPayouts: PayoutRecord[] = [
  {
    id: 'pay-1',
    ownerName: 'James Rodriguez',
    turfName: 'Vanguard Sports Complex',
    balance: 4250.00,
    mfsDetails: 'Chase Bank (****4492)',
    accountType: 'Bank Wire',
    lastPayoutDate: 'Oct 12, 2023',
    status: 'pending',
    thresholdReached: true
  },
  {
    id: 'pay-2',
    ownerName: 'Sarah Lopez',
    turfName: 'Green Valley Futsal',
    balance: 1890.45,
    mfsDetails: 'bKash / Venmo (@sarah-turf)',
    accountType: 'Mobile Financial Service',
    lastPayoutDate: 'Oct 05, 2023',
    status: 'pending',
    thresholdReached: true
  },
  {
    id: 'pay-3',
    ownerName: 'Mark King',
    turfName: 'The Cage Streetball',
    balance: 720.00,
    mfsDetails: 'Wells Fargo (****1108)',
    accountType: 'Checking Account',
    lastPayoutDate: 'Sept 28, 2023',
    status: 'pending',
    thresholdReached: true
  },
  {
    id: 'pay-4',
    ownerName: 'Elite Athletics Co.',
    turfName: 'Downtown Sportsplex',
    balance: 12440.10,
    mfsDetails: 'Bank of America (****9901)',
    accountType: 'Direct Corporate Transfer',
    lastPayoutDate: 'Oct 01, 2023',
    status: 'pending',
    thresholdReached: true
  }
];

export const initialDisputes: DisputeTicket[] = [
  {
    id: 'disp-101',
    bookingCode: 'KM-92860',
    reporterName: 'Global FC Team',
    reporterRole: 'player',
    turfName: 'Vanguard Sports Complex',
    category: 'Turf Lighting Failure',
    priority: 'urgent',
    status: 'open',
    description: 'The floodlights shut down 20 minutes before our booked time ended. Requesting partial refund for unfulfilled lighting.',
    createdAt: 'Oct 24, 2023, 16:45'
  },
  {
    id: 'disp-102',
    bookingCode: 'KM-92812',
    reporterName: 'S. Lewis',
    reporterRole: 'player',
    turfName: 'East Side Turf',
    category: 'Double Booking Conflict',
    priority: 'medium',
    status: 'under_review',
    description: 'Arrived at the venue and another team was already playing on pitch 2. Manager offered pitch 1 with 30 min delay.',
    createdAt: 'Oct 22, 2023, 19:10'
  }
];

export const initialPromos: PromoPost[] = [
  {
    id: 'promo-1',
    title: 'Weekend Night Tournament Special - 20% OFF',
    content: 'Book any floodlit football pitch between 8 PM and 11 PM this weekend and enjoy an instant 20% discount!',
    targetSport: 'Football',
    discountCode: 'NIGHTKICK20',
    audience: 'players',
    status: 'published',
    publishDate: '2023-10-24',
    bannerImage: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80',
    clicks: 342
  },
  {
    id: 'promo-2',
    title: 'Turf Owner Commission Rate Reduction Campaign',
    content: 'Special autumn offer: Register your new turf this month and get a reduced 5% commission rate for 3 months!',
    targetSport: 'All Sports',
    discountCode: 'AUTUMNOWNER5',
    audience: 'turf_managers',
    status: 'published',
    publishDate: '2023-10-18',
    bannerImage: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    clicks: 189
  }
];

export const initialBroadcasts: SystemBroadcast[] = [
  {
    id: 'bc-1',
    title: 'Scheduled Maintenance Notice: Payment Gateway',
    message: 'Our payment processing gateway will undergo scheduled maintenance on Sunday from 2 AM to 4 AM UTC.',
    channel: 'all',
    targetAudience: 'all',
    sentAt: 'Oct 20, 2023, 10:00',
    recipientsCount: 12504,
    status: 'sent'
  },
  {
    id: 'bc-2',
    title: 'New Feature: Instant Settlement Payouts',
    message: 'Turf managers can now request instant MFS bank settlements directly from the Kinetic Meadow financial panel.',
    channel: 'email',
    targetAudience: 'turf_managers',
    sentAt: 'Oct 15, 2023, 14:30',
    recipientsCount: 284,
    status: 'sent'
  }
];
