export type StaffRole = 'admin' | 'founder' | 'cto';

export interface StaffUser {
  uid: string;
  email: string;
  displayName: string;
  role: StaffRole;
  title: string;
  department: string;
  photoURL?: string;
  createdAt: string;
  lastLogin: string;
  status: 'active' | 'suspended' | 'pending';
}

export interface ActivityLog {
  id?: string;
  userId: string;
  userName: string;
  userRole: StaffRole;
  action: string;
  category: 'Security' | 'Infrastructure' | 'Executive' | 'User Management' | 'System' | 'Turf Management' | 'Financial';
  details: string;
  timestamp: string;
}

export interface SystemConfig {
  maintenanceMode: boolean;
  apiRateLimit: number;
  activeDeployRegion: string;
  serverHealth: 'optimal' | 'warning' | 'critical';
  dbStatus: string;
  buildVersion: string;
  updatedBy?: string;
  updatedAt?: string;
}

export interface CompanyMetrics {
  mrr: number;
  arr: number;
  activeUsers: number;
  burnRate: number;
  runwayMonths: number;
  valuation: string;
  growthRate: number;
  updatedAt?: string;
}

export interface Announcement {
  id?: string;
  title: string;
  content: string;
  authorName: string;
  authorRole: StaffRole;
  targetRole: 'all' | 'admin' | 'founder' | 'cto';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
}

export interface MetricHistoryPoint {
  month: string;
  mrr: number;
  users: number;
  costs: number;
}

/* --- Kinetic Meadow Platform Domain Types --- */

export interface TurfListing {
  id: string;
  name: string;
  location: string;
  city: string;
  ownerName: string;
  ownerEmail: string;
  sportTypes: string[];
  hourlyRate: number;
  isFeatured: boolean;
  status: 'approved' | 'pending' | 'rejected' | 'deactivated';
  photos: string[];
  amenities: string[];
  dimensions: string;
  submittedAt: string;
  description: string;
  rating?: number;
}

export interface PlatformUser {
  uid: string;
  displayName: string;
  email: string;
  phone?: string;
  role: 'player' | 'turf_manager' | 'admin';
  status: 'active' | 'suspended' | 'pending_verification';
  isVerified: boolean;
  totalBookings: number;
  createdAt: string;
  avatarUrl?: string;
}

export interface BookingRecord {
  id: string;
  bookingCode: string;
  playerName: string;
  playerEmail: string;
  turfName: string;
  sport: string;
  dateTime: string;
  price: number;
  paidAmount: number;
  status: 'upcoming' | 'completed' | 'cancelled' | 'refund_pending' | 'refunded' | 'disputed';
  createdAt: string;
}

export interface PayoutRecord {
  id: string;
  ownerName: string;
  turfName: string;
  balance: number;
  mfsDetails: string;
  accountType: string;
  lastPayoutDate: string;
  status: 'pending' | 'processing' | 'paid';
  thresholdReached: boolean;
}

export interface DisputeTicket {
  id: string;
  bookingCode: string;
  reporterName: string;
  reporterRole: 'player' | 'turf_manager';
  turfName: string;
  category: string;
  priority: 'urgent' | 'medium' | 'low';
  status: 'open' | 'under_review' | 'resolved' | 'dismissed';
  description: string;
  createdAt: string;
  resolutionNotes?: string;
}

export interface PromoPost {
  id: string;
  title: string;
  content: string;
  targetSport: string;
  discountCode?: string;
  audience: 'all' | 'players' | 'turf_managers';
  status: 'published' | 'draft' | 'scheduled';
  publishDate: string;
  bannerImage: string;
  clicks?: number;
}

export interface SystemBroadcast {
  id: string;
  title: string;
  message: string;
  channel: 'all' | 'push' | 'sms' | 'email';
  targetAudience: 'all' | 'players' | 'turf_managers';
  sentAt: string;
  recipientsCount: number;
  status: 'sent' | 'scheduled';
}

